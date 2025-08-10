! function(e, t) {
    "object" == typeof exports && "undefined" != typeof module ? t() : "function" == typeof define && define.amd ? define(t) : t()
}(0, (function() {
    "use strict";

    function e(e) {
        var t = !0,
            n = !1,
            o = null,
            d = {
                text: !0,
                search: !0,
                url: !0,
                tel: !0,
                email: !0,
                password: !0,
                number: !0,
                date: !0,
                month: !0,
                week: !0,
                time: !0,
                datetime: !0,
                "datetime-local": !0
            };

        function i(e) {
            return !!(e && e !== document && "HTML" !== e.nodeName && "BODY" !== e.nodeName && "classList" in e && "contains" in e.classList)
        }

        function s(e) {
            e.classList.contains("focus-visible") || (e.classList.add("focus-visible"), e.setAttribute("data-focus-visible-added", ""))
        }

        function u(e) {
            t = !1
        }

        function a() {
            document.addEventListener("mousemove", c), document.addEventListener("mousedown", c), document.addEventListener("mouseup", c), document.addEventListener("pointermove", c), document.addEventListener("pointerdown", c), document.addEventListener("pointerup", c), document.addEventListener("touchmove", c), document.addEventListener("touchstart", c), document.addEventListener("touchend", c)
        }

        function c(e) {
            e.target.nodeName && "html" === e.target.nodeName.toLowerCase() || (t = !1, document.removeEventListener("mousemove", c), document.removeEventListener("mousedown", c), document.removeEventListener("mouseup", c), document.removeEventListener("pointermove", c), document.removeEventListener("pointerdown", c), document.removeEventListener("pointerup", c), document.removeEventListener("touchmove", c), document.removeEventListener("touchstart", c), document.removeEventListener("touchend", c))
        }
        document.addEventListener("keydown", (function(n) {
            n.metaKey || n.altKey || n.ctrlKey || (i(e.activeElement) && s(e.activeElement), t = !0)
        }), !0), document.addEventListener("mousedown", u, !0), document.addEventListener("pointerdown", u, !0), document.addEventListener("touchstart", u, !0), document.addEventListener("visibilitychange", (function(e) {
            "hidden" === document.visibilityState && (n && (t = !0), a())
        }), !0), a(), e.addEventListener("focus", (function(e) {
            var n, o, u;
            i(e.target) && (t || (o = (n = e.target).type, "INPUT" === (u = n.tagName) && d[o] && !n.readOnly || "TEXTAREA" === u && !n.readOnly || n.isContentEditable)) && s(e.target)
        }), !0), e.addEventListener("blur", (function(e) {
            var t;
            i(e.target) && (e.target.classList.contains("focus-visible") || e.target.hasAttribute("data-focus-visible-added")) && (n = !0, window.clearTimeout(o), o = window.setTimeout((function() {
                n = !1
            }), 100), (t = e.target).hasAttribute("data-focus-visible-added") && (t.classList.remove("focus-visible"), t.removeAttribute("data-focus-visible-added")))
        }), !0), e.nodeType === Node.DOCUMENT_FRAGMENT_NODE && e.host ? e.host.setAttribute("data-js-focus-visible", "") : e.nodeType === Node.DOCUMENT_NODE && (document.documentElement.classList.add("js-focus-visible"), document.documentElement.setAttribute("data-js-focus-visible", ""))
    }
    if ("undefined" != typeof window && "undefined" != typeof document) {
        var t;
        window.applyFocusVisiblePolyfill = e;
        try {
            t = new CustomEvent("focus-visible-polyfill-ready")
        } catch (e) {
            (t = document.createEvent("CustomEvent")).initCustomEvent("focus-visible-polyfill-ready", !1, !1, {})
        }
        window.dispatchEvent(t)
    }
    "undefined" != typeof document && e(document)
}));


