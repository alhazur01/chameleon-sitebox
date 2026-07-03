const COMPANY_DATA = {
  instagram: 'https://instagram.com/chameleonsitebox',
  whatsapp: 'https://wa.me/chameleonsitebox',
  telegram: 'https://t.me/chameleonsitebox',
  phone: '+7 (777) 000-00-00',
  address: 'г. Алматы, ул. Примерная, 1',
  gisLink: 'https://2gis.kz/PLACEHOLDER',
  workHours: 'Пн–Пт: 10:00–19:00'
};

const TRANSLATIONS = {
  RU: {
    nav_how: "Как мы работаем", nav_pricing: "Тарифы", nav_portfolio: "Портфолио", nav_contact: "Контакты",
    hero_title: "Сайт для вашего бизнеса за 3 дня",
    hero_subtitle: "Лендинги для малого бизнеса в Казахстане. Привлекайте клиентов уже на этой неделе.",
    hero_cta: "Получить сайт", hero_secondary: "Узнать подробнее →",
    how_title: "Как мы работаем", how_subtitle: "Простой путь к вашему новому сайту",
    step1_title: "Заявка", step1_desc: "Вы оставляете заявку. Мы связываемся с вами для обсуждения деталей вашего бизнеса и пожеланий.",
    step2_title: "Разработка", step2_desc: "Мы создаем современный дизайн, пишем тексты и программируем сайт с учетом всех требований.",
    step3_title: "Запуск", step3_desc: "Тестируем и запускаем ваш новый сайт. Теперь он готов приносить вам новых клиентов!",
    pricing_title: "Прозрачные тарифы", pricing_subtitle: "Выберите подходящий формат сотрудничества",
    dev_title: "Разработка", dev_price_prefix: "от ", dev_price_sub: "₸ единоразово • от 3 дней",
    dev_f1: "Индивидуальный дизайн", dev_f2: "Адаптация под смартфоны", dev_f3: "Базовая SEO-оптимизация", dev_f4: "Форма заявки от клиентов", dev_f5: "Интеграция соцсетей (Instagram, WhatsApp)",
    dev_btn: "Заказать сайт",
    sup_title: "Поддержка", sup_price_sub: "после запуска сайта", sup_note: "Всё включено: хостинг, поддержка, правки",
    sup_f1: "Хостинг на вашем домене", sup_f2: "Домен", sup_f3: "Поддержка в рабочие часы", sup_f4: "Регулярные обновления", sup_f5: "Внесение правок",
    sup_btn: "Оформить поддержку",
    pricing_arrow_text: "затем", pricing_footer_note: "Сначала вы платите за разработку, затем подключаете поддержку",
    portfolio_title: "Наши работы", portfolio_subtitle: "Примеры сайтов, которые мы создали",
    portfolio_empty: "Скоро здесь появятся наши работы", portfolio_desc: "Мы активно работаем над новыми проектами и скоро их покажем.",
    portfolio_project1_title: "Black Blade Barbershop", portfolio_project1_desc: "Премиум барбершоп в Алматы", portfolio_project1_link: "Посмотреть сайт →",
    contact_title: "Готовы начать?", contact_subtitle: "Оставьте заявку, и мы свяжемся с вами в течение 15 минут для обсуждения вашего проекта.",
    contact_telegram: "Написать в Telegram", contact_whatsapp: "Написать в WhatsApp",
    form_name_label: "Ваше имя", form_phone_label: "Номер телефона", form_business_label: "Тип бизнеса / Ниша", form_submit: "Оставить заявку",
    placeholder_name: "Алим Алимов", placeholder_phone: "+7 (___) ___-__-__", placeholder_business: "Например: Салон красоты",
    sc_title: "Всё что нужно вашему бизнесу", sc_subtitle: "Мы добавим любой из этих блоков на ваш сайт",
    sc_c1_title: "Соцсети", sc_c1_desc: "Instagram, WhatsApp, Telegram, TikTok — все ваши соцсети в одном месте",
    sc_c2_title: "Адрес и карта", sc_c2_desc: "Ваш адрес и ссылка на 2ГИС — клиенты легко вас найдут",
    sc_c3_title: "Контакты", sc_c3_desc: "Номер телефона, WhatsApp кнопка — клиент свяжется в один клик",
    sc_c4_title: "Режим работы", sc_c4_desc: "Часы работы — клиенты знают когда вы открыты",
    sc_c5_title: "Галерея работ", sc_c5_desc: "Фото ваших работ, товаров или интерьера",
    sc_c6_title: "Форма заявки", sc_c6_desc: "Клиент оставляет заявку — вы получаете уведомление в Telegram или Email",
    footer_desc: "Быстрые и эффективные лендинги для малого бизнеса в Казахстане.",
    footer_rights: "Все права защищены.",
    badge1: "Быстрый запуск", badge2: "Адаптивный дизайн",
    nav_build_site: "Собрать сайт", hero_build_site: "Собрать свой сайт",
    wizard_title: "Собрать свой сайт",
    wizard_s1_title: "О бизнесе", wizard_s1_name: "Название компании/бренда", wizard_s1_niche: "Ниша бизнеса", wizard_s1_city: "Город",
    wiz_niche_1: "Салон красоты", wiz_niche_2: "Барбершоп", wiz_niche_3: "Кафе", wiz_niche_4: "Другое",
    wizard_s2_title: "Что нужно на сайте?",
    wiz_b_social: "Соцсети", wiz_b_map: "Адрес и карта", wiz_b_contact: "Контакты", wiz_b_hours: "Режим работы", wiz_b_gallery: "Галерея работ", wiz_b_form: "Форма заявки",
    wizard_s3_title: "Доп. опции",
    wiz_opt_urgent: "Срочно, 2-3 дня", wiz_opt_domain: "Свой домен .kz", wiz_opt_ru: "Русский язык", wiz_opt_inc: "включено", wiz_opt_kz: "Казахский язык", wiz_opt_en: "Английский язык", wiz_total: "Итого:",
    wizard_s4_title: "Ваши контакты", wizard_s4_name: "Ваше имя", wizard_s4_phone: "Телефон",
    wizard_prev: "Назад", wizard_next: "Далее", wizard_submit: "Отправить заявку",
    wizard_success_title: "Спасибо!", wizard_success_text: "Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время!", wizard_close: "Закрыть"
  },
  KZ: {
    nav_how: "Біз қалай жұмыс істейміз", nav_pricing: "Тарифтер", nav_portfolio: "Портфолио", nav_contact: "Байланыс",
    hero_title: "Бизнесіңізге сайт 3 күнде",
    hero_subtitle: "Қазақстандағы шағын бизнеске арналған лендингтер. Осы аптада-ақ клиенттер тартыңыз.",
    hero_cta: "Сайт алу", hero_secondary: "Толығырақ →",
    how_title: "Біз қалай жұмыс істейміз", how_subtitle: "Жаңа сайтқа жеткен оңай жол",
    step1_title: "Өтінім", step1_desc: "Сіз өтінім қалдырасыз. Біз бизнесіңіздің егжей-тегжейін талқылау үшін хабарласамыз.",
    step2_title: "Әзірлеу", step2_desc: "Біз заманауи дизайн жасаймыз, мәтіндер жазамыз және барлық талаптарды ескере отырып сайт бағдарламалаймыз.",
    step3_title: "Іске қосу", step3_desc: "Жаңа сайтыңызды тестілеп, іске қосамыз. Енді ол сізге жаңа клиенттер әкелуге дайын!",
    pricing_title: "Ашық тарифтер", pricing_subtitle: "Ынтымақтастықтың қолайлы форматын таңдаңыз",
    dev_title: "Әзірлеу", dev_price_prefix: "бастап ", dev_price_sub: "₸ бір рет • 3 күннен бастап",
    dev_f1: "Жеке дизайн", dev_f2: "Смартфондарға бейімдеу", dev_f3: "Базалық SEO-оңтайландыру", dev_f4: "Клиенттерден өтінім формасы", dev_f5: "Әлеуметтік желілер интеграциясы (Instagram, WhatsApp)",
    dev_btn: "Сайт тапсырыс беру",
    sup_title: "Қолдау", sup_price_sub: "сайт іске қосылғаннан кейін", sup_note: "Барлығы кіреді: хостинг, қолдау, түзетулер",
    sup_f1: "Доменіңіздегі хостинг", sup_f2: "Домен", sup_f3: "Жұмыс уақытында қолдау", sup_f4: "Тұрақты жаңартулар", sup_f5: "Түзетулер енгізу",
    sup_btn: "Қолдауды рәсімдеу",
    pricing_arrow_text: "содан кейін", pricing_footer_note: "Алдымен әзірлеуге төлейсіз, содан кейін қолдауды қосасыз",
    portfolio_title: "Біздің жұмыстарымыз", portfolio_subtitle: "Біз жасаған сайттардың мысалдары",
    portfolio_empty: "Жұмыстарымыз жақында осында пайда болады", portfolio_desc: "Біз жаңа жобалармен белсенді жұмыс істеп жатырмыз.",
    portfolio_project1_title: "Black Blade Barbershop", portfolio_project1_desc: "Алматыдағы премиум шаштараз", portfolio_project1_link: "Сайтты көру →",
    contact_title: "Бастауға дайынсыз ба?", contact_subtitle: "Өтінім қалдырыңыз, біз жобаңызды талқылау үшін 15 минут ішінде хабарласамыз.",
    contact_telegram: "Telegram-ға жазу", contact_whatsapp: "WhatsApp-қа жазу",
    form_name_label: "Атыңыз", form_phone_label: "Телефон нөмірі", form_business_label: "Бизнес түрі / Ниша", form_submit: "Өтінім қалдыру",
    placeholder_name: "Әлім Әлімов", placeholder_phone: "+7 (___) ___-__-__", placeholder_business: "Мысалы: Сұлулық салоны",
    sc_title: "Сіздің бизнесіңізге не қажет болса, соның бәрі", sc_subtitle: "Біз бұл блоктардың кез-келгенін сайтыңызға қосамыз",
    sc_c1_title: "Әлеуметтік желілер", sc_c1_desc: "Instagram, WhatsApp, Telegram, TikTok — барлық желілер бір жерде",
    sc_c2_title: "Мекенжай және карта", sc_c2_desc: "Сіздің мекенжайыңыз бен 2ГИС сілтемесі — клиенттер сізді оңай табады",
    sc_c3_title: "Байланыстар", sc_c3_desc: "Телефон нөмірі, WhatsApp түймесі — клиент бір рет басу арқылы хабарласады",
    sc_c4_title: "Жұмыс уақыты", sc_c4_desc: "Жұмыс уақыты — клиенттер сіздің қашан ашық екеніңізді біледі",
    sc_c5_title: "Жұмыстар галереясы", sc_c5_desc: "Сіздің жұмыстарыңыздың, тауарларыңыздың немесе интерьердің суреттері",
    sc_c6_title: "Өтінім формасы", sc_c6_desc: "Клиент өтінім қалдырады — сіз Telegram немесе Email арқылы хабарлама аласыз",
    footer_desc: "Қазақстандағы шағын бизнеске арналған жылдам және тиімді лендингтер.",
    footer_rights: "Барлық құқықтар қорғалған.",
    badge1: "Жылдам іске қосу", badge2: "Бейімді дизайн",
    nav_build_site: "Сайт жинау", hero_build_site: "Өз сайтыңызды жинау",
    wizard_title: "Өз сайтыңызды жинау",
    wizard_s1_title: "Бизнес туралы", wizard_s1_name: "Компания/бренд атауы", wizard_s1_niche: "Бизнес нишасы", wizard_s1_city: "Қала",
    wiz_niche_1: "Сұлулық салоны", wiz_niche_2: "Шаштараз", wiz_niche_3: "Кафе", wiz_niche_4: "Басқа",
    wizard_s2_title: "Сайтта не болуы керек?",
    wiz_b_social: "Әлеуметтік желілер", wiz_b_map: "Мекенжай және карта", wiz_b_contact: "Байланыстар", wiz_b_hours: "Жұмыс уақыты", wiz_b_gallery: "Галерея", wiz_b_form: "Өтінім формасы",
    wizard_s3_title: "Қосымша опциялар",
    wiz_opt_urgent: "Шұғыл, 2-3 күн", wiz_opt_domain: "Өз .kz доменіңіз", wiz_opt_ru: "Орыс тілі", wiz_opt_inc: "қосылған", wiz_opt_kz: "Қазақ тілі", wiz_opt_en: "Ағылшын тілі", wiz_total: "Барлығы:",
    wizard_s4_title: "Сіздің байланыстарыңыз", wizard_s4_name: "Атыңыз", wizard_s4_phone: "Телефон",
    wizard_prev: "Артқа", wizard_next: "Келесі", wizard_submit: "Өтінім қалдыру",
    wizard_success_title: "Рақмет!", wizard_success_text: "Өтініміңіз жіберілді. Біз жақын арада сізбен хабарласамыз!", wizard_close: "Жабу"
  },
  EN: {
    nav_how: "How it works", nav_pricing: "Pricing", nav_portfolio: "Portfolio", nav_contact: "Contact",
    hero_title: "A website for your business in 3 days",
    hero_subtitle: "Landing pages for small businesses in Kazakhstan. Start getting clients this week.",
    hero_cta: "Get a website", hero_secondary: "Learn more →",
    how_title: "How it works", how_subtitle: "A simple path to your new website",
    step1_title: "Request", step1_desc: "You submit a request. We contact you to discuss your business details and requirements.",
    step2_title: "Development", step2_desc: "We create a modern design, write copy, and build the site according to all your requirements.",
    step3_title: "Launch", step3_desc: "We test and launch your new website. It's ready to bring you new clients!",
    pricing_title: "Transparent pricing", pricing_subtitle: "Choose the right format of cooperation",
    dev_title: "Development", dev_price_prefix: "from ", dev_price_sub: "₸ one-time • from 3 days",
    dev_f1: "Custom design", dev_f2: "Mobile responsive", dev_f3: "Basic SEO optimization", dev_f4: "Client request form", dev_f5: "Social media integration (Instagram, WhatsApp)",
    dev_btn: "Order a website",
    sup_title: "Support", sup_price_sub: "after launch", sup_note: "All included: hosting, support, edits",
    sup_f1: "Hosting on your domain", sup_f2: "Domain", sup_f3: "Support during working hours", sup_f4: "Regular updates", sup_f5: "Content edits",
    sup_btn: "Get support",
    pricing_arrow_text: "then", pricing_footer_note: "First you pay for development, then optionally add support",
    portfolio_title: "Our works", portfolio_subtitle: "Examples of websites we have created",
    portfolio_empty: "Our portfolio will appear here soon", portfolio_desc: "We are actively working on new projects and will show them soon.",
    portfolio_project1_title: "Black Blade Barbershop", portfolio_project1_desc: "Premium barbershop in Almaty", portfolio_project1_link: "View site →",
    contact_title: "Ready to start?", contact_subtitle: "Leave a request and we will contact you within 15 minutes to discuss your project.",
    contact_telegram: "Write on Telegram", contact_whatsapp: "Write on WhatsApp",
    form_name_label: "Your name", form_phone_label: "Phone number", form_business_label: "Business type / Niche", form_submit: "Leave a request",
    placeholder_name: "John Doe", placeholder_phone: "+7 (___) ___-__-__", placeholder_business: "Example: Beauty salon",
    sc_title: "Everything your business needs", sc_subtitle: "We will add any of these blocks to your website",
    sc_c1_title: "Social Media", sc_c1_desc: "Instagram, WhatsApp, Telegram, TikTok — all your social networks in one place",
    sc_c2_title: "Address & Map", sc_c2_desc: "Your address and 2GIS link — clients will find you easily",
    sc_c3_title: "Contacts", sc_c3_desc: "Phone number, WhatsApp button — clients can contact you in one click",
    sc_c4_title: "Working Hours", sc_c4_desc: "Working hours — clients know when you are open",
    sc_c5_title: "Gallery", sc_c5_desc: "Photos of your work, products, or interior",
    sc_c6_title: "Contact Form", sc_c6_desc: "Clients leave a request — you get notified via Telegram or Email",
    footer_desc: "Fast and effective landing pages for small businesses in Kazakhstan.",
    footer_rights: "All rights reserved.",
    badge1: "Fast launch", badge2: "Responsive design",
    nav_build_site: "Build site", hero_build_site: "Build your website",
    wizard_title: "Build your website",
    wizard_s1_title: "About business", wizard_s1_name: "Company/brand name", wizard_s1_niche: "Business niche", wizard_s1_city: "City",
    wiz_niche_1: "Beauty salon", wiz_niche_2: "Barbershop", wiz_niche_3: "Cafe", wiz_niche_4: "Other",
    wizard_s2_title: "What do you need on the site?",
    wiz_b_social: "Social Media", wiz_b_map: "Address & Map", wiz_b_contact: "Contacts", wiz_b_hours: "Working Hours", wiz_b_gallery: "Gallery", wiz_b_form: "Contact Form",
    wizard_s3_title: "Extra options",
    wiz_opt_urgent: "Urgent, 2-3 days", wiz_opt_domain: "Custom .kz domain", wiz_opt_ru: "Russian language", wiz_opt_inc: "included", wiz_opt_kz: "Kazakh language", wiz_opt_en: "English language", wiz_total: "Total:",
    wizard_s4_title: "Your contacts", wizard_s4_name: "Your name", wizard_s4_phone: "Phone",
    wizard_prev: "Back", wizard_next: "Next", wizard_submit: "Submit request",
    wizard_success_title: "Thank you!", wizard_success_text: "Your request has been sent. We will contact you shortly!", wizard_close: "Close"
  }
};

