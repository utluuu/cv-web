/**
 * Gülsüm Utlu | Multi-Pillar Portfolio & CV
 * Interactive Controller (i18n, Theme Manager, Role Filtering, Gallery Lightbox, Formspree AJAX)
 */

document.addEventListener("DOMContentLoaded", function () {
  // =========================================================================
  // 1. TRANSLATION DICTIONARY (TR / EN)
  // =========================================================================
  const translations = {
    tr: {
      // Navbar
      "nav-home": "Anasayfa",
      "nav-ugc": "UGC & Büyüme",
      "nav-data": "Veri Analitiği",
      "nav-tech": "Yazılım",
      "nav-story": "Hikayem & Galeri",
      "nav-timeline": "Deneyim",
      "nav-contact": "İletişim & CV",
      "status-badge": "Fırsatlara Açık",

      // Hero
      "hero-badge": '<i class="fa-solid fa-sparkles"></i> <span>Global & Remote Fırsatlara Açık</span>',
      "hero-title": 'Merhaba, Ben <br><span class="gradient-text">Gülsüm Utlu</span>',
      "hero-subtitle": "Where Data-Driven Analytics Meets Creative Growth & Full-Stack Tech",
      "hero-bio": "Yönetim Bilişim Sistemleri (MIS - %100 İngilizce) altyapısına sahibim. Polonya'da Erasmus for Young Entrepreneurs (EYE) programında uluslararası iş ekosisteminde yer alıyorum. 8 aylık C#/.NET & SQL Server stajımdan gelen güçlü teknik altyapımı, Power BI ve Python ile veri analitiği yetkinliklerimi ve Sone müzik uygulamasındaki UGC / viral video büyüme tecrübemi bir araya getirerek ölçeklenebilir değer üretiyorum.",
      "hero-btn-projects": '<i class="fa-solid fa-rocket"></i> Uzmanlık Alanlarımı Keşfet',
      "hero-btn-cv": '<i class="fa-solid fa-file-pdf"></i> CV İndir',
      "hero-btn-contact": '<i class="fa-solid fa-paper-plane"></i> İletişim',
      "stat-intern": "Full-Stack Stajı",
      "stat-creator": "Organik Büyüme",
      "stat-bi": "Power BI & SQL",
      "stat-global": "Global Deneyim",

      // Floating Hero Badges
      "fb-sone-sub": "Sone Music App",
      "fb-sone-title": "UGC & Büyüme Lideri",
      "fb-data-sub": "Veri & Analitik",
      "fb-tech-sub": "Basefy (8 Ay Staj)",
      "fb-loc-sub": "Lokasyon",
      "fb-loc-val": "Varşova (EYE) / TR",

      // Role Filter Tabs
      "tab-all": "Tüm Alanlar",
      "tab-ugc": "UGC & App Growth",
      "tab-data": "Data Analytics & BI",
      "tab-tech": "Full-Stack & Yazılım",

      // Part 1: UGC & Growth
      "ugc-badge-text": "Part 1 • Yaratıcı Büyüme & Pazarlama",
      "ugc-sec-title": "UGC, Kısa Video Stratejisi & App Growth",
      "ugc-sec-desc": "Kullanıcı odaklı viral hikaye anlatımı, ASO optimizasyonu ve analitik kreatif test süreçleri ile mobil uygulamalarda organik kullanıcı edinimini ölçeklendiriyorum.",
      "sone-title": "Sone (Mobil Müzik Uygulaması)",
      "sone-role": '<i class="fa-solid fa-briefcase"></i> UGC & İçerik Uzmanı (Remote)',
      "sone-desc": "Mobil müzik uygulaması Sone için organik kullanıcı edinimine odaklanan UGC ve TikTok video konseptlerini yönetiyor, viral kancalar ve yüksek dönüşümlü formatlar geliştiriyorum.",
      "sone-f1": "Görsel tempo, ekran demoları ve net CTA içeren detaylı içerik üretici briefleri (Creator Briefing) hazırlama.",
      "sone-f2": "Gelen üretici videolarının QA kalite kontrolünü ve revizyon akışlarını yönetme.",
      "sone-f3": "3 saniye kanca oranı (hook rate), izlenme süresi ve CTR metriklerini analiz ederek içerik yol haritasını optimize etme.",
      "creator-title": "Kişisel Marka & Topluluk Yönetimi",
      "creator-role": '<i class="fa-solid fa-chart-line"></i> İçerik Üreticisi & Büyüme Lideri (10K+ Takipçi)',
      "creator-desc": "Kısa formatlı videolar ile 0'dan 10.000+ aktif takipçiye ulaşan organik bir sosyal medya topluluğu kurdum ve büyüttüm.",
      "creator-f1": "100+ farklı kreatif format test ederek en yüksek etkileşim ve kanca oranına sahip şablonları belirleme.",
      "creator-f2": "Fikir geliştirme, senaryo yazımı, çekim, kurgu ve topluluk etkileşimini uçtan uca yönetme.",
      "creator-f3": "İzleyici geri bildirimlerini ve kitle trendlerini analiz ederek sürekli kreatif iterasyon yapma.",
      "aso-title": "App Store Optimization (ASO) & Büyüme",
      "aso-role": '<i class="fa-solid fa-mobile-screen-button"></i> Astro & Sensor Tower Analitiği',
      "aso-desc": "Mobil uygulamaların mağaza içi görünürlüğünü ve organik indirmelerini artırmak için veri odaklı ASO stratejileri uyguladım.",
      "aso-f1": "<strong>Flashcard Dil Öğrenme Uygulaması:</strong> Astro ve Sensor Tower ile anahtar kelime boşluk analizi ve görsel optimizasyon yapılarak %15-20 organik arama görünürlüğü artışı.",
      "aso-f2": "<strong>Manifest & Affirmation Uygulaması:</strong> Yüksek niyetli arama terimleri analizi ile mağaza listeleme ve ikon/ekran görüntüsü optimizasyonu.",
      "aso-f3": "Kreatif performans analiz panosu ile kampanya KPI'ları ve kitle tutundurma takibi.",
      "framework-title": '<i class="fa-solid fa-arrows-spin" style="color: var(--accent-ugc);"></i> 4 Aşamalı UGC & Büyüme Metodolojisi',
      "step1-title": "Kreatif & Kanca Araştırması",
      "step1-desc": "Rakip kreatifleri, TikTok trendleri ve hedef kitle ağrı noktalarından yüksek potansiyelli kancalar (hooks) çıkarımı.",
      "step2-title": "Senaryo & A/B Varyasyonları",
      "step2-desc": "Farklı görsel tempolar, ekran demoları ve net aksiyon çağrıları (CTA) içeren yapılandırılmış senaryolar.",
      "step3-title": "Üretici Briefing & Video QA",
      "step3-desc": "İçerik üreticilerine standartlaştırılmış yönergeler ve revizyon akışı ile yüksek kaliteli video teslimi.",
      "step4-title": "Veri Analizi & Sürekli İterasyon",
      "step4-desc": "3-saniye kanca oranı, retention ve tıklama oranına (CTR) göre sürekli yeni kreatif testleri.",

      // Part 2: Data Analytics
      "data-badge-text": "Part 2 • Veri Analitiği & İş Zekası",
      "data-sec-title": "Data Analytics, SQL & Power BI Dashboards",
      "data-sec-desc": "Ham verileri temizleme, SQL sorgulama, Python keşifsel veri analizi (EDA) ve Power BI/DAX ile karar alıcılar için interaktif iş panolarına dönüştürme.",
      "p-northstar-title": "NorthStar Commerce Analytics",
      "p-northstar-desc": "Satış, müşteri, ürün, teslimat, iade, geri ödeme ve memnuniyet verilerini tek bir kapsamlı e-ticaret analitiği çatısı altında birleştirdim.",
      "p-northstar-f1": "Python ile veri temizleme ve keşifsel analiz (EDA) gerçekleştirildi.",
      "p-northstar-f2": "Yeniden kullanılabilir DAX ölçütleri ve çok sayfalı Power BI raporu modellendi.",
      "p-northstar-f3": "Gelir, ürün performansı, kurye verimliliği ve iade trendleri raporlandı.",
      "p-sales-title": "Satış Performansı & Gelir Dashboard'u",
      "p-sales-desc": "2.500 sipariş satırı ve 1.250 sipariş verisi analiz edilerek aylık, bölgesel, kategori ve satış kanalı bazlı gelir performansları incelendi.",
      "p-sales-f1": "KPI takibi ile bölgesel ve kategori bazlı ciro trendleri.",
      "p-sales-f2": "Python ile aykırı değer ve dağılım kontrolleri, SQL ile veri dönüşümleri.",
      "p-sales-f3": "Filtrelenebilir dinamik Power BI panosu.",
      "p-hr-title": "İK Analitiği & İşten Ayrılma (Attrition) Panosu",
      "p-hr-desc": "1.800 çalışan kaydı ve 193 işten ayrılma vakası detaylı şekilde analiz edilerek ayrılma kök nedenleri ortaya konuldu.",
      "p-hr-f1": "Departman, fazla mesai, iş tatmini ve demografik kırılımlara göre analiz.",
      "p-hr-f2": "İş gücü yönetimi ve yetenek tutundurma için özel İK metrikleri geliştirildi.",
      "p-churn-title": "Müşteri Terk Analizi (Customer Churn)",
      "p-churn-desc": "2.000 müşteri verisi analiz edilerek %24.8 terk oranı ölçüldü; sözleşme tipi, kıdem ve destek etkileşimlerinin churn üzerindeki etkileri modellendi.",
      "p-churn-f1": "12 adet SQL sorgusu ile derinlemesine ilişkisel analiz ve veri temizleme.",
      "p-churn-f2": "Python EDA ile değişkenler arası korelasyon ve görselleştirme.",

      // Part 3: Tech
      "tech-badge-text": "Part 3 • Yazılım & Full-Stack",
      "tech-sec-title": "Full-Stack & Yazılım Geliştirme",
      "tech-sec-desc": "Basefy şirketindeki 8 aylık C#/.NET ve SQL Server staj deneyimim, RESTful API entegrasyonları, modern web ve Unity oyun geliştirme projelerim.",
      "basefy-title": "Basefy Company — Uzun Dönem Yazılım Stajyeri",
      "basefy-desc": "Basefy bünyesinde Agile/Scrum metodolojisiyle çalışan yazılım ekibiyle gerçek dünya projelerinde 8 ay boyunca aktif rol aldım.",
      "basefy-p1": "C# ve .NET kullanarak backend servisleri, API geliştirme, iş mantığı katmanları ve SQL Server veritabanı operasyonları.",
      "basefy-p2": "Sistem testleri, hata ayıklama (debugging), API uç noktaları doğrulama ve teknik ürün anlayışı.",
      "basefy-p3": "Git ile versiyon kontrolü, pull request incelemeleri ve sprint toplantılarında aktif iş birliği.",
      "proj-car-desc": "Kullanıcıların araç modellerini listeleyebileceği, detayları inceleyebileceği ve rezervasyon yapabileceği modern, duyarlı (responsive) web platformu.",
      "proj-fps-desc": "Karakter kontrolü, silah mekanikleri ve düşmanların ana karakteri otomatik takip edebilmesi için yapay zeka (NavMesh/AI) mekanikleri entegre edilmiş 3D FPS oyunu.",
      "proj-city-desc": "Tarihçe, gezilecek yerler, yöresel lezzetler ve interaktif iletişim modülü içeren kullanıcı dostu şehir tanıtım platformu.",

      // Part 4: Story & Gallery
      "story-badge-text": "Part 4 • Uluslararası Deneyim & Yaşam",
      "story-sec-title": "Polonya (EYE) Yolculuğum & Hikayem",
      "story-sec-desc": "Erasmus for Young Entrepreneurs programı ile Polonya'daki iş ekosistemi, kültürlerarası iletişim, doğa tutkum ve yaşam tarzım.",
      "story-p1": "Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi <strong>Yönetim Bilişim Sistemleri (MIS - %100 İngilizce)</strong> altyapımın ardından, Avrupa Birliği'nin prestijli <strong>Erasmus for Young Entrepreneurs (EYE)</strong> programı kapsamında <strong>Varşova, Polonya</strong>'ya geldim.",
      "story-p2": "Varşova'da günlük olarak C1 seviyesinde profesyonel İngilizce iletişim kuruyor, global iş kültürü, mobil uygulama geliştiriciliği ve büyüme stratejileri üzerine deneyim kazanıyorum. Seyahatlerimde ise Polonya'nın tarihi ve doğal rotalarını keşfediyorum.",
      "pill-edu": "YBS (MIS - %100 İngilizce) Altyapısı & YetGen Akademi",
      "pill-eye": "Varşova, Polonya • Uluslararası İş & Girişimcilik Deneyimi",
      "pill-hobby": "Trekking, Pilates, Dünya Edebiyatı (*Gurur ve Önyargı*) & Müzik",
      "gf-all": "Tüm Fotoğraflar",
      "gf-poland": "Polonya & Gezi",
      "gf-grad": "Özel Anlar",
      "gf-life": "Yaşam & Doğa",

      // Part 5: Timeline
      "tl-badge-text": "Kariyer & Eğitim",
      "tl-sec-title": "Deneyim & Eğitim Zaman Çizelgesi",
      "tl-sec-desc": "Kronolojik olarak iş deneyimlerim, uluslararası programlarım ve akademik geçmişim.",
      "tl-item1-title": "Erasmus for Young Entrepreneurs (EYE)",
      "tl-item1-sub": "Avrupa Birliği Girişimcilik & İş Ekosistemi Programı",
      "tl-item1-body": "Varşova, Polonya'da uluslararası bir iş ortamında günlük akıcı İngilizce iletişim ile mobil uygulama geliştirme, büyüme ve içerik operasyonları üzerine çalışıyorum.",
      "tl-item2-title": "UGC & Content Specialist",
      "tl-item2-body": "TikTok organik büyümesi ve kullanıcı kazanımı için viral video konseptleri, içerik üretici briefleri ve video kalite/revizyon süreçlerini yönetiyorum.",
      "tl-item3-title": "Uzun Dönem Yazılım Geliştirme Stajyeri",
      "tl-item3-body": "Agile takımda C#, .NET ve SQL Server kullanarak backend servisleri, API geliştirme, veritabanı optimizasyonu ve sistem testlerinde 8 ay görev aldım.",
      "tl-item4-title": "İçerik Üreticisi & Büyüme Lideri",
      "tl-item4-body": "Kısa videolar ile 0'dan 10.000+ takipçiye ulaşan organik bir topluluk kurdum; 100+ farklı içerik formatı test ederek kanca oranlarını modelledim.",
      "tl-item5-title": "Yönetim Bilişim Sistemleri (MIS - %100 İngilizce)",
      "tl-item5-body": "Veritabanı Sistemleri, İstatistik, İş Analitiği, Yazılım Geliştirme ve Nesne Yönelimli Programlama odaklı İngilizce müfredat ve teknik projeler.",

      // Part 6: CVs & Contact
      "cv-sec-badge": "Özgeçmiş Dosyaları",
      "cv-sec-title": "Hedefinize Uygun CV'yi İndirin",
      "cv-sec-desc": "İster Veri Analitiği pozisyonları ister UGC & Büyüme Pazarlaması rolleri için detaylı özgeçmişime tek tıkla ulaşabilirsiniz.",
      "cv-data-desc": "4 kapsamlı portfolyo projesi (NorthStar Commerce, Sales Performance, HR Analytics, Customer Churn) ve 8 aylık teknik staj deneyimini içeren analitik CV.",
      "cv-ugc-desc": "Sone mobil müzik uygulaması, 10K+ topluluk yönetimi, ASO vaka çalışmaları, Polonya EYE programı ve kreatif test süreçlerini içeren büyüme odaklı CV.",
      "btn-dl-data": "Data Analyst CV İndir (PDF)",
      "btn-dl-ugc": "UGC & Growth CV İndir (PDF)",
      "contact-badge-text": "Bana Ulaşın",
      "contact-sec-title": "Birlikte Harika Projeler Üretelim",
      "contact-sec-desc": "Tam zamanlı, hibrit veya uzaktan (remote) iş teklifleri, UGC iş birlikleri veya projeleriniz için aşağıdaki formdan ya da doğrudan iletişim kanallarımdan bana ulaşabilirsiniz.",
      "lbl-email-title": "E-posta",
      "lbl-phone-title": "Telefon / WhatsApp",
      "lbl-loc-title": "Lokasyon",
      "lbl-loc-val": "Varşova, Polonya (EYE) / Adana, Türkiye",
      "label-name": "Adınız Soyadınız",
      "label-email": "E-posta Adresiniz",
      "label-subject": "Konu / Pozisyon",
      "label-message": "Mesajınız",
      "btn-send-text": "Mesajı Gönder",
      "footer-bio": "Data-Driven Analytics • Creative UGC Growth • Full-Stack Development",
      "footer-text": "© 2026 Gülsüm Utlu. Tüm hakları saklıdır."
    },

    en: {
      // Navbar
      "nav-home": "Home",
      "nav-ugc": "UGC & Growth",
      "nav-data": "Data Analytics",
      "nav-tech": "Software Dev",
      "nav-story": "Story & Gallery",
      "nav-timeline": "Experience",
      "nav-contact": "Contact & CV",
      "status-badge": "Open to Opportunities",

      // Hero
      "hero-badge": '<i class="fa-solid fa-sparkles"></i> <span>Open to Global & Remote Roles</span>',
      "hero-title": 'Hello, I am <br><span class="gradient-text">Gulsum Utlu</span>',
      "hero-subtitle": "Where Data-Driven Analytics Meets Creative Growth & Full-Stack Tech",
      "hero-bio": "With a strong foundation in Management Information Systems (MIS - 100% English), I am currently based in Poland through the Erasmus for Young Entrepreneurs (EYE) program. Combining 8 months of C#/.NET & SQL Server engineering experience, Power BI & Python data analytics skills, and UGC / viral video scaling expertise at Sone mobile music app to build high-impact, scalable results.",
      "hero-btn-projects": '<i class="fa-solid fa-rocket"></i> Explore My Work',
      "hero-btn-cv": '<i class="fa-solid fa-file-pdf"></i> Download CVs',
      "hero-btn-contact": '<i class="fa-solid fa-paper-plane"></i> Get in Touch',
      "stat-intern": "Full-Stack Intern",
      "stat-creator": "Organic Community",
      "stat-bi": "Power BI & SQL",
      "stat-global": "Global Experience",

      // Floating Hero Badges
      "fb-sone-sub": "Sone Music App",
      "fb-sone-title": "UGC & Growth Lead",
      "fb-data-sub": "Data & Analytics",
      "fb-tech-sub": "Basefy (8-Month Intern)",
      "fb-loc-sub": "Location",
      "fb-loc-val": "Warsaw (EYE) / TR",

      // Role Filter Tabs
      "tab-all": "All Pillars",
      "tab-ugc": "UGC & App Growth",
      "tab-data": "Data Analytics & BI",
      "tab-tech": "Full-Stack & Software",

      // Part 1: UGC & Growth
      "ugc-badge-text": "Part 1 • Creative Growth & Marketing",
      "ugc-sec-title": "UGC, Short-Form Video Strategy & App Growth",
      "ugc-sec-desc": "Scaling organic user acquisition for mobile apps through viral storytelling, App Store Optimization (ASO), and structured creative testing frameworks.",
      "sone-title": "Sone (Mobile Music App)",
      "sone-role": '<i class="fa-solid fa-briefcase"></i> UGC & Content Specialist (Remote)',
      "sone-desc": "Spearheading UGC and TikTok acquisition video concepts for Sone, engineering viral hooks, on-screen demos, and high-converting creative formats.",
      "sone-f1": "Developing structured creator briefs including visual pacing, on-screen app demos, hook variations, and clear CTAs.",
      "sone-f2": "Reviewing incoming creator submissions, providing actionable feedback, and managing revision workflows.",
      "sone-f3": "Analyzing performance metrics (3-sec hook rate, watch time, CTR) to iterate on future creative roadmaps.",
      "creator-title": "Personal Brand & Community Growth",
      "creator-role": '<i class="fa-solid fa-chart-line"></i> Content Creator & Growth Lead (10K+ Followers)',
      "creator-desc": "Built and scaled an organic social media community from 0 to 10,000+ active followers through short-form video production.",
      "creator-f1": "Tested 100+ creative formats, identifying high-performing hooks, audience retention triggers, and viral formats.",
      "creator-f2": "Managed end-to-end production: ideation, scripting, filming, editing, and community engagement.",
      "creator-f3": "Iterated continuously based on audience analytics and short-form algorithmic shifts.",
      "aso-title": "App Store Optimization (ASO) & Growth",
      "aso-role": '<i class="fa-solid fa-mobile-screen-button"></i> Astro & Sensor Tower Analytics',
      "aso-desc": "Executed data-driven ASO strategies to elevate store visibility and maximize organic search installs.",
      "aso-f1": "<strong>Language Learning App (Flashcard):</strong> Conducted keyword research, gap analysis, and visual asset positioning via Astro & Sensor Tower (+15-20% search visibility uplift).",
      "aso-f2": "<strong>Manifest & Affirmation App:</strong> Researched high-intent organic search queries and refined store listing assets.",
      "aso-f3": "Built performance tracking dashboards to analyze creator retention, engagement trends, and campaign KPIs.",
      "framework-title": '<i class="fa-solid fa-arrows-spin" style="color: var(--accent-ugc);"></i> 4-Stage UGC & Growth Methodology',
      "step1-title": "Creative & Hook Research",
      "step1-desc": "Extracting high-intent hooks from competitor ads, platform trends, and target audience pain points.",
      "step2-title": "Scriptwriting & A/B Angles",
      "step2-desc": "Structuring fast visual pacing, on-screen product value demos, and definitive CTAs with multiple angles.",
      "step3-title": "Creator Briefing & Video QA",
      "step3-desc": "Equipping creators with standardized guidelines and structured feedback loops for consistent output quality.",
      "step4-title": "Data Analytics & Iteration",
      "step4-desc": "Evaluating 3-sec hook retention, average watch time, and CTR to continuously iterate winning creatives.",

      // Part 2: Data Analytics
      "data-badge-text": "Part 2 • Data Analytics & Business Intelligence",
      "data-sec-title": "Data Analytics, SQL & Power BI Dashboards",
      "data-sec-desc": "Cleaning messy datasets, advanced SQL querying, Python exploratory data analysis (EDA), and building multi-page Power BI dashboards.",
      "p-northstar-title": "NorthStar Commerce Analytics",
      "p-northstar-desc": "Consolidated sales, customer, product, delivery, return, refund, and customer satisfaction datasets into a unified commerce analytics suite.",
      "p-northstar-f1": "Cleaned and explored raw data in Python with EDA workflows.",
      "p-northstar-f2": "Engineered reusable DAX measures and an interactive multi-page Power BI dashboard.",
      "p-northstar-f3": "Reported profitability, customer behavior, delivery efficiency, and return trends.",
      "p-sales-title": "Sales Performance & Revenue Dashboard",
      "p-sales-desc": "Analyzed 2,500 order lines across 1,250 orders, driving insights on $428.6K revenue and $133.2K profit (31.1% margin).",
      "p-sales-f1": "Monthly, regional, category, and sales channel performance views with KPI tracking.",
      "p-sales-f2": "Data transformations in SQL Server and distribution validation in Python.",
      "p-sales-f3": "Dynamic interactive filtering and cross-highlighting in Power BI.",
      "p-hr-title": "HR Analytics & Workforce Attrition Dashboard",
      "p-hr-desc": "Analyzed 1,800 employee records, identifying root cause drivers for 193 attrition cases (10.7% attrition rate).",
      "p-hr-f1": "Examined attrition across department, overtime, satisfaction, and demographics.",
      "p-hr-f2": "Created workforce retention KPIs and automated executive HR reporting.",
      "p-churn-title": "Customer Churn & Retention Analysis",
      "p-churn-desc": "Cleaned and analyzed 2,000 customer accounts; measured a 24.8% churn rate and identified churn correlations across contract types and tenure.",
      "p-churn-f1": "Authored 12 structured SQL queries for deep relational segmentation.",
      "p-churn-f2": "Conducted Python correlation analysis and Power BI visualizations.",

      // Part 3: Tech
      "tech-badge-text": "Part 3 • Software & Full-Stack",
      "tech-sec-title": "Full-Stack Development & Software Engineering",
      "tech-sec-desc": "8-month backend engineering internship at Basefy (C#, .NET, SQL Server), RESTful API integrations, responsive web apps, and Unity 3D game development.",
      "basefy-title": "Basefy Company — Long-Term Software Development Intern",
      "basefy-desc": "Collaborated for 8 months with the engineering team in an Agile/Scrum environment on production-grade systems.",
      "basefy-p1": "Developed backend logic, service layers, RESTful APIs, and database operations using C#, .NET, and SQL Server.",
      "basefy-p2": "Conducted unit testing, system debugging, and API endpoint verification for AI & tech products.",
      "basefy-p3": "Collaborated via Git version control, pull requests, and active sprint participation.",
      "proj-car-desc": "Modern responsive car rental web portal with interactive vehicle catalog, filter system, and booking UI.",
      "proj-fps-desc": "3D FPS game built with Unity & C#, featuring custom player controller mechanics, weapon handling, and enemy AI auto-tracking.",
      "proj-city-desc": "Comprehensive city guide web portal highlighting historical heritage, landmarks, local cuisine, and contact forms.",

      // Part 4: Story & Gallery
      "story-badge-text": "Part 4 • Global Immersion & Story",
      "story-sec-title": "My Poland (EYE) Journey & Story",
      "story-sec-desc": "Erasmus for Young Entrepreneurs in Poland, intercultural collaboration, passion for nature, literature, and active lifestyle.",
      "story-p1": "With a strong academic background in <strong>Management Information Systems (MIS - 100% English)</strong> from Adana Alparslan Turkes STU, I relocated to <strong>Warsaw, Poland</strong> through the European Union's prestigious <strong>Erasmus for Young Entrepreneurs (EYE)</strong> program.",
      "story-p2": "Communicating daily in professional C1 English within an international environment, I focus on mobile product growth, creator workflows, and tech innovation while enjoying discovering historical Polish cities like Lublin during travels.",
      "pill-edu": "MIS (100% English) Academic Foundation & YetGen Academy",
      "pill-eye": "Warsaw, Poland • European Business Ecosystem Immersion",
      "pill-hobby": "Trekking, Pilates, World Literature (*Pride & Prejudice*) & Music",
      "gf-all": "All Photos",
      "gf-poland": "Poland & Travel",
      "gf-grad": "Moments",
      "gf-life": "Lifestyle & Nature",

      // Part 5: Timeline
      "tl-badge-text": "Career & Education",
      "tl-sec-title": "Experience & Education Timeline",
      "tl-sec-desc": "Chronological view of my professional roles, international programs, and academic milestones.",
      "tl-item1-title": "Erasmus for Young Entrepreneurs (EYE)",
      "tl-item1-sub": "European Union Entrepreneurship & Business Immersion",
      "tl-item1-body": "Based in Warsaw, Poland, collaborating daily in professional English on mobile app growth, digital marketing, and tech startup operations.",
      "tl-item2-title": "UGC & Content Specialist",
      "tl-item2-body": "Spearheading TikTok organic acquisition, creator briefing frameworks, and video QA for Sone mobile music app.",
      "tl-item3-title": "Long-Term Software Development Intern (8 Mos)",
      "tl-item3-body": "Engineered backend services, APIs, database operations, and system testing using C#, .NET, and SQL Server in an Agile team at Basefy.",
      "tl-item4-title": "Content Creator & Growth Lead",
      "tl-item4-body": "Scaled an organic community from 0 to 10,000+ followers through short-form video production; tested 100+ creative hooks.",
      "tl-item5-title": "Management Information Systems (MIS - 100% English)",
      "tl-item5-body": "100% English coursework and technical projects covering Database Systems, Business Analytics, Statistics, Software Development, and OOP.",

      // Part 6: CVs & Contact
      "cv-sec-badge": "Resume Downloads",
      "cv-sec-title": "Download the Relevant CV for Your Goal",
      "cv-sec-desc": "Access my specialized resumes tailored for either Data Analytics & BI or UGC & Growth Marketing roles with one click.",
      "cv-data-desc": "Featuring 4 portfolio analytics projects (NorthStar, Sales, HR Attrition, Customer Churn) and 8 months of software engineering experience.",
      "cv-ugc-desc": "Showcasing Sone music app UGC lead work, 10K+ community growth, ASO case studies, Poland EYE immersion, and creative frameworks.",
      "btn-dl-data": "Download Data Analyst CV (PDF)",
      "btn-dl-ugc": "Download UGC & Growth CV (PDF)",
      "contact-badge-text": "Get in Touch",
      "contact-sec-title": "Let's Build Great Things Together",
      "contact-sec-desc": "Available for full-time, hybrid, or remote opportunities, UGC brand collaborations, or tech initiatives. Reach out via the form below or direct channels.",
      "lbl-email-title": "Email",
      "lbl-phone-title": "Phone / WhatsApp",
      "lbl-loc-title": "Location",
      "lbl-loc-val": "Warsaw, Poland (EYE) / Adana, Turkiye",
      "label-name": "Full Name",
      "label-email": "Email Address",
      "label-subject": "Subject / Position",
      "label-message": "Your Message",
      "btn-send-text": "Send Message",
      "footer-bio": "Data-Driven Analytics • Creative UGC Growth • Full-Stack Development",
      "footer-text": "© 2026 Gulsum Utlu. All rights reserved."
    }
  };

  // =========================================================================
  // 2. LANGUAGE SWITCHER LOGIC
  // =========================================================================
  let currentLang = localStorage.getItem("site_lang") || "tr";

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("site_lang", lang);

    document.documentElement.lang = lang;

    // Update active button state
    const trBtn = document.getElementById("tr-btn");
    const enBtn = document.getElementById("en-btn");
    if (lang === "tr") {
      trBtn?.classList.add("active");
      enBtn?.classList.remove("active");
    } else {
      enBtn?.classList.add("active");
      trBtn?.classList.remove("active");
    }

    // Apply translations
    const dict = translations[lang];
    for (const key in dict) {
      const el = document.getElementById(key);
      if (el) {
        // If content has HTML tags, use innerHTML, else textContent
        if (dict[key].includes("<") && dict[key].includes(">")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    }

    // Update Form Placeholders
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    if (lang === "tr") {
      if (nameInput) nameInput.placeholder = "Adınızı ve soyadınızı giriniz";
      if (emailInput) emailInput.placeholder = "ornek@alanadi.com";
      if (subjectInput) subjectInput.placeholder = "Proje, UGC İş Birliği veya İş Fırsatı";
      if (messageInput) messageInput.placeholder = "Mesajınızı buraya yazınız...";
    } else {
      if (nameInput) nameInput.placeholder = "Enter your full name";
      if (emailInput) emailInput.placeholder = "example@domain.com";
      if (subjectInput) subjectInput.placeholder = "Project, UGC Collaboration or Job Opportunity";
      if (messageInput) messageInput.placeholder = "Write your message here...";
    }
  }

  document.getElementById("tr-btn")?.addEventListener("click", () => setLanguage("tr"));
  document.getElementById("en-btn")?.addEventListener("click", () => setLanguage("en"));

  // Initialize Language
  setLanguage(currentLang);

  // =========================================================================
  // 3. THEME TOGGLE (DARK / LIGHT MODE)
  // =========================================================================
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  let currentTheme = localStorage.getItem("site_theme") || "light";

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("site_theme", theme);

    if (theme === "dark") {
      themeIcon?.classList.replace("fa-moon", "fa-sun");
    } else {
      themeIcon?.classList.replace("fa-sun", "fa-moon");
    }
  }

  themeToggle?.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  // Initialize Theme
  applyTheme(currentTheme);

  // =========================================================================
  // 4. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  mobileToggle?.addEventListener("click", () => {
    navMenu?.classList.toggle("open");
    const icon = mobileToggle.querySelector("i");
    if (navMenu?.classList.contains("open")) {
      icon?.classList.replace("fa-bars", "fa-xmark");
    } else {
      icon?.classList.replace("fa-xmark", "fa-bars");
    }
  });

  // Auto-close nav when clicking menu link
  navMenu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      const icon = mobileToggle?.querySelector("i");
      icon?.classList.replace("fa-xmark", "fa-bars");
    });
  });

  // =========================================================================
  // 5. ROLE FILTER TABS (Hero Quick Navigation & Filter)
  // =========================================================================
  const roleTabButtons = document.querySelectorAll(".role-tab-btn");
  const pillarSections = document.querySelectorAll(".pillar-section");

  roleTabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      // Update button state
      roleTabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // Filter sections visibility or scroll
      if (filter === "all") {
        pillarSections.forEach(sec => {
          sec.style.display = "block";
        });
      } else {
        pillarSections.forEach(sec => {
          const cat = sec.getAttribute("data-category");
          if (cat === filter) {
            sec.style.display = "block";
            sec.scrollIntoView({ behavior: "smooth" });
          } else {
            sec.style.display = "none";
          }
        });
      }
    });
  });

  // =========================================================================
  // 6. PHOTO GALLERY FILTER
  // =========================================================================
  const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");
  const photoItems = document.querySelectorAll(".photo-item");

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-gallery-filter");

      galleryFilterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      photoItems.forEach(item => {
        const cat = item.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // =========================================================================
  // 7. LIGHTBOX MODAL
  // =========================================================================
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");

  window.openModal = function (imgSrc, captionText) {
    if (modal && modalImg) {
      modalImg.src = imgSrc;
      if (modalCaption) modalCaption.textContent = captionText || "";
      modal.classList.add("active");
      document.body.style.overflow = "hidden"; // Prevent page scroll while modal is open
    }
  };

  window.closeModal = function () {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("active")) {
      closeModal();
    }
  });

  // =========================================================================
  // 8. FORMSPREE AJAX SUBMISSION
  // =========================================================================
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const submitBtn = document.getElementById("contact-submit");

  if (contactForm && formSuccess) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const originalBtnHtml = submitBtn?.innerHTML || "";

      // Loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + (currentLang === "tr" ? "Gönderiliyor..." : "Sending...");
      }

      const data = new FormData(contactForm);
      fetch(contactForm.action, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json"
        }
      })
        .then(response => {
          if (response.ok) {
            contactForm.reset();
            contactForm.style.display = "none";
            formSuccess.innerHTML = `
              <div style="padding: 1.5rem; background: rgba(16, 185, 129, 0.1); border: 1px solid #10b981; border-radius: 12px; color: #10b981;">
                <i class="fa-solid fa-circle-check" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
                <p style="font-size: 1.1rem; font-weight: 700;">${currentLang === "tr" ? "Teşekkürler! Mesajınız başarıyla iletildi." : "Thank you! Your message has been sent successfully."}</p>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.3rem;">${currentLang === "tr" ? "En kısa sürede sizinle iletişime geçeceğim." : "I will get back to you as soon as possible."}</p>
              </div>
            `;
          } else {
            throw new Error("Form submission failed");
          }
        })
        .catch(() => {
          formSuccess.innerHTML = `
            <div style="padding: 1rem; background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; border-radius: 8px; color: #ef4444;">
              <i class="fa-solid fa-circle-exclamation"></i> ${currentLang === "tr" ? "Bir hata oluştu. Lütfen doğrudan e-posta ile ulaşın." : "An error occurred. Please reach out via direct email."}
            </div>
          `;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
        });
    });
  }

  // =========================================================================
  // 9. SCROLLSPY (Active Navigation Link on Scroll)
  // =========================================================================
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav ul li a");

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset + 120;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNavOnScroll);
});