const translations = {
  RUS: {
    "nav.about-us": "О нас",
    "nav.special": "Спецпредложения",
    "nav.consultations": "Консультации",
    "nav.developments": "Разработки",
    "nav.contact": "Контакты",
    
    "hero.title": "Мастерская градостроителей",
    "hero.title-sub": "Разрабатываем планы, консультируем, оцениваем",
    "hero.connect": "Связаться с нами",
    
    "obj1.adress": "Объект № 33. Москва",
    "obj2.adress": "Объект № 47. Пермь",
    
    "serv.title": "Основные услуги",
    "serv.item1.title": "Комплектация объектов",
    "serv.item1.subtitle": "Каждый из нас понимает очевидную вещь: реализация намеченных плановых заданий играет определяющее значение для направлений прогрессивного развития. В своём стремлении улучшить пользовательский опыт мы упускаем, что сторонники тоталитаризма в науке, инициированные исключительно синтетически, рассмотрены исключительно в разрезе маркетинговых и финансовых предпосылок.",
    "serv.item2.title": "3D обмеры",
    "serv.item3.title": "Архитектурное проектирование",
    "serv.item4.title": "Инженерные проекты",
    
    "blog.title": "Блог",
    "blog.item1.title": "Фасад здания",
    "blog.item1.subtitle": "Принимая во внимание показатели успешности, высококачественный прототип будущего проекта напрямую зависит от моральных ценностей.",
    "blog.item2.title": "Крыша",
    "blog.item2.subtitle": "Банальные, но неопровержимые выводы, а также элементы политического процесса набирают популярность среди определенных слоев.",
    "blog.item3.subtitle": "Балкон и лоджия",
    "blog.item4.title": "Объект № 45. Калининград",
    "blog.item4.subtitle": "Но стремящиеся вытеснить традиционное производство, нанотехнологии преданы социально-демократической анафеме.",
    "blog.item5.title": "Объект № 86. Казань",
    "blog.item5.subtitle": "А ещё многие известные личности, превозмогая сложившуюся непростую экономическую ситуацию, обнародованы.",
    "blog.item6.title": "Алюминий",
    "blog.item6.subtitle": "В рамках спецификации современных стандартов, элементы политического процесса могут быть своевременно верифицированы.",
    "blog.item7.subtitle": "Проектирование оконных проемов на сложных фасадах",
    
    "footer.linces": "Лицензия",
    "footer.agreement": "Пользовательское соглашение",
    "footer.partner": "Партнерам"
  },
  ENG: {
    "nav.about-us": "About Us",
    "nav.special": "Special Offers",
    "nav.consultations": "Consultations",
    "nav.developments": "Developments",
    "nav.contact": "Contacts",
    
    "hero.title": "Urban Planning Workshop",
    "hero.title-sub": "We develop plans, consult, evaluate",
    "hero.connect": "Contact Us",
    
    "obj1.adress": "Object No. 33. Moscow",
    "obj2.adress": "Object No. 47. Perm",
    
    "serv.title": "Main Services",
    "serv.item1.title": "Object Equipment",
    "serv.item1.subtitle": "Each of us understands the obvious: the implementation of planned tasks is crucial for progressive development directions. In our quest to improve user experience, we overlook that proponents of totalitarianism in science, initiated purely synthetically, are considered solely in terms of marketing and financial prerequisites.",
    "serv.item2.title": "3D Measurements",
    "serv.item3.title": "Architectural Design",
    "serv.item4.title": "Engineering Projects",
    
    "blog.title": "Blog",
    "blog.item1.title": "Building Facade",
    "blog.item1.subtitle": "Taking into account success indicators, a high-quality prototype of the future project directly depends on moral values.",
    "blog.item2.title": "Roof",
    "blog.item2.subtitle": "Banal but irrefutable conclusions, as well as elements of the political process, are gaining popularity among certain segments.",
    "blog.item3.subtitle": "Balcony and Loggia",
    "blog.item4.title": "Object No. 45. Kaliningrad",
    "blog.item4.subtitle": "But nanotechnologies seeking to displace traditional production are anathema to social democracy.",
    "blog.item5.title": "Object No. 86. Kazan",
    "blog.item5.subtitle": "Moreover, many famous personalities, overcoming the difficult economic situation, have been made public.",
    "blog.item6.title": "Aluminum",
    "blog.item6.subtitle": "Within the framework of modern standards specifications, elements of the political process can be timely verified.",
    "blog.item7.subtitle": "Designing Window Openings on Complex Facades",
    
    "footer.linces": "License",
    "footer.agreement": "User Agreement",
    "footer.partner": "For Partners"
  },
  TURK: {
    "nav.about-us": "Hakkımızda",
    "nav.special": "Özel Teklifler",
    "nav.consultations": "Danışmanlık",
    "nav.developments": "Geliştirmeler",
    "nav.contact": "İletişim",
    
    "hero.title": "Şehir Planlama Atölyesi",
    "hero.title-sub": "Planlar geliştiriyoruz, danışmanlık yapıyoruz, değerlendiriyoruz",
    "hero.connect": "Bize Ulaşın",
    
    "obj1.adress": "Nesne No. 33. Moskova",
    "obj2.adress": "Nesne No. 47. Perm",
    
    "serv.title": "Ana Hizmetler",
    "serv.item1.title": "Nesne Donanımı",
    "serv.item1.subtitle": "Her birimiz bariz olanı anlıyoruz: planlanan görevlerin uygulanması, ilerici gelişim yönleri için çok önemlidir. Kullanıcı deneyimini iyileştirme çabamızda, tamamen sentetik olarak başlatılan bilimde totalitarizm yanlılarının yalnızca pazarlama ve finansal ön koşullar açısından değerlendirildiğini gözden kaçırıyoruz.",
    "serv.item2.title": "3D Ölçümler",
    "serv.item3.title": "Mimari Tasarım",
    "serv.item4.title": "Mühendislik Projeleri",
    
    "blog.title": "Blog",
    "blog.item1.title": "Bina Cephesi",
    "blog.item1.subtitle": "Başarı göstergelerini göz önünde bulundurarak, gelecekteki projenin yüksek kaliteli prototipi doğrudan ahlaki değerlere bağlıdır.",
    "blog.item2.title": "Çatı",
    "blog.item2.subtitle": "Sıradan ama çürütülemez sonuçlar ve siyasi sürecin unsurları, belirli kesimler arasında popülerlik kazanıyor.",
    "blog.item3.subtitle": "Balkon ve Lojman",
    "blog.item4.title": "Nesne No. 45. Kaliningrad",
    "blog.item4.subtitle": "Ancak geleneksel üretimi yerinden etmeye çalışan nanoteknolojiler sosyal demokrasiye lanetlenmiştir.",
    "blog.item5.title": "Nesne No. 86. Kazan",
    "blog.item5.subtitle": "Dahası, zor ekonomik durumu aşan birçok ünlü kişilik kamuoyuna açıklandı.",
    "blog.item6.title": "Alüminyum",
    "blog.item6.subtitle": "Modern standartlar özellikleri çerçevesinde, siyasi sürecin unsurları zamanında doğrulanabilir.",
    "blog.item7.subtitle": "Karmaşık Cephelerde Pencere Açıklıklarının Tasarlanması",
    
    "footer.linces": "Lisans",
    "footer.agreement": "Kullanıcı Sözleşmesi",
    "footer.partner": "Ortaklar İçin"
  }
};






  const about = document.querySelector('about-us')
  const selectButton = document.querySelector('.select-button'); // button
  const dropdown = document.querySelector('.select-dropdown');// ul
  const options = document.querySelectorAll('.select-dropdown li');// li
  const selectedValue = document.querySelector('.selected-value');//<span class="selected-value">Выберите вариант</span>`
  const hiddenSelect = document.querySelector('select[name="real-select"]');//<select name="real-select" class="visually-hidden">
  const arrow = document.querySelector('.arrow');//<span class="arrow">▼</span>
  

        
    function setLanguage(lang){
        document.querySelectorAll("[data-i18n]").forEach(el=>{
            const key = el.getAttribute("data-i18n");
            if(translations[lang] && translations[lang][key]){
                el.textContent = translations[lang][key];
            }
        })
    }


  selectButton.addEventListener('click', ()=>{
    const isExpendet = selectButton.getAttribute('aria-expanded') === true;
    selectButton.setAttribute('aria-expanded', !isExpendet)
    dropdown.setAttribute('aria-expanded', !isExpendet)
    arrow.style.transform = isExpendet ? 'rotate(0deg)' : 'rotate(180deg)'
  })


  options.forEach(option => {
    option.addEventListener('click', () => {
      if (option.getAttribute('aria-disabled') === 'true') return;
      
      selectedValue.textContent = option.textContent;
      hiddenSelect.value = option.dataset.value;
      const lang = option.getAttribute('data-value');
      setLanguage(lang)
      // Сбрасываем предыдущий выбор
      options.forEach(opt => opt.setAttribute('aria-selected', 'false'));
      option.setAttribute('aria-selected', 'true');
      
      // Закрываем дропдаун
      selectButton.setAttribute('aria-expanded', 'false');
      dropdown.setAttribute('aria-expanded', 'false');
      arrow.style.transform = 'rotate(0deg)';
    });
  });

  selectButton.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') {
      e.preventDefault();
      selectButton.click();
    }
  });
  
  document.addEventListener('click', (e)=>{
    if(!selectButton.contains(e.target) && !dropdown.contains(e.target)){
        selectButton.setAttribute('aria-expanded', 'false')
        dropdown.setAttribute('aria-expanded', 'false')
        arrow.style.transform = 'rotate(0deg)';
    }
  })
  