document.addEventListener('DOMContentLoaded', () => {
    // --- Init Interactive Showcase ---
    lucide.createIcons();
    initShowcase();

    // --- Language Switcher Logic ---
    const langButtons = document.querySelectorAll('.lang-btn');
    const savedLang = localStorage.getItem('csb_lang') || 'RU';
    
    function applyLanguage(lang) {
        // Set document language
        document.documentElement.lang = lang.toLowerCase();
        
        // Update texts
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
                if (key === 'hero_title') {
                    // special case to preserve highlight
                    let text = TRANSLATIONS[lang][key];
                    let highlightStr = lang === 'RU' ? '3 дня' : (lang === 'KZ' ? '3 күнде' : '3 days');
                    if (text.includes(highlightStr)) {
                        el.innerHTML = text.replace(highlightStr, `<span class="highlight">${highlightStr}</span>`);
                    } else {
                        el.textContent = text;
                    }
                } else {
                    el.textContent = TRANSLATIONS[lang][key];
                }
            }
        });
        lucide.createIcons(); // recreate after text updates

        // Update placeholders
        const inputs = document.querySelectorAll('[data-i18n-placeholder]');
        inputs.forEach(input => {
            const key = input.getAttribute('data-i18n-placeholder');
            if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
                input.placeholder = TRANSLATIONS[lang][key];
            }
        });

        // Update buttons state
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Save to local storage
        localStorage.setItem('csb_lang', lang);
    }

    // Initialize language
    applyLanguage(savedLang);

    // Add click listeners
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            applyLanguage(lang);
        });
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Sticky Header
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust scroll position to account for fixed header
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple Form Submission Handler
    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const businessInput = document.getElementById('business');
        const submitBtn = leadForm.querySelector('.submit-btn');

        // Initial state
        submitBtn.disabled = true;

        const validateForm = () => {
            const nameValid = nameInput.value.trim().length >= 3;
            const businessValid = businessInput.value.trim().length >= 1;
            // A fully formatted number is 18 chars long or has 11 digits total
            const phoneValid = phoneInput.value.replace(/\D/g, '').length === 11 && phoneInput.value.startsWith('+7');

            submitBtn.disabled = !(nameValid && businessValid && phoneValid);
        };

        nameInput.addEventListener('input', validateForm);
        businessInput.addEventListener('input', validateForm);

        phoneInput.addEventListener('focus', () => {
            if (phoneInput.value === '') {
                phoneInput.value = '+7';
            }
        });

        phoneInput.addEventListener('input', () => {
            let val = phoneInput.value;
            let digits = val.replace(/\D/g, '');
            
            // Remove the leading 7 if it's there, as we will hardcode +7
            if (digits.startsWith('7')) {
                digits = digits.substring(1);
            }
            
            digits = digits.substring(0, 10);
            
            let formatted = '+7';
            if (digits.length > 0) {
                formatted += ' (' + digits.substring(0, 3);
            }
            if (digits.length >= 4) {
                formatted += ') ' + digits.substring(3, 6);
            }
            if (digits.length >= 7) {
                formatted += '-' + digits.substring(6, 8);
            }
            if (digits.length >= 9) {
                formatted += '-' + digits.substring(8, 10);
            }

            phoneInput.value = formatted;
            validateForm();
        });

        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = leadForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            const currentLang = localStorage.getItem('csb_lang') || 'RU';
            const sendingText = currentLang === 'KZ' ? 'Жіберілуде...' : (currentLang === 'EN' ? 'Sending...' : 'Отправка...');
            const successText = currentLang === 'KZ' ? 'Өтінім жіберілді!' : (currentLang === 'EN' ? 'Request sent!' : 'Заявка отправлена!');
            const errorText = currentLang === 'KZ' ? 'Қате шықты. Қайта көріңіз.' : (currentLang === 'EN' ? 'Error occurred. Try again.' : 'Произошла ошибка. Попробуйте еще раз.');
            
            // Show loading state
            submitBtn.textContent = sendingText;
            submitBtn.disabled = true;

            const formData = new FormData();
            formData.append('entry.1775299029', document.getElementById('name').value);
            formData.append('entry.2044684753', document.getElementById('phone').value);
            formData.append('entry.183302904', document.getElementById('business').value);

            fetch('https://docs.google.com/forms/d/e/1FAIpQLScGupyisnL7iqDz8k-gogK7Z8qboKDdXSbiWRcqVduqYvs5EA/formResponse', {
                method: 'POST',
                mode: 'no-cors',
                body: formData
            })
            .then(() => {
                // Telegram Notification
                const TELEGRAM_TOKEN = '8408107241:AAH3UUEZepNibPT54AolRjc7VKSZ9ZDFpRg';
                const TELEGRAM_CHAT_ID = '5113132345';
                const nameVal = document.getElementById('name').value;
                const phoneVal = document.getElementById('phone').value;
                const businessVal = document.getElementById('business').value;
                const text = `🆕 Новая заявка!\n👤 Имя: ${nameVal}\n📞 Телефон: ${phoneVal}\n💼 Бизнес: ${businessVal}`;

                fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        chat_id: TELEGRAM_CHAT_ID,
                        text: text
                    })
                }).catch(err => console.error('Telegram error:', err));

                submitBtn.textContent = successText;
                submitBtn.style.backgroundColor = '#27C93F';
                submitBtn.style.color = '#fff';
                
                leadForm.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                }, 3000);
            })
            .catch((error) => {
                console.error('Error submitting form:', error);
                submitBtn.textContent = errorText;
                submitBtn.style.backgroundColor = '#E8622A'; // Red/Orange for error
                submitBtn.style.color = '#fff';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                }, 3000);
            });
        });
    }
});

