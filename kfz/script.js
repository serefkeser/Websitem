(() => {
  const WHATSAPP_NUMBER = "4951029328745";

  const translations = {
    de: {
      skip_link: "Zum Inhalt springen",
      nav_services: "Leistungen",
      nav_workshop: "Werkstatt",
      nav_reviews: "Bewertungen",
      nav_booking: "Termin anfragen",
      nav_contact: "Kontakt",
      menu_open_label: "Menü öffnen",
      status_open: "Jetzt geöffnet · bis 17:00 Uhr",
      status_closed: "Geschlossen · Mo–Fr 08:00–17:00",
      hero_title: "Präzise Kfz-Reparatur in Laatzen-Rethen.",
      hero_lead:
        "Freier Fachbetrieb unter Leitung von Inhaber Hatay Ekinci. Sorgfältige Diagnose, transparente Erklärung vor jedem Teiletausch und zuverlässige Arbeit für Alltagsfahrzeuge, Sportwagen und Klassiker.",
      hero_cta_booking: "Termin anfragen",
      wa_hero_btn: "Per WhatsApp schreiben",
      wa_direct_link: "Oder direkt per WhatsApp schreiben",
      wa_contact_link: "Nachricht senden",
      wa_default_msg: "Guten Tag, ich habe eine Anfrage für mein Fahrzeug.",
      wa_aria_label: "Per WhatsApp kontaktieren",
      fact_rating_label: "Google-Bewertung",
      fact_rating_value: "5,0 / 5,0 · 10 Bewertungen",
      fact_hours_label: "Öffnungszeiten",
      fact_hours_value: "Mo–Fr 08:00–17:00 Uhr",
      fact_address_label: "Standort",
      hero_caption: "Fachbetrieb in Laatzen-Rethen · Alle Marken & Klassiker",
      philosophy_title: "Auf Vertrauen",
      philosophy_sub: "Arbeitsweise in unserer Werkstatt",
      philosophy_quote:
        "„Vor jedem Austausch werden Sie informiert und bekommen erklärt, warum ein Bauteil ersetzt werden sollte. Das ist selbstverständlich bei uns.“",
      philosophy_cite:
        "Nach dem Werkstattprinzip von Inh. Hatay Ekinci, bestätigt in Kundenbewertungen auf Google",
      services_title: "Leistungen im Fachbetrieb",
      services_intro:
        "Klare Absprachen, saubere Ausführung und fachgerechte Prüfung für Pkw aller Hersteller. Wählen Sie einen Bereich aus, um ihn direkt in Ihre Terminanfrage zu übernehmen.",
      srv_1_title: "Inspektion & Wartung",
      srv_1_tags: "Ölwechsel · Luft- & Innenraumfilter",
      srv_1_desc:
        "Planmäßige Wartung nach Herstellervorgaben inklusive Motorölwechsel, Filtertausch und Sichtprüfung sicherheitsrelevanter Baugruppen.",
      srv_2_title: "Bremsenservice & Reparatur",
      srv_2_tags: "Bremsscheiben · Beläge · Bremsflüssigkeit",
      srv_2_desc:
        "Fachgerechte Prüfung und Instandsetzung der gesamten Bremsanlage für präzise Verzögerung im Stadtverkehr und auf der Autobahn.",
      srv_3_title: "Kfz-Elektrik & Diagnose",
      srv_3_tags: "Fehlerspeicher · Sensorik · Bordelektrik",
      srv_3_desc:
        "Systematische Fehlersuche bei Warnmeldungen, Startproblemen oder elektrischen Defekten mit fundierter Fachkompetenz.",
      srv_4_title: "Lenkung, Fahrwerk & Aufhängung",
      srv_4_tags: "Querlenker · Stoßdämpfer · Lenkgetriebe",
      srv_4_desc:
        "Beseitigung von Fahrwerksgeräuschen, Spiel in der Lenkung oder Verschleiß an Achsen und Aufhängung für ruhiges Fahrverhalten.",
      srv_5_title: "Motor- & Mechanikarbeiten",
      srv_5_tags: "Motordiagnose · Dichtungen · Aggregate",
      srv_5_desc:
        "Mechanische Instandsetzung am Motor, Prüfung von Nebenaggregaten und saubere Fehlerbehebung statt vorschnellem Teiletausch.",
      srv_6_title: "Sportwagen, Youngtimer & Klassiker",
      srv_6_tags: "Alfa Romeo · Porsche · Mercedes · Ferrari",
      srv_6_desc:
        "Aufmerksame Wartung und technische Betreuung für anspruchsvolle Liebhaberfahrzeuge, klassische Coupés und moderne Sportlimousinen.",
      srv_btn: "Für diesen Service anfragen",
      aside_title: "Erst prüfen, dann gemeinsam entscheiden",
      aside_body:
        "Bevor ein Bauteil getauscht wird, erklären wir Ihnen am Fahrzeug oder telefonisch den Befund und besprechen den sinnvollen Umfang. So behalten Sie jederzeit volle Kostenkontrolle.",
      aside_link: "Direkt zur Terminanfrage",
      workshop_title: "Vom Alltagsfahrzeug bis zum Sportwagenklassiker",
      workshop_intro:
        "In unserer hellen Werkstatt in Laatzen-Rethen stehen tägliche Pendlerfahrzeuge neben klassischen Sportwagen von Porsche, Ferrari, Alfa Romeo oder Mercedes-Benz. Jedes Fahrzeug bekommt die gleiche ruhige Sorgfalt.",
      pillar_1_title: "Persönliche Betreuung durch den Inhaber",
      pillar_1_desc:
        "Sie sprechen direkt mit Inhaber Hatay Ekinci über Ihr Fahrzeug, ohne Callcenter oder anonyme Annahmeschalter.",
      pillar_2_title: "Deutsch & Türkisch vor Ort",
      pillar_2_desc:
        "Klare Kommunikation auf Deutsch oder Türkisch, damit technische Diagnosen verständlich bleiben.",
      pillar_3_title: "Barrierefreier Zugang in Rethen",
      pillar_3_desc:
        "Rollstuhlgerechter Eingang, ausgewiesener Parkplatz direkt am Hof und Sitzgelegenheit im Empfangsbereich.",
      pillar_4_title: "Verkehrsgünstige Lage nahe B6",
      pillar_4_desc:
        "Greifswalder Straße 3 in 30880 Laatzen-Rethen, unmittelbar über die Lüneburger Straße erreichbar.",
      reviews_title: "Was Kundinnen und Kunden auf Google berichten",
      reviews_intro:
        "Alle 10 vorliegenden Google-Bewertungen für KFZ-Reparaturen Schwertfeger Inh. Hatay Ekinci tragen die volle Punktzahl.",
      rating_count: "10 Bewertungen auf Google",
      rev_mark_tags: "Leistungen: Luft- & Innenraumfilter, Ölwechsel, Lenkung & Aufhängung",
      owner_reply_label: "Antwort von Inh. Hatay Ekinci:",
      rev_poege_tags: "Leistung: Elektrik · Positiv: Professionalität",
      rev_depping_tags: "Leistungen: Bremsenservice, Elektrik, Ölwechsel",
      reviews_maps_link: "Eintrag auf Google Maps ansehen",
      booking_title: "Termin- & Rückrufanfrage vorbereiten",
      booking_intro:
        "Die Terminvergabe erfolgt bei uns direkt und unkompliziert am Telefon. Stellen Sie hier in wenigen Sekunden die wichtigsten Angaben zu Ihrem Fahrzeug zusammen und rufen Sie uns direkt an oder kopieren Sie Ihre Übersicht.",
      direct_call_label: "Direkte Werkstattrufnummer",
      direct_call_hours: "Montag bis Freitag · 08:00 bis 17:00 Uhr",
      form_service: "Gewünschte Leistung",
      opt_srv_1: "Inspektion & Wartung",
      opt_srv_2: "Bremsenservice & Reparatur",
      opt_srv_3: "Kfz-Elektrik & Diagnose",
      opt_srv_4: "Lenkung, Fahrwerk & Aufhängung",
      opt_srv_5: "Motor- & Mechanikarbeiten",
      opt_srv_6: "Sportwagen, Youngtimer & Klassiker",
      form_vehicle: "Fahrzeug (Marke, Modell, Baujahr)",
      form_vehicle_ph: "z. B. Alfa Romeo Giulia, 2019",
      form_time: "Wunschzeit",
      opt_time_1: "Vormittags (08:00–12:00 Uhr)",
      opt_time_2: "Nachmittags (12:00–17:00 Uhr)",
      opt_time_3: "Flexibel (Mo–Fr 08:00–17:00 Uhr)",
      form_name: "Ihr Name",
      form_name_ph: "Vor- und Nachname",
      form_phone: "Telefonnummer",
      form_phone_ph: "z. B. 0171 1234567",
      form_notes: "Kurze Beschreibung (optional)",
      form_notes_ph: "Geräusch, Warnleuchte, fällige Inspektion oder gewünschter Termin...",
      form_submit: "Anfrage-Übersicht erstellen",
      form_error_missing:
        "Bitte füllen Sie mindestens Fahrzeug, Ihren Namen und Ihre Telefonnummer aus.",
      summary_title: "Ihre Anfrage-Übersicht",
      summary_hint:
        "Halten Sie diese Angaben beim Anruf bereit oder kopieren Sie sie mit einem Klick:",
      summary_copy: "Zusammenfassung kopieren",
      summary_copied: "Kopiert",
      summary_whatsapp: "Per WhatsApp senden",
      summary_call: "Jetzt anrufen: 05102 / 932 87 45",
      contact_title: "Anfahrt & Öffnungszeiten",
      contact_phone_label: "Telefon:",
      hours_heading: "Öffnungszeiten",
      day_mon: "Montag",
      day_tue: "Dienstag",
      day_wed: "Mittwoch",
      day_thu: "Donnerstag",
      day_fri: "Freitag",
      day_sat: "Samstag",
      day_sun: "Sonntag",
      day_closed: "Geschlossen",
      access_heading: "Ausstattung & Barrierefreiheit",
      access_1: "Rollstuhlgerechter Eingang",
      access_2: "Rollstuhlgerechter Parkplatz",
      access_3: "Rollstuhlgerechte Sitzgelegenheit",
      access_4: "Sprachunterstützung (Deutsch / Türkisch)",
      access_5: "Unisex-WC vorhanden",
      map_google_btn: "Route in Google Maps öffnen",
      map_osm_btn: "Größere Karte anzeigen",
      footer_privacy: "Datenschutz",
      privacy_title: "Datenschutzhinweise",
      privacy_p1:
        "1. Verantwortliche Stelle: KFZ-Reparaturen Schwertfeger, Inh. Hatay Ekinci, Greifswalder Straße 3, 30880 Laatzen, Telefon: 05102 / 932 87 45.",
      privacy_p2:
        "2. Keine Tracking-Cookies & lokale Formularverarbeitung: Diese Website setzt keine Werbe- oder Analyse-Cookies ein. Angaben im Formular zur Vorbereitung einer Terminanfrage werden ausschließlich lokal in Ihrem Browser zusammengestellt und nicht automatisiert an einen Server übertragen.",
      privacy_p3:
        "3. Eingebettete Karte (OpenStreetMap): Beim Laden der interaktiven Karte im Abschnitt „Anfahrt“ wird eine Verbindung zu Servern der OpenStreetMap Foundation hergestellt, wobei Ihre IP-Adresse technisch bedingt übermittelt wird.",
      privacy_p4:
        "4. Ihre Rechte: Sie haben jederzeit das Recht auf Auskunft, Berichtigung oder Löschung personenbezogener Daten, sofern Sie uns diese telefonisch oder im Rahmen eines Werkstattauftrags mitteilen."
    },
    tr: {
      skip_link: "İçeriğe geç",
      nav_services: "Hizmetler",
      nav_workshop: "Atölye",
      nav_reviews: "Yorumlar",
      nav_booking: "Randevu Talebi",
      nav_contact: "İletişim",
      menu_open_label: "Menüyü aç",
      status_open: "Şu an açık · 17:00'ye kadar",
      status_closed: "Kapalı · Pzt–Cum 08:00–17:00",
      hero_title: "Laatzen-Rethen'de Güvenilir Oto Tamir ve Bakım.",
      hero_lead:
        "İşletme sahibi Hatay Ekinci yönetiminde bağımsız uzman oto servisi. Her parça değişimi öncesi şeffaf bilgilendirme; günlük araçlar, spor otomobiller ve klasikler için özenli işçilik.",
      hero_cta_booking: "Randevu özeti oluştur",
      wa_hero_btn: "WhatsApp ile yazın",
      wa_direct_link: "Veya doğrudan WhatsApp'tan yazın",
      wa_contact_link: "Mesaj gönder",
      wa_default_msg: "Merhaba, aracım için bilgi almak istiyorum.",
      wa_aria_label: "WhatsApp ile iletişime geç",
      fact_rating_label: "Google Puanı",
      fact_rating_value: "5,0 / 5,0 · 10 Yorum",
      fact_hours_label: "Çalışma Saatleri",
      fact_hours_value: "Pzt–Cum 08:00–17:00",
      fact_address_label: "Adres",
      hero_caption: "Laatzen-Rethen Uzman Servis · Tüm Markalar ve Klasikler",
      philosophy_title: "Güvene Dayalı Hizmet",
      philosophy_sub: "Atölye çalışma prensibimiz",
      philosophy_quote:
        "„Her parça değişiminden önce size bilgi verilir ve neden değiştirilmesi gerektiği açıkça anlatılır. Bizde bu son derece doğaldır.“",
      philosophy_cite:
        "İşletme sahibi Hatay Ekinci'nin çalışma ilkesi ve Google müşteri yorumlarından doğrulanmıştır",
      services_title: "Uzmanlık Alanlarımız",
      services_intro:
        "Tüm marka binek araçlar için net iletişim, temiz işçilik ve doğru arıza tespiti. Randevu formuna doğrudan aktarmak için bir hizmet seçin.",
      srv_1_title: "Periyodik Bakım & Kontrol",
      srv_1_tags: "Yağ Değişimi · Hava & Polen Filtresi",
      srv_1_desc:
        "Üretici standartlarına uygun planlı bakım, motor yağı ve filtre değişimi ile güvenlik odaklı genel kontrol.",
      srv_2_title: "Fren Servisi & Onarımı",
      srv_2_tags: "Fren Diski · Balata · Fren Hidroliği",
      srv_2_desc:
        "Şehir içi ve otobanda güvenli duruş mesafesi için tüm fren sisteminin titiz kontrolü ve onarımı.",
      srv_3_title: "Oto Elektrik & Arıza Tespiti",
      srv_3_tags: "Arıza Belleği · Sensörler · Araç Elektriği",
      srv_3_desc:
        "Uyarı lambaları, marş sorunları ve elektriksel arızalarda yüksek teknik uzmanlıkla sistematik teşhis.",
      srv_4_title: "Direksiyon, Süspansiyon & Ön Takım",
      srv_4_tags: "Salıncak · Amortisör · Direksiyon Kutusu",
      srv_4_desc:
        "Süspansiyon sesleri, direksiyon boşluğu ve aks aşınmalarının giderilmesiyle dengeli ve sessiz sürüş.",
      srv_5_title: "Motor & Mekanik Onarımlar",
      srv_5_tags: "Motor Teşhisi · Contalar · Mekanik Aksam",
      srv_5_desc:
        "Gereksiz parça değişimi yerine doğru arıza tespiti ile motor ve mekanik aksamın kalıcı onarımı.",
      srv_6_title: "Spor Otomobiller & Klasik Araçlar",
      srv_6_tags: "Alfa Romeo · Porsche · Mercedes · Ferrari",
      srv_6_desc:
        "Özel bakım gerektiren klasik otomobiller, youngtimer modeller ve modern spor sedanlar için hassas servis.",
      srv_btn: "Bu hizmet için talep oluştur",
      aside_title: "Önce tespit, sonra birlikte karar",
      aside_body:
        "Herhangi bir parça değiştirilmeden önce arızayı araç başında veya telefonda size açıklar, gerekli işlemi birlikte netleştiririz.",
      aside_link: "Randevu formuna git",
      workshop_title: "Günlük Araçlardan Klasik Spor Otomobillere",
      workshop_intro:
        "Laatzen-Rethen'deki aydınlık atölyemizde günlük kullanılan araçların yanı sıra Porsche, Ferrari, Alfa Romeo ve Mercedes-Benz gibi özel araçlara da aynı özenle hizmet veriyoruz.",
      pillar_1_title: "İşletme Sahibinden Birebir İlgilenme",
      pillar_1_desc:
        "Çağrı merkezi olmadan doğrudan işletme sahibi Hatay Ekinci ile aracınız hakkında görüşürsünüz.",
      pillar_2_title: "Almanca & Türkçe İletişim",
      pillar_2_desc:
        "Tüm teknik tespit ve bakım adımlarını Almanca veya Türkçe olarak anlaşılır biçimde aktarıyoruz.",
      pillar_3_title: "Engelsiz Giriş ve Otopark",
      pillar_3_desc:
        "Tekerlekli sandalyeye uygun giriş, atölye önünde uygun park alanı ve bekleme oturma düzeni mevcuttur.",
      pillar_4_title: "B6 Yakınında Kolay Ulaşım",
      pillar_4_desc:
        "Greifswalder Straße 3, 30880 Laatzen-Rethen adresinde Lüneburger Straße üzerinden kolayca ulaşılır.",
      reviews_title: "Google Müşteri Yorumları",
      reviews_intro:
        "KFZ-Reparaturen Schwertfeger Inh. Hatay Ekinci için Google'daki 10 değerlendirmenin tamamı 5 yıldızdır (orijinal Almanca metinler).",
      rating_count: "Google'da 10 değerlendirme",
      rev_mark_tags: "Hizmetler: Hava ve polen filtresi, Yağ değişimi, Direksiyon ve süspansiyon",
      owner_reply_label: "İşletme sahibi Hatay Ekinci yanıtı:",
      rev_poege_tags: "Hizmet: Elektrik · Olumlu: Profesyonellik",
      rev_depping_tags: "Hizmetler: Fren servisi, Elektrik, Yağ değişimi",
      reviews_maps_link: "Google Haritalar kaydını aç",
      booking_title: "Randevu & Geri Arama Özeti Hazırlayın",
      booking_intro:
        "Randevularımızı hızlı ve doğrudan telefonla planlıyoruz. Buradan araç bilgilerinizi saniyeler içinde düzenleyip tek tıkla kopyalayabilir veya doğrudan arayabilirsiniz.",
      direct_call_label: "Doğrudan Atölye Telefonu",
      direct_call_hours: "Pazartesi – Cuma · 08:00 – 17:00",
      form_service: "İstenen Hizmet",
      opt_srv_1: "Periyodik Bakım & Kontrol",
      opt_srv_2: "Fren Servisi & Onarımı",
      opt_srv_3: "Oto Elektrik & Arıza Tespiti",
      opt_srv_4: "Direksiyon, Süspansiyon & Ön Takım",
      opt_srv_5: "Motor & Mekanik Onarımlar",
      opt_srv_6: "Spor Otomobiller & Klasik Araçlar",
      form_vehicle: "Araç (Marka, Model, Yıl)",
      form_vehicle_ph: "örn. Alfa Romeo Giulia, 2019",
      form_time: "Tercih Edilen Zaman",
      opt_time_1: "Öğleden önce (08:00–12:00)",
      opt_time_2: "Öğleden sonra (12:00–17:00)",
      opt_time_3: "Esnek (Pzt–Cum 08:00–17:00)",
      form_name: "Adınız Soyadınız",
      form_name_ph: "Ad ve Soyad",
      form_phone: "Telefon Numaranız",
      form_phone_ph: "örn. 0171 1234567",
      form_notes: "Kısa Açıklama (isteğe bağlı)",
      form_notes_ph: "Ses, uyarı ışığı, bakım talebi veya uygun gün...",
      form_submit: "Talep Özeti Oluştur",
      form_error_missing:
        "Lütfen en azından araç bilgisi, adınız ve telefon numaranızı girin.",
      summary_title: "Randevu Talep Özetiniz",
      summary_hint:
        "Ararken bu bilgileri hazır bulundurabilir veya tek tıkla kopyalayabilirsiniz:",
      summary_copy: "Özeti kopyala",
      summary_copied: "Kopyalandı",
      summary_whatsapp: "WhatsApp ile gönder",
      summary_call: "Hemen ara: 05102 / 932 87 45",
      contact_title: "Ulaşım & Çalışma Saatleri",
      contact_phone_label: "Telefon:",
      hours_heading: "Çalışma Saatleri",
      day_mon: "Pazartesi",
      day_tue: "Salı",
      day_wed: "Çarşamba",
      day_thu: "Perşembe",
      day_fri: "Cuma",
      day_sat: "Cumartesi",
      day_sun: "Pazar",
      day_closed: "Kapalı",
      access_heading: "Olanaklar & Erişilebilirlik",
      access_1: "Tekerlekli sandalyeye uygun giriş",
      access_2: "Tekerlekli sandalyeye uygun park yeri",
      access_3: "Tekerlekli sandalyeye uygun oturma düzeni",
      access_4: "Dil desteği (Almanca / Türkçe)",
      access_5: "Üniseks tuvalet mevcut",
      map_google_btn: "Google Haritalar'da Yol Tarifi Al",
      map_osm_btn: "Büyük haritada göster",
      footer_privacy: "Gizlilik",
      privacy_title: "Gizlilik Bildirimi",
      privacy_p1:
        "1. Sorumlu İşletme: KFZ-Reparaturen Schwertfeger, Inh. Hatay Ekinci, Greifswalder Straße 3, 30880 Laatzen, Telefon: 05102 / 932 87 45.",
      privacy_p2:
        "2. Takip Çerezi Yok & Yerel Form İşleme: Bu web sitesi reklam veya analiz çerezi kullanmaz. Randevu özeti formuna girdiğiniz bilgiler yalnızca tarayıcınızda yerel olarak hazırlanır ve herhangi bir sunucuya otomatik olarak gönderilmez.",
      privacy_p3:
        "3. Gömülü Harita (OpenStreetMap): Ulaşım bölümündeki harita yüklendiğinde OpenStreetMap Foundation sunucularına teknik olarak bağlantı kurulur.",
      privacy_p4:
        "4. Haklarınız: Telefonla veya atölyede paylaştığınız kişisel verileriniz hakkında bilgi alma, düzeltme ve silme hakkına sahipsiniz."
    }
  };

  let currentLang = "de";

  const langButtons = document.querySelectorAll(".lang-btn");
  const statusPill = document.getElementById("live-status-pill");
  const statusText = document.getElementById("live-status-text");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const serviceSelect = document.getElementById("service-select");
  const form = document.getElementById("appointment-form");
  const formError = document.getElementById("form-error");
  const summaryCard = document.getElementById("summary-card");
  const summaryOutput = document.getElementById("summary-output");
  const copySummaryBtn = document.getElementById("copy-summary-btn");
  const whatsappSummaryBtn = document.getElementById("whatsapp-summary-btn");

  function getBerlinDateParts() {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    const parts = formatter.formatToParts(now);
    const map = {};
    for (const part of parts) {
      map[part.type] = part.value;
    }
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const dayIndex = dayMap[map.weekday] ?? now.getDay();
    const hour = Number(map.hour);
    const minute = Number(map.minute);
    return { dayIndex, minutesSinceMidnight: hour * 60 + minute };
  }

  function updateWorkshopStatus() {
    const { dayIndex, minutesSinceMidnight } = getBerlinDateParts();
    const isWeekday = dayIndex >= 1 && dayIndex <= 5;
    const isOpen = isWeekday && minutesSinceMidnight >= 8 * 60 && minutesSinceMidnight < 17 * 60;
    const dict = translations[currentLang];

    if (statusPill && statusText) {
      statusPill.classList.toggle("is-open", isOpen);
      statusText.textContent = isOpen ? dict.status_open : dict.status_closed;
    }

    document.querySelectorAll(".hours-table tr[data-day]").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === dayIndex);
    });
  }

  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = translations[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (dict[key]) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.wa_default_msg)}`;
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.setAttribute("href", waHref);
    });

    updateWorkshopStatus();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  document.querySelectorAll(".select-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetValue = btn.getAttribute("data-service-value");
      if (serviceSelect && targetValue) {
        serviceSelect.value = targetValue;
      }
      const bookingSection = document.getElementById("termin");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const vehicleInput = document.getElementById("vehicle-input");
      if (vehicleInput) {
        setTimeout(() => vehicleInput.focus({ preventScroll: true }), 250);
      }
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const dict = translations[currentLang];

      const selectedOptionText =
        serviceSelect.options[serviceSelect.selectedIndex]?.textContent.trim() || serviceSelect.value;
      const timeSelect = document.getElementById("time-select");
      const timeText =
        timeSelect.options[timeSelect.selectedIndex]?.textContent.trim() || timeSelect.value;
      const vehicle = document.getElementById("vehicle-input").value.trim();
      const customerName = document.getElementById("name-input").value.trim();
      const phone = document.getElementById("phone-input").value.trim();
      const notes = document.getElementById("notes-input").value.trim();

      if (!vehicle || !customerName || !phone) {
        formError.textContent = dict.form_error_missing;
        formError.hidden = false;
        summaryCard.hidden = true;
        return;
      }

      formError.hidden = true;

      const lines =
        currentLang === "tr"
          ? [
              "KFZ-Reparaturen Schwertfeger · Randevu Özeti",
              `Hizmet: ${selectedOptionText}`,
              `Araç: ${vehicle}`,
              `Zaman Tercihi: ${timeText}`,
              `Ad Soyad: ${customerName}`,
              `Telefon: ${phone}`,
              notes ? `Not: ${notes}` : null
            ]
          : [
              "KFZ-Reparaturen Schwertfeger · Terminanfrage",
              `Leistung: ${selectedOptionText}`,
              `Fahrzeug: ${vehicle}`,
              `Wunschzeit: ${timeText}`,
              `Name: ${customerName}`,
              `Telefon: ${phone}`,
              notes ? `Hinweis: ${notes}` : null
            ];

      const summaryText = lines.filter(Boolean).join("\n");
      summaryOutput.textContent = summaryText;
      if (whatsappSummaryBtn) {
        whatsappSummaryBtn.setAttribute(
          "href",
          `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`
        );
      }
      summaryCard.hidden = false;
      copySummaryBtn.textContent = dict.summary_copy;
    });
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener("click", async () => {
      const text = summaryOutput.textContent;
      if (!text) return;
      const dict = translations[currentLang];
      try {
        await navigator.clipboard.writeText(text);
        copySummaryBtn.textContent = dict.summary_copied;
        setTimeout(() => {
          copySummaryBtn.textContent = dict.summary_copy;
        }, 2000);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(summaryOutput);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
  }

  document.querySelectorAll("[data-open-dialog]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const dialog = document.getElementById(trigger.getAttribute("data-open-dialog"));
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((closeBtn) => {
    closeBtn.addEventListener("click", () => {
      const dialog = closeBtn.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  document.querySelectorAll("dialog.legal-dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });
  });

  updateWorkshopStatus();
  setInterval(updateWorkshopStatus, 60000);
})();