// --- Interactive Showcase Logic ---
function initShowcase() {
    const socialLinksContainer = document.getElementById('sc-social-links');
    if (socialLinksContainer) {
        socialLinksContainer.innerHTML = `
            <a href="${COMPANY_DATA.instagram}" target="_blank" class="sc-social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
            <a href="${COMPANY_DATA.whatsapp}" target="_blank" class="sc-social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg></a>
            <a href="${COMPANY_DATA.telegram}" target="_blank" class="sc-social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></a>
        `;
    }

    const mapContent = document.getElementById('sc-map-content');
    if (mapContent) {
        mapContent.innerHTML = `<a href="${COMPANY_DATA.gisLink}" target="_blank" class="sc-text-link">Открыть 2ГИС</a><span style="display:block; font-size:0.9rem; margin-top:5px; color:#8892B0;">${COMPANY_DATA.address}</span>`;
    }

    const contactsContent = document.getElementById('sc-contacts-content');
    if (contactsContent) {
        contactsContent.innerHTML = `<a href="tel:${COMPANY_DATA.phone.replace(/[^0-9+]/g, '')}" class="sc-text-link" style="margin-right:15px;">${COMPANY_DATA.phone}</a> <a href="${COMPANY_DATA.whatsapp}" target="_blank" class="sc-text-link">WhatsApp</a>`;
    }

    const workContent = document.getElementById('sc-work-content');
    if (workContent) {
        workContent.innerHTML = `<span style="color:#E6F1FF; font-weight:500;">${COMPANY_DATA.workHours}</span>`;
    }
}

// --- Brief Wizard Logic ---
let currentWizardStep = 1;

function openWizard() {
    document.getElementById('brief-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
    currentWizardStep = 1;
    
    // reset form
    document.getElementById('wiz_company').value = '';
    document.getElementById('wiz_city').value = '';
    document.getElementById('wiz_name').value = '';
    document.getElementById('wiz_phone').value = '';
    document.querySelectorAll('#wizard-step-2 input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('opt_urgent').checked = false;
    document.getElementById('opt_domain').checked = false;
    document.getElementById('opt_lang_kz').checked = false;
    document.getElementById('opt_lang_en').checked = false;
    calcTotal();
    
    // hide success, show step 1
    document.getElementById('wizard-step-success').classList.remove('active');
    showWizardStep(1);
}

function closeWizard() {
    document.getElementById('brief-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function showWizardStep(step) {
    document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.progress-step').forEach((el, index) => {
        if (index < step) el.classList.add('active');
        else el.classList.remove('active');
    });
    
    document.getElementById(`wizard-step-${step}`).classList.add('active');
    
    if(step === 4) {
        generateWizardSummary();
    }
}

function nextStep(step) {
    // Validation
    if (currentWizardStep === 1) {
        const company = document.getElementById('wiz_company').value.trim();
        if (!company) {
            alert('Пожалуйста, введите название компании');
            return;
        }
    }
    currentWizardStep = step;
    showWizardStep(step);
}

function prevStep(step) {
    currentWizardStep = step;
    showWizardStep(step);
}

function calcTotal() {
    let total = 60000;
    if (document.getElementById('opt_urgent').checked) total += 10000;
    if (document.getElementById('opt_domain').checked) total += 10000;
    if (document.getElementById('opt_lang_kz').checked) total += 5000;
    if (document.getElementById('opt_lang_en').checked) total += 5000;
    
    document.getElementById('live_total').textContent = total.toLocaleString('ru-RU');
}

function generateWizardSummary() {
    const company = document.getElementById('wiz_company').value;
    const niche = document.getElementById('wiz_niche').options[document.getElementById('wiz_niche').selectedIndex].text;
    const city = document.getElementById('wiz_city').value;
    
    let blocks = [];
    document.querySelectorAll('#wizard-step-2 input[type="checkbox"]:checked').forEach(cb => blocks.push(cb.nextElementSibling.nextElementSibling.textContent));
    
    let total = document.getElementById('live_total').textContent;
    
    document.getElementById('wiz_summary_text').innerHTML = 
        `<b>Бизнес:</b> ${company} (${niche})<br>` +
        `<b>Город:</b> ${city || 'не указан'}<br>` +
        `<b>Блоки:</b> ${blocks.length > 0 ? blocks.join(', ') : 'Не выбраны'}<br>` +
        `<b>Итоговая цена:</b> ${total} ₸`;
}

function submitWizard() {
    const name = document.getElementById('wiz_name').value.trim();
    const phone = document.getElementById('wiz_phone').value.trim();
    
    if (!name || phone.replace(/\D/g, '').length < 11) {
        alert('Пожалуйста, корректно заполните имя и телефон');
        return;
    }
    
    const btn = document.getElementById('wiz_submit_btn');
    btn.textContent = 'Отправка...';
    btn.disabled = true;

    const company = document.getElementById('wiz_company').value;
    const niche = document.getElementById('wiz_niche').options[document.getElementById('wiz_niche').selectedIndex].text;
    const city = document.getElementById('wiz_city').value;
    
    let blocks = [];
    document.querySelectorAll('#wizard-step-2 input[type="checkbox"]:checked').forEach(cb => blocks.push(cb.value));
    
    const urgent = document.getElementById('opt_urgent').checked ? '2-3 дня (+10 000 ₸)' : 'обычно';
    const domain = document.getElementById('opt_domain').checked ? 'свой .kz (+10 000 ₸)' : 'субдомен';
    
    let langs = ['RU'];
    if (document.getElementById('opt_lang_kz').checked) langs.push('KZ');
    if (document.getElementById('opt_lang_en').checked) langs.push('EN');
    
    let total = document.getElementById('live_total').textContent;

    const text = `🆕 Новая заявка (бриф)!
👤 Имя: ${name}
📞 Телефон: ${phone}
💼 Бизнес: ${company}, ${niche} (${city || 'город не указан'})

Нужные блоки: ${blocks.length > 0 ? blocks.join(', ') : 'Не выбраны'}

Опции:
⚡ Срочность: ${urgent}
🌐 Домен: ${domain}
🗣 Языки: ${langs.join(', ')}

💰 Итого: ${total} ₸`;

    const TELEGRAM_TOKEN = '8408107241:AAH3UUEZepNibPT54AolRjc7VKSZ9ZDFpRg';
    const TELEGRAM_CHAT_ID = '5113132345';

    fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: text
        })
    }).then(() => {
        document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
        document.getElementById('wizard-step-success').classList.add('active');
        btn.textContent = 'Отправить заявку';
        btn.disabled = false;
    }).catch(err => {
        console.error('Wizard Telegram error:', err);
        alert('Произошла ошибка при отправке заявки.');
        btn.textContent = 'Отправить заявку';
        btn.disabled = false;
    });
}

// Wizard phone mask setup
document.addEventListener('DOMContentLoaded', () => {
    const wizPhone = document.getElementById('wiz_phone');
    if(wizPhone) {
        wizPhone.addEventListener('focus', () => {
            if (wizPhone.value === '') wizPhone.value = '+7';
        });
        wizPhone.addEventListener('input', () => {
            let val = wizPhone.value;
            if (!val.startsWith('+7')) {
                val = '+7' + val.replace(/^\+?7?/, '');
            }
            let digits = val.replace(/\D/g, '').substring(1, 11);
            let formatted = '+7';
            if (digits.length > 0) formatted += ' (' + digits.substring(0, 3);
            if (digits.length >= 4) formatted += ') ' + digits.substring(3, 6);
            if (digits.length >= 7) formatted += '-' + digits.substring(6, 8);
            if (digits.length >= 9) formatted += '-' + digits.substring(8, 10);
            wizPhone.value = formatted;
        });
    }
});
