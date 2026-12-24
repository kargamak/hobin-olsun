// physical_movement başlangıç rehberleri, 7 günlük programlar ve kaynaklar (116 hobi)
export const PHYSICAL_MOVEMENT_GUIDES = {
  "bouldering-climbing": {
    "shortDescription": "Salonda kısa bir tırmanış rotasını ayaklarını nereye koyacağını düşünerek çözersin. Aynı başlangıcı iki kez denemek bile dengendeki farkı hissettirebilir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.5,
      "physical_movement": 1,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 1400,
      "starter_kit": [
        {
          "item": "Tanışma girişi ve kiralık tırmanış ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 1400,
          "note": "Tahmini TL bütçesi. Aylık alt sınır bir ziyaret içindir. Aynı girişi iki kez sayma, salonun ücretini öğren."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Görevliyle ilk alçak geçişini yap",
      "duration_minutes": 15,
      "materials_needed": "Salon girişi, kiralık tırmanış ayakkabısı ve rahat kıyafet.",
      "home_alternative": "Yere üç kâğıt koy. Tırmanmadan, ağırlığını bir ayaktan diğerine aktararak sırayla kâğıtlara bas.",
      "steps": [
        "Görevliden düşüş alanını ve güvenli inişi göstermesini iste.",
        "Salonun başlangıç ısınmasına katıl.",
        "Görevlinin seçtiği alçak geçişte iki yana adım dene.",
        "Gösterilen kolay tutamakları kullanarak kontrollü biçimde yere in."
      ],
      "success_criterion": "Görevlinin gözetiminde iki ayak yerleşimi denedin ve gösterilen yoldan indin.",
      "expected_outcome": "Bir sonraki denemede ayaklarını nereye koyacağını bildiğin kısa bir geçiş.",
      "safety_note": "Salonun güvenlik tanıtımını tamamla. Altında biri varken başlama ve başkasının düşüş alanına girme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Salonla tanış",
        "goal": "Başlangıcı ve inişi öğren",
        "duration_minutes": 60,
        "activity": "Tanıtım, ısınma ve molalar dâhil ilk ziyaretini yap. Görevliyle bir kolay rotanın başlangıcını dene."
      },
      {
        "day": 2,
        "title": "Hafif yürüyüş",
        "goal": "İlk seansı sindir",
        "duration_minutes": 25,
        "activity": "Rahat tempoda yürü. Dönünce salonda hatırladığın iki güvenlik kuralını yaz."
      },
      {
        "day": 3,
        "title": "Yerde ayak izi",
        "goal": "Basışını hassaslaştır",
        "duration_minutes": 20,
        "activity": "Yere aralıklı hedefler koy. Her hedefe önce bak, sonra tek ve sessiz bir adımla bas."
      },
      {
        "day": 4,
        "title": "Rotayı hatırla",
        "goal": "Hareket sırasını kur",
        "duration_minutes": 20,
        "activity": "İlk rotanın hatırladığın bölümünü kâğıda çiz. Başlangıç ayaklarını ve iniş yolunu işaretle."
      },
      {
        "day": 5,
        "title": "Denge aktarımı",
        "goal": "Destek ayağını hisset",
        "duration_minutes": 20,
        "activity": "Düz zeminde yan adımlar at. Her adımda boşta kalan ayağını kaldırmadan önce ağırlığının nereye geçtiğini fark et."
      },
      {
        "day": 6,
        "title": "İkinci salon günü",
        "goal": "Aynı başlangıcı daha bilinçli dene",
        "duration_minutes": 60,
        "activity": "İkinci giriş için ayrıca bütçe ayırdıysan rotayı molalarla tekrar et. Evde kalırsan 30 dakika yürüyüp yerdeki ayak hedeflerini tekrarla."
      },
      {
        "day": 7,
        "title": "Kolay hareket",
        "goal": "Haftayı rahat kapat",
        "duration_minutes": 20,
        "activity": "Kısa bir yürüyüşün ardından bir sonraki ziyarette görevliye soracağın tek bir hareket sorusu yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bouldering salonunda ilk gün güvenlik",
        "url": "https://www.youtube.com/results?search_query=bouldering+salonunda+ilk+g%C3%BCn+g%C3%BCvenlik",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: indoor bouldering gym induction beginners",
        "url": "https://www.youtube.com/results?search_query=indoor+bouldering+gym+induction+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia | Bouldering",
        "url": "https://en.wikipedia.org/wiki/Bouldering",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İnişi düşünmeden yükselmek",
      "Yalnızca el tutamaklarına bakmak",
      "Yorulunca dinlenmeden yeniden başlamak"
    ],
    "quit_reasons": [
      {
        "reason": "Yüksekte geriliyorum.",
        "solution": "Görevliden yere yakın bir yan geçiş seçmesini iste."
      },
      {
        "reason": "Bir rotayı bitiremedim.",
        "solution": "Rotanın ilk iki hareketini ayrı bir hedef olarak çalış."
      },
      {
        "reason": "Salon masrafı yüksek.",
        "solution": "Ziyaretleri bütçene göre seyrekleştir. Arada yerde ayak yerleşimini çalışabilirsin."
      }
    ]
  },
  "yoga-vinyasa": {
    "shortDescription": "Vinyasa’da bir hareketten diğerine nefesinin ritmiyle geçersin. Başlamak için ayakta kollarını kaldırıp indirirken kendi rahat temponu bulman yeter.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.3,
      "physical_movement": 0.85,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kaymaz yoga matı",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Tahmini TL. Ayakta yapılan ilk akışı düz, kaymayan zeminde deneyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ayakta üç nefeslik akış yap",
      "duration_minutes": 5,
      "materials_needed": "Kollarını açabileceğin boş bir alan.",
      "home_alternative": "Sağlam bir sandalyede oturup aynı kol hareketini deneyebilirsin.",
      "steps": [
        "Ayaklarını kalça genişliğinde aç.",
        "Nefes alırken kollarını rahat bir yüksekliğe kaldır.",
        "Nefes verirken kollarını yanlarına indir.",
        "Aynı hareketi iki doğal nefes boyunca tekrarla."
      ],
      "success_criterion": "Üç tur boyunca nefesini tutmadan hareket ettin.",
      "expected_outcome": "Ayakta veya oturarak tekrarlayabileceğin kısa bir nefes-hareket dizisi.",
      "safety_note": "Ağrı ya da baş dönmesi hissedersen dur. Hareketi tamamlamak için nefesini uzatmaya zorlama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kol ve nefes",
        "goal": "Kendi temponu bul",
        "duration_minutes": 15,
        "activity": "Üç nefeslik akışı aralarda dinlenerek dene. Omuzlarının rahat kaldığı yüksekliği seç."
      },
      {
        "day": 2,
        "title": "Otururken akış",
        "goal": "Nefesle küçük hareketleri eşleştir",
        "duration_minutes": 20,
        "activity": "Sandalyede nefes alırken göğsünü hafifçe aç, verirken sırtını hafifçe yuvarla. Kısa turlar arasında dinlen."
      },
      {
        "day": 3,
        "title": "Dizleri yumuşat",
        "goal": "Ayakta ikinci hareketi ekle",
        "duration_minutes": 20,
        "activity": "Kolların inerken dizlerini hafifçe bük. Bir sonraki nefeste yeniden rahatça doğrul."
      },
      {
        "day": 4,
        "title": "Hafif gün",
        "goal": "Gereksiz gerginliği fark et",
        "duration_minutes": 15,
        "activity": "Otururken ellerini uyluklarına bırak. Birkaç omuz çevirme ile ilk günkü kol akışı arasında geçiş yap."
      },
      {
        "day": 5,
        "title": "İki hareketi bağla",
        "goal": "Kesintisiz bir kısa dizi kur",
        "duration_minutes": 25,
        "activity": "Ayakta kol kaldırma ve hafif diz bükmeyi üçer nefeslik turlarda birleştir. Turlar arasında serbestçe soluklan."
      },
      {
        "day": 6,
        "title": "Ritmi küçült",
        "goal": "Rahat hareket aralığını seç",
        "duration_minutes": 25,
        "activity": "Aynı diziyi önce küçük, sonra biraz daha geniş hareketlerle yap. Nefesinin rahat aktığı aralıkta birkaç tur kal."
      },
      {
        "day": 7,
        "title": "Kendi kısa akışın",
        "goal": "Hatırladığın hareketleri sırala",
        "duration_minutes": 25,
        "activity": "Sevdiğin iki ayakta hareketi sıraya koy. Oturarak başla, dizini birkaç tur uygula ve oturarak bitir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: başlangıç vinyasa yoga ayakta akış",
        "url": "https://www.youtube.com/results?search_query=ba%C5%9Flang%C4%B1%C3%A7+vinyasa+yoga+ayakta+ak%C4%B1%C5%9F",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner standing vinyasa gentle flow",
        "url": "https://www.youtube.com/results?search_query=beginner+standing+vinyasa+gentle+flow",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia | Vinyasa",
        "url": "https://en.wikipedia.org/wiki/Vinyasa",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hareket bitsin diye nefesi tutmak",
      "Kolları kaldırırken omuzları kulaklara çekmek",
      "Kaygan bir kilim üzerinde çalışmak"
    ],
    "quit_reasons": [
      {
        "reason": "Yeterince esnek hissetmiyorum.",
        "solution": "Kollarını yalnızca rahat kaldırabildiğin yere kadar götür."
      },
      {
        "reason": "Geçişlerde sırayı unutuyorum.",
        "solution": "Bugün iki sözcük kullan: kaldır, indir."
      },
      {
        "reason": "Yere oturmak rahat gelmiyor.",
        "solution": "Akışı sağlam bir sandalyede ayakların yere basarken uygula."
      }
    ]
  },
  "calisthenics-bodyweight": {
    "shortDescription": "Bir duvar, ilk şınavını kendi seviyene uyarlamana yeter. İlerlemeyi tekrar sayısının yanında aynı hareketi ne kadar kontrollü yaptığından da anlayabilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.55,
      "creativity": 0.2,
      "physical_movement": 1,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.35,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Sağlam duvar ve düz zemin",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evde veya parkta ücretsiz başlayabilirsin."
        },
        {
          "item": "Egzersiz matı",
          "is_mandatory": false,
          "approx_cost": 380,
          "note": "Tahmini TL. İleride yerde çalışmak istersen kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç kontrollü duvar şınavı dene",
      "duration_minutes": 8,
      "materials_needed": "Sabit bir duvar ve kaymayan zemin.",
      "home_alternative": "Kapı ve camlardan uzak, boş bir iç duvar aynı işi görür.",
      "steps": [
        "Yerinde birkaç dakika rahat tempoda yürü.",
        "Avuçlarını omuz hizasında duvara yerleştir.",
        "Gövdeni düz tutarak dirseklerini büküp duvara yaklaş.",
        "Duvarı iterek başlangıca dön; rahatsan toplam üç tekrar yap."
      ],
      "success_criterion": "En az bir kez belini çökertmeden yaklaşıp kontrollü dönebiliyorsun.",
      "expected_outcome": "İlk antrenmanına uygun bir ayak mesafesi ve rahat tekrar sayısı.",
      "safety_note": "Ayakların kayarsa dur. Omuz, dirsek veya bileğinde ağrı hissedersen hareketi bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duvar mesafesi",
        "goal": "Uygun zorluğu bul",
        "duration_minutes": 25,
        "activity": "Yürüyerek ısın. Üç rahat duvar şınavı dene, dinlen ve ayak mesafeni not et. Kalan sürede hafifçe yürü."
      },
      {
        "day": 2,
        "title": "Park turu",
        "goal": "Çalışabileceğin yerleri tanı",
        "duration_minutes": 30,
        "activity": "Rahat bir yürüyüşte sabit bir duvar ve düz bir çalışma alanı bul."
      },
      {
        "day": 3,
        "title": "Oturup kalk",
        "goal": "Bacak hareketini kontrol et",
        "duration_minutes": 30,
        "activity": "Isınma yürüyüşünden sonra sabit bir banktan üç kez yavaşça kalkıp otur. Rahatsa dinlenip ikinci turu yap."
      },
      {
        "day": 4,
        "title": "Toparlanma turu",
        "goal": "Hafif hareket et",
        "duration_minutes": 25,
        "activity": "Konuşabileceğin tempoda yürü. Kollarını doğal sallayabileceğin düz bir yol seç."
      },
      {
        "day": 5,
        "title": "İki hareket",
        "goal": "Kısa bir rutin kur",
        "duration_minutes": 35,
        "activity": "Isındıktan sonra üç duvar şınavı ve üç otur-kalk yap. Dinlen, rahatsan tekrarla ve yürüyüşle bitir."
      },
      {
        "day": 6,
        "title": "Serbest yürüyüş",
        "goal": "Dinlenmeye alan aç",
        "duration_minutes": 30,
        "activity": "Kısa molalarla hafifçe yürü. Bugün kuvvet hareketlerine ara ver."
      },
      {
        "day": 7,
        "title": "İlk tekrara dön",
        "goal": "Kontrolünü karşılaştır",
        "duration_minutes": 30,
        "activity": "İlk günkü ayak mesafesinde üç şınav dene. En rahat tekrarını tarif et, ardından kısa bir yürüyüş yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: duvar şınavı başlangıç tekniği",
        "url": "https://www.youtube.com/results?search_query=duvar+%C5%9F%C4%B1nav%C4%B1+ba%C5%9Flang%C4%B1%C3%A7+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner calisthenics wall push up sit to stand",
        "url": "https://www.youtube.com/results?search_query=beginner+calisthenics+wall+push+up+sit+to+stand",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia | Calisthenics",
        "url": "https://en.wikipedia.org/wiki/Calisthenics",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Belini öne bırakmak",
      "Oynayan masa veya sandalyeye yaslanmak",
      "İlk seansta her turu tükenene kadar sürdürmek"
    ],
    "quit_reasons": [
      {
        "reason": "Yerde bir şınav bile çekemiyorum.",
        "solution": "Duvarda başla. Kolaylaştırmak için ayaklarını duvara biraz yaklaştır."
      },
      {
        "reason": "Yakınımda barfiks demiri yok.",
        "solution": "İlk rutinini duvar şınavı ve sabit banktan kalkışla kur."
      },
      {
        "reason": "Geliştiğimi göremiyorum.",
        "solution": "Aynı mesafede üç tekrar dene. Dönüşü daha yavaş kontrol edip edemediğini kaydet."
      }
    ]
  },
  "jump-rope-freestyle": {
    "shortDescription": "İpi bileklerinden çevirip yere hafifçe indiğinde kendi ritmini duyarsın. İlk küçük numaran, iki sıçrama arasına bilinçli bir durak koymak olabilir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.65,
      "physical_movement": 1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ayarlanabilir atlama ipi",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Tahmini TL. Ödünç ip bulursan ilk denemen ücretsiz olur."
        },
        {
          "item": "Evdeki spor ayakkabın",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Ayağına oturan ve tabanı kaymayan çiftini kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek tur çevir, atla ve dur",
      "duration_minutes": 8,
      "materials_needed": "Atlama ipi, spor ayakkabı ve çevresi açık düz bir zemin.",
      "home_alternative": "İpsiz olarak bileklerinle küçük daireler çizip bir kez hafifçe sıçra. Tavan alçaksa ip çevirme.",
      "steps": [
        "Birkaç dakika yürüyerek ısın.",
        "İpi topuklarının arkasına yerleştir.",
        "Bileklerinden çevirerek ipi öne getir.",
        "İp ayaklarına yaklaşınca küçük bir sıçramayla üzerinden geçip dur."
      ],
      "success_criterion": "Bir turu tamamlayıp dengeli şekilde durabiliyorsun.",
      "expected_outcome": "Peş peşe atlayışlara bağlayabileceğin tek bir temiz geçiş.",
      "safety_note": "İpin başının üstünde ve çevrende rahatça döndüğünü kontrol et. Dizinde ya da ayak bileğinde ağrı olursa sıçramayı bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tek geçiş",
        "goal": "İpin gelişini gör",
        "duration_minutes": 15,
        "activity": "Isın, aralarda yürüyerek beş tek geçiş dene. Her seferinde tamamen durup yeniden başla."
      },
      {
        "day": 2,
        "title": "Yanda çevir",
        "goal": "Bilek hareketini tanı",
        "duration_minutes": 20,
        "activity": "İki sapı tek elinde tutup ipi yanında döndür. Kısa turlarda el değiştir, kalan sürede rahatça yürü."
      },
      {
        "day": 3,
        "title": "İki geçiş",
        "goal": "İkinci sıçramayı zamanla",
        "duration_minutes": 25,
        "activity": "Isındıktan sonra iki geçişi bağlamayı dene. En fazla beş kısa deneme yap, aralarda yürüyüp soluklan."
      },
      {
        "day": 4,
        "title": "Sessiz ritim",
        "goal": "Sıçramadan tempo çalış",
        "duration_minutes": 20,
        "activity": "Yürürken dört adım say. Her dördüncü adımda bileklerinle hayalî bir ip çevir."
      },
      {
        "day": 5,
        "title": "Kısa seri",
        "goal": "Rahat hızını seç",
        "duration_minutes": 25,
        "activity": "Isınmanın ardından on saniyeye kadar süren dört kısa seri dene. Her seriden sonra nefesin rahatlayana kadar yürü."
      },
      {
        "day": 6,
        "title": "Ritim taslağı",
        "goal": "Kendi dizini kur",
        "duration_minutes": 20,
        "activity": "İpsiz olarak iki küçük adım ve bir duraktan oluşan bir dizi dene. Kalan zamanı yürüyüşe ayır."
      },
      {
        "day": 7,
        "title": "İlk kombinasyon",
        "goal": "Basit bir geçişi tekrarla",
        "duration_minutes": 25,
        "activity": "İki tek atlayışın arasına bir durak koy. Isınma ve yürüyüş molalarıyla diziyi üç kez dene."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ip atlama başlangıç bilek hareketi",
        "url": "https://www.youtube.com/results?search_query=ip+atlama+ba%C5%9Flang%C4%B1%C3%A7+bilek+hareketi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner freestyle jump rope basic bounce",
        "url": "https://www.youtube.com/results?search_query=beginner+freestyle+jump+rope+basic+bounce",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia | Skipping rope",
        "url": "https://en.wikipedia.org/wiki/Skipping_rope",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İpi omuzlardan geniş dairelerle savurmak",
      "Her turda gereğinden yükseğe zıplamak",
      "Takılınca ritmi hızlandırmak"
    ],
    "quit_reasons": [
      {
        "reason": "İp sürekli ayağıma takılıyor.",
        "solution": "Tek geçişe dön. İp önüne inerken ellerinin kalçandan fazla uzaklaşıp uzaklaşmadığına bak."
      },
      {
        "reason": "Hemen nefes nefese kalıyorum.",
        "solution": "Her geçişten sonra durup yürü. Yenisine rahatça konuşabildiğinde başla."
      },
      {
        "reason": "Düz atlayış sıkıcı geliyor.",
        "solution": "Bir geçiş, bir durak ve bir yan çevirme ile kendi kısa sıranı kur."
      }
    ]
  },
  "table-tennis": {
    "shortDescription": "Küçük bir topun peşinde saliselerle yarışırken hem reflekslerini keskinleştiriyor hem de partnerinle kahkahası bol bir ritim yakalıyorsun. Ekipmanı hafif, masası çoğu spor salonunda hazır olduğu için başlaması çok pratik.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.35,
      "physical_movement": 0.85,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi masa tenisi raketi (2 yıldız)",
          "is_mandatory": true,
          "approx_cost": 390,
          "note": "Kontrolü yüksek, süngeri orta yumuşaklıkta bir raket ilk vuruşlarda hata payını azaltır"
        },
        {
          "item": "3'lü antrenman topu (40+ mm ABS)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "3 yıldızlı maç topu yerine kırılmaya dayanıklı antrenman topu seç"
        },
        {
          "item": "Kaymaz tabanlı spor salonu ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1400,
          "note": "İlk aşamada elindeki düz tabanlı temiz spor ayakkabı da işini görür"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Raket üzerinde 30 kesintisiz top sektirme",
      "duration_minutes": 10,
      "materials_needed": "Tek bir raket ve bir masa tenisi topu",
      "home_alternative": "Masa yoksa odanın ortasında, hatta raket yerine kalın kapaklı küçük bir defterle bile top kontrolü çalışabilirsin",
      "steps": [
        "Raketini tokalaşır gibi (shakehand tutuşu) kavra; işaret parmağını arka lastiğin alt kenarına düz yerleştir.",
        "Topu raketin ortasındaki tatlı noktaya (sweet spot) bırak ve dizlerini hafif kırarak bel hizasında sektirmeye başla.",
        "İlk 10 sektirmede sadece raketin ön yüzünü (forehand tarafını) kullan, bileğini kilitlemeden yumuşak yaylan.",
        "Denge oturunca bir ön yüz bir arka yüz (backhand) çevirerek sayıyı 30'a çıkarmayı dene."
      ],
      "success_criterion": "Top yere düşmeden art arda 30 kez raketten sekebiliyor",
      "expected_outcome": "Topun raket lastiğinden nasıl tepki verdiğini ve bilek açısının yönü nasıl değiştirdiğini hissedersin",
      "safety_note": "Evde oynarken etraftaki cam eşyaları ve sehpa köşelerini kontrol et, kaygan çorapla ani hamle yapma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Top hissi ve tutuş",
        "goal": "Raketi kasmadan tutmayı ve topun sekme ağırlığını tanımayı öğrenmek",
        "duration_minutes": 20,
        "activity": "Evde ön yüz, arka yüz ve ikisi arasında dönüşümlü top sektirme setleri yap."
      },
      {
        "day": 2,
        "title": "Duvarda forehand ritmi",
        "goal": "Kolunu omuzdan değil dirsekten döndürerek sabit bir vuruş yayı kurmak",
        "duration_minutes": 30,
        "activity": "Masa yoksa bir duvarın karşısında, masa varsa masanın yarısını duvara dayayıp 50 kesintisiz forehand vuruşu dene."
      },
      {
        "day": 3,
        "title": "Temel servis atışı",
        "goal": "Kuralına uygun şekilde topu avuçtan 16 cm yukarı atıp masaya düşürmek",
        "duration_minutes": 25,
        "activity": "İki elinle nizami servis pratiği yap; kısa ve uzun servislerin sekme noktalarını kıyasla."
      },
      {
        "day": 4,
        "title": "Ayak oyunu dinlenme ve izleme",
        "goal": "Bilek ve omuz kaslarını dinlendirirken profesyonel duruş açılarını gözlemlemek",
        "duration_minutes": 15,
        "activity": "Kısa maç videoları izleyip oyuncuların yan adımlama (side-step) hareketlerine odaklan."
      },
      {
        "day": 5,
        "title": "Backhand blok ve itme",
        "goal": "Gövde önünden gelen hızlı topları karşılayabilmek",
        "duration_minutes": 35,
        "activity": "Bir partnerle sadece masanın sol yarısında kalarak kesintisiz backhand rallisi kur."
      },
      {
        "day": 6,
        "title": "İlk dostluk setleri",
        "goal": "Öğrendiğin servis ve temel vuruşları 11 sayılık setlerde birleştirmek",
        "duration_minutes": 40,
        "activity": "Belediye spor tesisi veya masa olan bir mekanda arkadaşınla 3 setlik maç yap."
      },
      {
        "day": 7,
        "title": "Hafta sonu ralli hedefi",
        "goal": "Skoru unutarak kesintisiz oyun süresini uzatmak",
        "duration_minutes": 20,
        "activity": "Partnerinle birbirinizi zorlamadan masada art arda 25 vuruşluk tek bir ralli çıkarmaya çalış."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: masa tenisi başlangıç temel teknikler forehand",
        "url": "https://www.youtube.com/results?search_query=masa+tenisi+ba%C5%9Flang%C4%B1%C3%A7+temel+teknikler+forehand",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: table tennis beginner basics grip forehand",
        "url": "https://www.youtube.com/results?search_query=table+tennis+beginner+basics+grip+forehand",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Masa tenisi kuralları ve tarihçesi",
        "url": "https://tr.wikipedia.org/wiki/Masa_tenisi",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Raketi çok sıkı tutup sadece bilekle topa vurmaya çalışmak (dirseği sabit eksen yapmalısın)",
      "Topun düşmesini beklemeden fazla erken veya gövdenin çok gerisinde karşılamak",
      "Her sayıda smaç vurmaya çalışıp masaya uzun ve kontrollü ralli alışkanlığı kazanamamak"
    ],
    "quit_reasons": [
      {
        "reason": "Oynayacak partner veya yakınında masa bulamamak",
        "solution": "Belediyelerin ücretsiz spor merkezlerindeki açık masa saatlerini veya semt parklarındaki beton masaları kullan."
      },
      {
        "reason": "Falsolu (spinli) servisleri karşılayamayıp sürekli sayı kaybetmek",
        "solution": "Rakibin raketinin topa hangi yöne sürttüğüne bak ve raket açını ilk hafta nötr (dikey) tut."
      },
      {
        "reason": "Ucuz market raketinin lastiği kaydığı için topun kontrolsüz gitmesi",
        "solution": "Süpermarket seti yerine lastiği hafif tutuş sağlayan 2 yıldızlı bir giriş raketine geç."
      }
    ]
  },
  "trail-hiking": {
    "shortDescription": "Şehrin gürültüsünü ayaklarının altında çıtırdayan yapraklara bırakıp kendi temponda yeni patikalar keşfediyorsun. Ne pahalı bir üyeliğe ne de özel bir salona ihtiyacın var; sadece doğru ayakkabı ve meraklı bir rota yeterli.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.4,
      "creativity": 0.15,
      "physical_movement": 0.9,
      "discovery_curation": 0.8,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Dişli tabanlı yürüyüş/trail ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Islak toprakta ve taşta kaymayı önleyen derin dişli taban bilek sağlığını korur"
        },
        {
          "item": "15-20 litre sırt çantası ve matara",
          "is_mandatory": false,
          "approx_cost": 600,
          "note": "İlk yürüyüşlerde evdeki günlük sırt çantası ve 1 litrelik şişe işini rahatça görür"
        },
        {
          "item": "Katlanabilir baton (tek veya çift)",
          "is_mandatory": false,
          "approx_cost": 500,
          "note": "Dik inişlerde dizlere binen yükü azaltmak için ileride düşünebilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yakın çevrede 30 dakikalık toprak patika keşfi",
      "duration_minutes": 30,
      "materials_needed": "Kalın tabanlı spor ayakkabı, 500 ml su ve tam şarjlı telefon",
      "home_alternative": "Uzak bir dağ rotasına gitmeden en yakın koruluk, kent ormanı veya parkın toprak kenar yolunda hemen deneyebilirsin",
      "steps": [
        "Gideceğin parkurda hava durumunu ve gün batımı saatini kontrol et, bir yakınına rotanı haber ver.",
        "İlk 10 dakika nefesini hiç zorlamadan konuşabilecek tempoda (sohbet hızında) yürü.",
        "Yokuş çıkarken adımlarını kısalt, ayak ucuna değil tüm tabanına basarak enerjini koru.",
        "Dönüşte beş dakika durup etraftaki üç farklı ağaç veya kuş sesini zihnine not et."
      ],
      "success_criterion": "Nefes nefese kalmadan ve ayak vurması yaşamadan başlangıç noktasına dönmek",
      "expected_outcome": "Zihnin tazelendiğini, bacaklarının ise tatlı bir yorgunlukla açıldığını hissedersin",
      "safety_note": "İşaretsiz ve bilmediğin orman patikalarına tek başına girme; çevrimdışı harita uygulamasında konumunu kaydet."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Rota ve çanta hazırlığı",
        "goal": "Gereksiz ağırlık taşımadan güvenli ilk parkuru seçmek",
        "duration_minutes": 20,
        "activity": "Şehrine yakın 4-5 km'lik kolay bir parkur belirle, çantana su, yara bandı ve ince rüzgarlık koy."
      },
      {
        "day": 2,
        "title": "Şehir içi toprak zemin ısınması",
        "goal": "Asfalt dışı zeminde bilek dengesini test etmek",
        "duration_minutes": 40,
        "activity": "Yakındaki bir koruda engebeli ama düz bir toprak parkurda tempolu yürüyüş yap."
      },
      {
        "day": 3,
        "title": "Dinlenme ve esneme",
        "goal": "Baldır ve kalça kaslarını hafta sonu yürüyüşüne hazırlamak",
        "duration_minutes": 15,
        "activity": "Evde 15 dakika ayak bileği mobilitesi ve baldır esnetme hareketleri uygula."
      },
      {
        "day": 4,
        "title": "Çevrimdışı harita pratiği",
        "goal": "İnternetin çekmediği yerde yönünü şaşırmamayı öğrenmek",
        "duration_minutes": 20,
        "activity": "Telefonuna bir açık hava haritası indirip seçtiğin rotayı çevrimdışı kaydet."
      },
      {
        "day": 5,
        "title": "Eğimli yürüyüş denemesi",
        "goal": "Küçük tırmanış ve inişlerde nefes ritmini ayarlamak",
        "duration_minutes": 50,
        "activity": "Hafif yokuşlu bir parkurda 50 dakika yürü; inişlerde dizlerini hafif bükülü tut."
      },
      {
        "day": 6,
        "title": "İlk tam doğa rotası",
        "goal": "Doğa içinde yarım günlük kesintisiz yürüyüş deneyimi yaşamak",
        "duration_minutes": 140,
        "activity": "6-7 km'lik işaretli bir orman veya vadi parkurunu molalarla birlikte tamamla."
      },
      {
        "day": 7,
        "title": "Toparlanma ve rota günlüğü",
        "goal": "Ayak bakımını yapıp bir sonraki rotayı not etmek",
        "duration_minutes": 15,
        "activity": "Ayakkabılarını çamurdan arındır, yürüyüşte en sevdiğin manzara noktasını defterine kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: trekking başlangıç rehberi malzeme seçimi",
        "url": "https://www.youtube.com/results?search_query=trekking+ba%C5%9Flang%C4%B1%C3%A7+rehberi+malzeme+se%C3%A7imi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner day hiking tips gear essentials",
        "url": "https://www.youtube.com/results?search_query=beginner+day+hiking+tips+gear+essentials",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Wikiloc - Açık hava yürüyüş rotaları rehberi",
        "url": "https://www.youtube.com/results?search_query=Wikiloc%20-%20A%C3%A7%C4%B1k%20hava%20y%C3%BCr%C3%BCy%C3%BC%C5%9F%20rotalar%C4%B1%20rehberi%20rehber",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk yürüyüşe sıfır ve sert tabanlı yeni bir ayakkabıyla çıkıp ayak su toplaması yaşamak",
      "Pamuklu tişört giyip terledikten sonra rüzgarda hızla üşümek",
      "Başlangıçta heyecanla çok hızlı yürüyüp turun ikinci yarısında enerjisini tüketmek"
    ],
    "quit_reasons": [
      {
        "reason": "Her hafta sonu şehirden uzaklaşacak ulaşım veya zaman bulamamak",
        "solution": "Doğa yürüyüşünü sadece şehir dışı dağlara saklama; ayda bir uzun rota, haftada bir ise yakın parkların toprak patikalarını seç."
      },
      {
        "reason": "İlk yürüyüşten sonra diz ve ayak ağrısı çekmek",
        "solution": "İrtifa kazanımı yüksek rotalar yerine düz profilli parkurlarla başla ve sırt çantanı 3 kilonun altında tut."
      },
      {
        "reason": "Yalnız yürümekten çekinmek veya kaybolmaktan korkmak",
        "solution": "Yerel doğa yürüyüşü kulüplerinin başlangıç seviyesindeki kolay gruplarına katılarak rota bilgisi edin."
      }
    ]
  },
  "skateboarding-cruiser": {
    "shortDescription": "Geniş ve yumuşak tekerlekli bir cruiser ile mahalle sokaklarında pürüzsüzce süzülüyorsun. Akrobasiye değil dengeye ve akışa odaklandığı için her yaşta sokakları yeni bir gözle keşfetmeni sağlar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.4,
      "physical_movement": 0.9,
      "discovery_curation": 0.55,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Başlangıç cruiser kaykay (yumuşak 78A tekerlekli)",
          "is_mandatory": true,
          "approx_cost": 1150,
          "note": "Yumuşak ve büyük tekerlekler bozuk asfaltta bile takılmadan ilerlemeni sağlar"
        },
        {
          "item": "Kask ve bileklik koruyucu set",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "İlk düşüşlerde refleks olarak ellerin üzerine düşüldüğü için bileklik şart"
        },
        {
          "item": "Düz tabanlı kaykay/tenis ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 900,
          "note": "Zaten elinde düz kauçuk tabanlı bir sneaker varsa ekstra almana gerek yok"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çimde duruş ve düz asfaltta ilk itiş (push)",
      "duration_minutes": 15,
      "materials_needed": "Cruiser kaykay, kask, bileklik ve düz zemin",
      "home_alternative": "Kaykayın gelene kadar evdeki halının üzerinde hangi ayağının önde rahat ettiğini (regular/goofy testi) deneyebilirsin",
      "steps": [
        "Tahtayı önce çim veya halı gibi kaymayan bir zemine koy; iki ayağını ön ve arka vidaların üzerine omuz genişliğinde yerleştir.",
        "Hangi ayağının önde daha doğal hissettirdiğini bul (sol öndeyse regular, sağ öndeyse goofy).",
        "Düz ve boş bir asfalta geç; ön ayağını ön vidalara paralel koyup arka ayağınla yerden hafifçe it ve ayağını tahtaya çek.",
        "Ön ayağını hafif çapraz çevirip dizlerini kır, bakışını ayaklarına değil ileriye sabitle."
      ],
      "success_criterion": "Bir kez itiş yapıp en az 4-5 metre dengeni bozmadan süzülebilmek",
      "expected_outcome": "Ağırlık merkezini tahtanın ortasında nasıl tutacağını ve tekerleklerin sesiyle hızı nasıl okuduğunu kavrarsın",
      "safety_note": "İlk hafta asla yokuş aşağı ve araç trafiğine açık sokakta sürme; kask ve bileklik mutlaka takılı olsun."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Statik denge ve duruş testi",
        "goal": "Tahta üzerinde kaymadan ağırlık aktarımını hissetmek",
        "duration_minutes": 20,
        "activity": "Halı veya çim üzerinde kaykaya çıkıp inme ve diz kırıp doğrulma alıştırması yap."
      },
      {
        "day": 2,
        "title": "Tek itiş ve durma (foot braking)",
        "goal": "Hızlanmadan önce güvenli şekilde durmayı öğrenmek",
        "duration_minutes": 30,
        "activity": "Düz basketbol sahası veya boş otoparkta tek itişle kayıp arka ayağının tabanını yavaşça yere sürterek dur."
      },
      {
        "day": 3,
        "title": "Yumuşak carving (S çizme)",
        "goal": "Parmak ucu ve topuğa baskı vererek yön değiştirmek",
        "duration_minutes": 30,
        "activity": "Yavaş hızda giderken ağırlığını hafifçe öne ve arkaya verip geniş S kavisleri çiz."
      },
      {
        "day": 4,
        "title": "Dinlenme ve donanım kontrolü",
        "goal": "Ayak bileklerini dinlendirip tahtanın ayarlarını tanımak",
        "duration_minutes": 15,
        "activity": "Truck (tekerlek aksı) vidalarını kontrol et; çok sallanıyorsa kingpin somununu çeyrek tur sık."
      },
      {
        "day": 5,
        "title": "Keskin dönüş (kickturn)",
        "goal": "Ön tekerlekleri hafifçe kaldırarak dar açıda yön değiştirmek",
        "duration_minutes": 30,
        "activity": "Dururken veya çok yavaşken kuyruğa hafif basıp tahtayı 45 derece döndürmeyi dene."
      },
      {
        "day": 6,
        "title": "Sürekli itiş ve tempo",
        "goal": "İki itişi birbirine bağlayarak akıcı şekilde mesafe almak",
        "duration_minutes": 35,
        "activity": "Sahil yolu veya parkın düz bisiklet/yürüyüş kenarında 100 metrelik gidiş-dönüş turları at."
      },
      {
        "day": 7,
        "title": "İlk keyif turu",
        "goal": "Öğrendiğin itiş, dönüş ve freni akıcı bir parkurda birleştirmek",
        "duration_minutes": 25,
        "activity": "Seçtiğin güvenli bir park alanında müzik eşliğinde 25 dakika kesintisiz cruise yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kaykay başlangıç nasıl sürülür cruiser",
        "url": "https://www.youtube.com/results?search_query=kaykay+ba%C5%9Flang%C4%B1%C3%A7+nas%C4%B1l+s%C3%BCr%C3%BCl%C3%BCr+cruiser",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to ride a cruiser skateboard beginner",
        "url": "https://www.youtube.com/results?search_query=how+to+ride+a+cruiser+skateboard+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Kaykay temel bilgileri",
        "url": "https://tr.wikipedia.org/wiki/Kaykay",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ağırlığı arka ayağa verip tahtayı altından kaydırmak (ağırlığın %60'ı ön ayakta olmalı)",
      "Düz ve kilitli dizlerle ayakta durarak en ufak taşta dengeyi kaybetmek",
      "Başlangıçta ucuz plastik oyuncak tahta alıp rulmanları dönmediği için soğumak"
    ],
    "quit_reasons": [
      {
        "reason": "İlk günlerde düşme korkusuyla tahtaya rahat basamamak",
        "solution": "Korumalıklarını tak ve ilk 3 günü tamamen düz, pürüzsüz bir basketbol sahasında yürüyüş hızında geçir."
      },
      {
        "reason": "Sokaktaki küçük taşların tekerleği aniden durdurması",
        "solution": "Sert sokak tekerleği yerine mutlaka 60 mm ve 78A yumuşaklıkta cruiser tekerleği kullan."
      },
      {
        "reason": "Kalabalıkta insanların bakışlarından çekinmek",
        "solution": "Sabah erken saatlerde veya boş otoparklarda çalış; birkaç gün içinde rahat sürünce çekingenlik kaybolur."
      }
    ]
  },
  "archery-traditional": {
    "shortDescription": "Yayını gerdiğin anda nefesin yavaşlar, zihnindeki tüm dağınıklık tek bir hedef noktasında toplanır. Geleneksel okçuluk hem sırt kaslarını çalıştıran bir disiplin hem de ayakta yapılan bir meditasyon gibidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.15,
      "physical_movement": 0.8,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Deneme dersi / poligon ekipman kiralama",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Kendi yayını almadan önce doğru çekiş ağırlığını (libre) salonda belirlemen gerekir"
        },
        {
          "item": "Başlangıç geleneksel yay (20-25 libre) ve 6 ok",
          "is_mandatory": false,
          "approx_cost": 2200,
          "note": "İlk ay kulüp ekipmanı kullanıp tekniğin oturunca kendi yayını seçmek çok daha ekonomiktir"
        },
        {
          "item": "Zihgir (başparmak yüzüğü) ve kol koruyucu (kolluk)",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Kiriş çarpmasını ve başparmak zedelenmesini önleyen kişisel güvenlik ekipmanı"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Esnek bantla kuru çekiş (dry-form) duruşu",
      "duration_minutes": 10,
      "materials_needed": "Pilates/direnç bandı veya kalın lastik (yay olmadan pratik için)",
      "home_alternative": "Evde ok ve yay kullanılmaz; ancak bir direnç bandıyla omuz ve sırt çekiş formunu birebir çalışabilirsin",
      "steps": [
        "Ayaklarını hedefe yan dönük şekilde omuz genişliğinde aç ve ağırlığını iki ayağına eşit dağıt.",
        "Ön kolunu omuz hizasında ileri uzat, omuzunu yukarı kaldırmadan aşağıda sabit tut.",
        "Diğer elinle direnç bandını çene ya da yanak hizana (çapa noktası) kadar sırt kaslarını sıkarak çek.",
        "Üç saniye nefesini tutmadan sabit kal ve bandı kontrollü bırak."
      ],
      "success_criterion": "Çekiş sırasında omuzların kulaklara doğru kalkmaması ve sırt kürek kemiklerinin birbirine yaklaşması",
      "expected_outcome": "Okçulukta gücün kollardan değil sırt kaslarından geldiğini ilk denemede fark edersin",
      "safety_note": "Ev içinde asla gerçek yay ve ok kullanma; ayrıca gerçek yayı ok takılı değilken (kuru atış) kesinlikle bırakma, yay kırılabilir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Baskın göz ve salon araştırması",
        "goal": "Hangi elle yay tutacağını belirlemek ve güvenli poligon bulmak",
        "duration_minutes": 20,
        "activity": "Başparmak testiyle baskın gözünü tespit et ve şehrindeki geleneksel okçuluk kulübünden ilk deneme randevusu al."
      },
      {
        "day": 2,
        "title": "Sırt ve omuz form çalışması",
        "goal": "Yay çekişine uygun postür kaslarını uyandırmak",
        "duration_minutes": 20,
        "activity": "Evde direnç bandıyla 3 set 10 tekrar yavaş çekiş ve 3 saniye çapa noktası tutuşu yap."
      },
      {
        "day": 3,
        "title": "İlk poligon dersi",
        "goal": "Güvenlik kurallarını öğrenip 5 metreden ilk okları atmak",
        "duration_minutes": 60,
        "activity": "Eğitmen eşliğinde düşük libreli kulüp yayıyla güvenlik çizgisi ve ilk atış pratiğini gerçekleştir."
      },
      {
        "day": 4,
        "title": "Kas dinlenmesi ve nefes kontrolü",
        "goal": "Ön kol ve sırt kaslarını toparlamak",
        "duration_minutes": 10,
        "activity": "Yay çekmeden sadece 4 saniye nefes al-tut-bırak ritmiyle odaklanma çalışması yap."
      },
      {
        "day": 5,
        "title": "Grupman pratiği",
        "goal": "12'den vurmaktan önce okları aynı bölgede toplamayı öğrenmek",
        "duration_minutes": 45,
        "activity": "Salonda nişan almak yerine aynı duruş ve aynı çapa noktasını tekrar ederek 6 oku bir arada toplamaya çalış."
      },
      {
        "day": 6,
        "title": "Dinlenme günü",
        "goal": "Parmak uçlarını ve omuz eklemlerini dinlendirmek",
        "duration_minutes": 0,
        "activity": "Aktif atış yapma; eklemlerin yeni harekete uyum sağlaması için tam dinlenme uygula."
      },
      {
        "day": 7,
        "title": "Bireysel ritim atışı",
        "goal": "Her oku acele etmeden aynı ritimle bırakmak",
        "duration_minutes": 45,
        "activity": "Poligonda 30 ok atışı yap; her atıştan sonra hedefe gitmeden önce kolunun düşüşünü (follow-through) kontrol et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: geleneksel türk okçuluğu başlangıç teknikleri",
        "url": "https://www.youtube.com/results?search_query=geleneksel+t%C3%BCrk+ok%C3%A7ulu%C4%9Fu+ba%C5%9Flang%C4%B1%C3%A7+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: traditional thumb draw archery beginner form",
        "url": "https://www.youtube.com/results?search_query=traditional+thumb+draw+archery+beginner+form",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Geleneksel Türk okçuluğu",
        "url": "https://tr.wikipedia.org/wiki/T%C3%BCrk_ok%C3%A7ulu%C4%9Fu",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gösteriş olsun diye ilk günden yüksek libreli (sert) yay seçip formu bozmak",
      "Oku bıraktığı anda kolu hemen aşağı indirip isabeti bozmak",
      "Kolluk takmadan gevşek kıyafetle atış yapıp kirişi kola çarptırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Okların hedefe isabet etmemesi ve dağınık gitmesi",
        "solution": "İlk ay hedef merkezine değil, okların yan yana toplanmasına (grupman) ve aynı noktaya çapa atmaya odaklan."
      },
      {
        "reason": "Başparmak ağrısı veya ön kolda morarma oluşması",
        "solution": "Doğru ölçüde zihgir ve uzun kol koruyucu kullan, bir seansta 40 oktan fazlasını zorlama."
      },
      {
        "reason": "Poligona ulaşımın zahmetli gelmesi",
        "solution": "Haftada bir salona gidip arada evde direnç bandıyla form çalışarak kopukluğu önle."
      }
    ]
  },
  "indoor-rowing": {
    "shortDescription": "Kürek ergometresiyle eklemlerine darbe bindirmeden vücudunun neredeyse tüm kaslarını tek bir akıcı ritimde çalıştırıyorsun. Kulaklığını takıp ekrandaki her çekişte metreyi izlemek zihnini tamamen boşaltır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.05,
      "physical_movement": 0.95,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 550,
      "starter_kit": [
        {
          "item": "Kürek makinesi bulunan spor salonu / kürek kulübü üyeliği",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Concept2 veya su dirençli kürek makinesi olan bir salonda ilk ay deneme paketi al"
        },
        {
          "item": "Düz tabanlı antrenman ayakkabısı ve havlu",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Yumuşak koşu ayakkabısı yerine ince, düz tabanlı spor ayakkabı güç aktarımını artırır"
        },
        {
          "item": "Nasır önleyici ince antrenman eldiveni",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Kolunu gevşek tutup parmak uçlarıyla kavradığında eldivene çoğu zaman gerek kalmaz"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sırasıyla bacak-gövde-kol 5 dakikalık ritim testi",
      "duration_minutes": 10,
      "materials_needed": "Spor salonundaki kürek ergometresi (damper ayarı 3-4'te)",
      "home_alternative": "Makineye erişene kadar evde sandalye veya yer minderinde bacak itişi, geriye 11 saat yönü eğilme ve kol çekişi sırasını yavaşça prova edebilirsin",
      "steps": [
        "Ayak kayışını ayakkabının en geniş kısmına (bağcık başlangıcına) geçir ve hava sürtünme ayarını (damper) 3 veya 4'e getir.",
        "Kolu başlangıçta tut; sırtın dikken önce sadece bacaklarınla kendini geriye it (kollar hala düz).",
        "Bacaklar düzleşince gövdeni hafifçe geriye (saat 11 yönüne) yatır ve hemen ardından kolları göğüs altına çek.",
        "Dönüşte sırayı tersine çevir: önce kolları uzat, sonra gövdeyi öne eğ, en son dizlerini kır."
      ],
      "success_criterion": "Çekiş zincirinin dizlere çarpmadan akıcı ve sessiz bir '1 çekiş - 2 dönüş' ritmiyle 5 dakika sürmesi",
      "expected_outcome": "Yükü beline değil bacaklarına verdiğinde ne kadar az yorulup ne kadar yüksek güç ürettiğini görürsün",
      "safety_note": "Belini yuvarlayarak kambur çekiş yapma; bel ağrısı hissedersen hemen dur ve sadece bacak itişini küçült."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sıralama mekaniğini çözme",
        "goal": "Bacak-gövde-kol sırasını refleks haline getirmek",
        "duration_minutes": 20,
        "activity": "Makinede çok düşük tempoda (18-20 SPM) sadece doğru sıralamaya odaklanarak 2x5 dakika kürek çek."
      },
      {
        "day": 2,
        "title": "İtiş gücü ve nefes uyumu",
        "goal": "Hızlı çekişte nefes verip yavaş dönüşte nefes almayı oturtmak",
        "duration_minutes": 25,
        "activity": "Dakikada 20 çekiş hızında 15 dakika kesintisiz orta tempo kürek yap."
      },
      {
        "day": 3,
        "title": "Esneme ve dinlenme",
        "goal": "Kalça fleksörlerini ve arka bacak kaslarını rahatlatmak",
        "duration_minutes": 15,
        "activity": "Evde hamstring ve sırt esnetmesi yaparak bir sonraki seansa hazırlan."
      },
      {
        "day": 4,
        "title": "500 metre aralık denemesi",
        "goal": "Ekrandaki 500m ortalama hızını sabit tutmayı öğrenmek",
        "duration_minutes": 30,
        "activity": "5 dakika ısınmanın ardından 3 adet 500 metre çek, aralarda 2 dakika dinlen."
      },
      {
        "day": 5,
        "title": "Düşük nabız dayanıklılık",
        "goal": "Ritim kaybetmeden aerobik kapasiteyi geliştirmek",
        "duration_minutes": 30,
        "activity": "Damper 4'te, sohbet temposunda 25 dakika kesintisiz kürek çek."
      },
      {
        "day": 6,
        "title": "Dinlenme günü",
        "goal": "Merkezi sinir sistemini ve sırt kaslarını onarmak",
        "duration_minutes": 0,
        "activity": "Salona gitme; bol su içip hafif yürüyüşle toparlan."
      },
      {
        "day": 7,
        "title": "İlk 2000 metre ölçümü",
        "goal": "Kendine temel bir başlangıç skoru oluşturmak",
        "duration_minutes": 35,
        "activity": "10 dakika teknik ısınma sonrası kendi rahat temponda ilk kesintisiz 2000 metreni tamamla ve süreni kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kürek makinesi doğru kullanım tekniği",
        "url": "https://www.youtube.com/results?search_query=k%C3%BCrek+makinesi+do%C4%9Fru+kullan%C4%B1m+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: concept2 rowing technique beginner mistakes",
        "url": "https://www.youtube.com/results?search_query=concept2+rowing+technique+beginner+mistakes",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Concept2 - Resmi kürek tekniği rehberi",
        "url": "https://www.concept2.com/indoor-rowers/training/technique-videos",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hava direncini (damper) en ağır olan 10'a alıp bele aşırı yük bindirmek",
      "Bacaklar düzleşmeden kollarla çekmeye başlamak",
      "Dönüşte kolları uzatmadan dizleri kırıp zinciri dizlerin üzerinden atlatmak"
    ],
    "quit_reasons": [
      {
        "reason": "İlk 5 dakikada bel ağrısı veya aşırı nefes nefese kalma",
        "solution": "Damper ayarını 3-4'e çek, dakikadaki çekiş sayısını 20'nin altında tut ve her çekişi bacaklarla başlat."
      },
      {
        "reason": "Tek noktada aynı hareketi yaparken sıkılmak",
        "solution": "Ekranda 500m aralık oyunları veya podcast/müzik playlisti ile ritim hedefleri koy."
      },
      {
        "reason": "Avuç içlerinde ağrılı su toplaması",
        "solution": "Tutamacı avuç içine gömmek yerine parmakların ilk boğumlarına çengel gibi as ve başparmağı hafifçe üstte bırak."
      }
    ]
  },
  "gravel-cycling": {
    "shortDescription": "Asfaltın bittiği yerde durmayıp stabilize köy yollarına, orman patikalarına ve toprak yollara dalmanı sağlayan çok yönlü bisiklet disiplini. Yarış stresinden uzak, keşif ve dayanıklılık odaklı tam bir özgürlük hissi verir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.2,
      "physical_movement": 0.95,
      "discovery_curation": 0.85,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi gravel/tur bisikleti (veya ikinci el kalın lastikli bisiklet)",
          "is_mandatory": true,
          "approx_cost": 3500,
          "note": "Başlangıç için bütçe dostu ikinci el bir hibrit/gravel yeterlidir"
        },
        {
          "item": "CE belgeli bisiklet kaskı ve ön-arka ışık",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Güvenlik için asla taviz verme"
        },
        {
          "item": "Yedek iç lastik, levye ve mini el pompası",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Toprak yolda lastik patlamasına karşı çantada olmalı"
        },
        {
          "item": "Matara ve kafesi",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Sırt çantanda da su taşıyabilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "15 Dakikalık Sürüş Kontrolü ve Kısa Toprak Geçişi",
      "duration_minutes": 15,
      "materials_needed": "Kalın lastikli bir bisiklet, kask, lastik pompası",
      "home_alternative": "Yeni bir gravel bisiklet almadan önce mevcut şehir/dağ bisikletinle veya belediye/arkadaş bisikletiyle yakındaki parkın çakıllı/toprak yolunda deneyebilirsin.",
      "steps": [
        "Yola çıkmadan ABC kontrolü yap: Air (lastik basıncı asfaltın biraz altında, parmakla hafif esneyecek kadar), Brakes (ön-arka fren sıkılınca kitliyor mu), Chain (zincir temiz ve yağlı mı).",
        "Kaskını kayışı iki parmak boşluk kalacak şekilde bağla ve sele yüksekliğini pedal en alttayken dizin hafif bükülü kalacak kadar ayarla.",
        "Evine yakın güvenli bir park veya stabilize yolda 10 dakika sabit tempoda sür; çakıla girerken gidonu sıkma, dirseklerini hafif kırık bırak.",
        "Dönerken düşük viteste yüksek kadans (hızlı ama hafif pedal) çevirerek bacaklarını soğut."
      ],
      "success_criterion": "Çakıllı veya bozuk zeminde gidonu sıkmadan dengeni koruyabiliyor ve fren mesafeni kestirebiliyorsun.",
      "expected_outcome": "Asfalt dışındaki ilk pürüzlü zemini güvenli şekilde geçmenin verdiği özgüven.",
      "safety_note": "Toprak yolda ön freni sert sıkmak tekeri kaydırır; yavaşlarken ağırlığını geriye ver ve iki freni dengeli kullan. Kasksız yola çıkma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sele Ayarı ve Güvenlik",
        "goal": "Doğru oturuş ve vites kullanımını oturtmak",
        "duration_minutes": 35,
        "activity": "Sele boyunu ayarla, ev civarı düz ve sakin yolda vites geçişlerini test ederek 25 dakika sür."
      },
      {
        "day": 2,
        "title": "İlk Stabilize Yol",
        "goal": "Asfalttan toprağa geçiş hissini tanımak",
        "duration_minutes": 45,
        "activity": "Park veya sakin bir köy yolunda yarısı asfalt yarısı sıkışmış toprak olan 8-10 km'lik rota sür."
      },
      {
        "day": 3,
        "title": "Dinlenme ve Mekanik Bakım",
        "goal": "İç lastik değişimi pratiği yapmak",
        "duration_minutes": 25,
        "activity": "Yolda kalmamak için evde otururken arka veya ön tekeri söküp levye ile lastik çıkarıp takma pratiği yap."
      },
      {
        "day": 4,
        "title": "Kadans ve Nefes Kontrolü",
        "goal": "Dizleri yormadan yokuş çıkmayı öğrenmek",
        "duration_minutes": 50,
        "activity": "Hafif eğimli bir rotada ağır vitese yüklenmek yerine hafif viteste seri pedal çevirerek sür."
      },
      {
        "day": 5,
        "title": "Aktif Toparlanma",
        "goal": "Bacak kaslarını esnetmek",
        "duration_minutes": 15,
        "activity": "Sürüş yok; 15 dakika bacak, kalça ve bel esnetme hareketleri yap."
      },
      {
        "day": 6,
        "title": "Keşif Turu",
        "goal": "Orta mesafede su ve enerji yönetimini görmek",
        "duration_minutes": 75,
        "activity": "Yanına su ve bir muz alıp şehirden biraz uzaklaşan 15-20 km'lik sakin bir doğa rotası tamamla."
      },
      {
        "day": 7,
        "title": "Temizlik ve Değerlendirme",
        "goal": "Ekipman ömrünü uzatmak",
        "duration_minutes": 35,
        "activity": "Bisikletin çamurunu sil, zinciri bezle temizleyip yağla ve bir sonraki hafta için yeni bir rota işaretle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: gravel bisiklet başlangıç rehberi teknikleri",
        "url": "https://www.youtube.com/results?search_query=gravel+bisiklet+ba%C5%9Flang%C4%B1%C3%A7+rehberi+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: gravel cycling tips for beginners",
        "url": "https://www.youtube.com/results?search_query=gravel+cycling+tips+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Gravel bicycle",
        "url": "https://en.wikipedia.org/wiki/Gravel_bicycle",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Lastiklere taş gibi maksimum hava basıp toprak yolda sarsıntıdan kontrolü ve konforu kaybetmek.",
      "Yüksek (ağır) viteste yavaş pedal basıp diz eklemlerine gereksiz yük bindirmek.",
      "Yedeğe iç lastik ve pompa almadan şehirden uzak toprak yollara girmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk sürüşlerden sonra sele çok ağrı yapıyor.",
        "solution": "İlk 3-4 sürüşte oturma kemiklerinin alışması normaldir; yine de sele açısını su terazisiyle düzle ve gerekirse pedli tayt giy."
      },
      {
        "reason": "Trafiğe çıkmaktan çekiniyorum.",
        "solution": "Gravel'ın güzelliği trafiği terk etmektir; sabah erken saatlerde sadece araçsız sahil yollarını, orman yollarını ve köy patikalarını seç."
      },
      {
        "reason": "Bisiklet fiyatları çok yüksek görünüyor.",
        "solution": "Özel gravel bisiklet şart değil; ikinci el eski bir dağ bisikletine daha akıcı bir lastik takarak da aynı keyfi yaşarsın."
      }
    ]
  },
  "swimming-freestyle": {
    "shortDescription": "Suyun kaldırma kuvvetiyle eklemlere sıfır darbe bindirerek tüm vücudunu çalıştırdığın, nefesinle kulacının ritim tuttuğu meditatif bir dayanıklılık sporu. Doğru nefes zamanlamasını yakaladığında suyun içinde süzülmek yorucu değil akıcı hissettirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.1,
      "physical_movement": 0.95,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "Buğu önleyici yüzücü gözlüğü",
          "is_mandatory": true,
          "approx_cost": 300,
          "note": "Su altı görüşü olmadan nefes ve yön kontrolü zorlaşır"
        },
        {
          "item": "Silikon bone ve mayo/şort",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Havuzlarda bone zorunludur"
        },
        {
          "item": "Yüzme tahtası (kickboard)",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Çoğu havuzda ücretsiz ödünç verilir"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Suya Nefes Verme ve Kayma (Streamline) Alıştırması",
      "duration_minutes": 15,
      "materials_needed": "Mayo, bone, yüzücü gözlüğü ve boyunu geçmeyen sığ bir havuz kulvarı",
      "home_alternative": "Havuza gitmeden önce evde kova veya lavaboda yüzünü suya batırıp burundan yavaşça baloncuk çıkarma pratiğiyle nefes refleksini rahatlatabilirsin.",
      "steps": [
        "Sığ kısımda duvara tutun, kafanı suya sok ve sudan çıkana kadar burnundan yavaşça kesintisiz baloncuk (nefes) ver; asla nefesini su altında tutma.",
        "Başını yana çevirmeden tam sudan kaldırıp ağızdan kısa nefes al, tekrar suya sokup üfle; bunu 10 kez ritmik yap.",
        "Duvara sırtını dön, kollarını kulaklarının yanından öne doğru ok gibi uzatıp ellerini üst üste koy.",
        "Ayaklarınla duvarı it ve tek bir kulaç bile atmadan ok gibi suyun içinde ne kadar süzülebildiğini (kayma) hisset."
      ],
      "success_criterion": "Su altında nefesini tutmak yerine rahatça üfleyebiliyor ve duvarı ittiğinde vücudun suya batmadan süzülüyor.",
      "expected_outcome": "Suda panik yaşamadan nefes verme ritmini oturtmak ve vücudunun doğal yüzme dengesini hissetmek.",
      "safety_note": "İlk denemeleri mutlaka cankurtaran bulunan, ayağının yere değdiği sığ havuzda yap; açık suya yalnız ve şamandırasız açılma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Baloncuk ve Kayma",
        "goal": "Su içi nefes boşaltmayı otomatikleştirmek",
        "duration_minutes": 30,
        "activity": "Sığda 10 dakika nefes üfleme, ardından duvarı itip ok gibi kayma (streamline) tekrarları yap."
      },
      {
        "day": 2,
        "title": "Ayak Çırpma Mekaniği",
        "goal": "Dizden değil kalçadan ayak vuruşu öğrenmek",
        "duration_minutes": 35,
        "activity": "Duvara tutunarak ve yüzme tahtasıyla ayakların su yüzeyini hafifçe köpürteceği kısa vuruşlar çalış."
      },
      {
        "day": 3,
        "title": "Dinlenme ve Kuru Omuz Açma",
        "goal": "Kulaç için omuz esnekliği kazanmak",
        "duration_minutes": 15,
        "activity": "Havuz yok; evde 15 dakika kol dairesi ve omuz esnetme hareketleri yap."
      },
      {
        "day": 4,
        "title": "Yana Dönerek Nefes",
        "goal": "Başını kaldırmadan yana çevirip nefes almak",
        "duration_minutes": 35,
        "activity": "Bir elin önde tahtada, diğer elin yanda iken her 3 ayak vuruşunda başını bir gözün suda kalacak kadar yana çevirip nefes al."
      },
      {
        "day": 5,
        "title": "Tek Kolla Serbest Kulaç",
        "goal": "Kulaç çekişi ile omuz dönüşünü birleştirmek",
        "duration_minutes": 35,
        "activity": "Önde bir kol sabitken sadece sağ kolla 25 m, dönüşte sadece sol kolla 25 m yüz."
      },
      {
        "day": 6,
        "title": "İlk 25 Metre Bütün Kulaç",
        "goal": "Nefes ve kolları kesintisiz birleştirmek",
        "duration_minutes": 35,
        "activity": "Her 3 kulaçta bir nefes alarak 25 metreyi acele etmeden geç; her 25 m sonunda 45 saniye dinlen."
      },
      {
        "day": 7,
        "title": "Ritim ve Soğuma",
        "goal": "Yorulmadan akıcı mesafe yüzmek",
        "duration_minutes": 30,
        "activity": "4 x 25 metre yavaş tempolu serbest yüzüş yap ve son 5 dakikayı sırtüstü süzülerek soğumaya ayır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: serbest stil yüzme nasıl öğrenilir nefes tekniği",
        "url": "https://www.youtube.com/results?search_query=serbest+stil+y%C3%BCzme+nas%C4%B1l+%C3%B6%C4%9Frenilir+nefes+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: freestyle swimming technique for beginners",
        "url": "https://www.youtube.com/results?search_query=freestyle+swimming+technique+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Serbest stil yüzme",
        "url": "https://tr.wikipedia.org/wiki/Serbest_stil_y%C3%BCzme",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Su altında nefesi tutup dışarı çıkınca hem vermeye hem almaya çalışarak nefessiz kalmak.",
      "Nefes almak için başını ileri yukarı kaldırıp kalça ve bacakların suya batmasına neden olmak.",
      "Kolu suya dümdüz sert çarpmak ve hızlı kulaç atarak 25 metrede tükenmek."
    ],
    "quit_reasons": [
      {
        "reason": "1 havuz boyu yüzmeden nefes nefese kalıyorum.",
        "solution": "Sorun kondisyonun değil, nefesini su altında boşaltmaman; yavaşla ve burnundan sürekli baloncuk çıkar."
      },
      {
        "reason": "Burnuma ve gözüme su kaçıyor.",
        "solution": "Gözlüğünü sadece suyun içine oturtarak vakum testi yap ve su altındayken burnundan çok hafif hava üfleyerek basınç oluştur."
      },
      {
        "reason": "Kulvarlardaki hızlı yüzücülerden çekiniyorum.",
        "solution": "Yavaş yüzücüler kulvarını seç ve kendine odaklan; herkes ilk gün duvarı tutarak başladı."
      }
    ]
  },
  "trail-running": {
    "shortDescription": "Asfaltın tekdüze darbesinden kurtulup orman zemininde, taşlı ve inişli çıkışlı patikalarda hem bedenini hem anlık dikkatini canlı tuttuğun doğa koşusu. Tempo sayılarından çok manzaraya ve adım attığın zemine odaklanırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.1,
      "physical_movement": 1,
      "discovery_curation": 0.8,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Dişli tabanlı patika koşu ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Kaygan toprak ve taşta kaymayı önleyen tutuş sağlar"
        },
        {
          "item": "Nefes alan hafif koşu tişörtü ve su şişesi",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Evdeki spor kıyafetlerinle de başlayabilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "15 Dakikalık Yürü-Koş Patika Tanışması",
      "duration_minutes": 15,
      "materials_needed": "Spor ayakkabı, spor kıyafet, yakınındaki bir toprak parkur veya koru yolu",
      "home_alternative": "Patikaya çıkmadan önce evdeki bir yastık veya mat üzerinde tek ayak denge (15 sn) ve ayak bileği çevirme ısınması yaparak zemin dengeni test edebilirsin.",
      "steps": [
        "Yumuşak toprak veya park patikasına varmadan önce 3 dakika tempolu yürüyüşle bileklerini ve kalçanı ısıt.",
        "2 dakika hafif koşup 1 dakika yürüyecek şekilde 3 set yap; adımlarını asfalt koşusuna göre daha kısa ve seri at.",
        "Gözünü ayak ucuna değil, 2-3 metre önündeki zemine odakla ki kök ve taşları önceden gör.",
        "Son 3 dakikayı tamamen yürüyerek nabzını düşür."
      ],
      "success_criterion": "Nefes nefese kalmadan, yanındaki biriyle kısa cümlelerle konuşabilecek tempoda patikayı tamamlaman.",
      "expected_outcome": "Toprak zeminin dizlerine verdiği yumuşak hissi ve orman havasında koşmanın zihinsel tazeliğini deneyimlemek.",
      "safety_note": "Kaygan çamurda veya dik inişlerde hızlanma; patikada yokuş yukarı yürümek kural değil doğaldır. Telefonunu tam şarjlı götür."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yürü-Koş Adaptasyonu",
        "goal": "Bilekleri engebeli zemine alıştırmak",
        "duration_minutes": 25,
        "activity": "2 dk hafif koşu / 2 dk yürüyüş döngüsüyle düz bir toprak yolda 5 tur yap."
      },
      {
        "day": 2,
        "title": "Kısa Adım ve Yokuş",
        "goal": "Dik yokuşta enerji tasarrufu (Power Hiking)",
        "duration_minutes": 35,
        "activity": "Hafif eğimli bir koru parkurunda düzlerde koş, yokuşlarda ellerini diz üstüne koyup tempolu yürü."
      },
      {
        "day": 3,
        "title": "Dinlenme ve Bilek Güçlendirme",
        "goal": "Burkulma riskini azaltmak",
        "duration_minutes": 15,
        "activity": "Evde yalınayak tek ayak üzerinde 3x30 saniye durma ve baldır esnetme yap."
      },
      {
        "day": 4,
        "title": "İniş Tekniği",
        "goal": "Frenlemeden akıcı inebilmek",
        "duration_minutes": 40,
        "activity": "Hafif inişlerde kollarını denge için yanlara aç, küçük ve hızlı adımlarla topuğa yüklenmeden süzül."
      },
      {
        "day": 5,
        "title": "Aktif Dinlenme",
        "goal": "Kasların toparlanmasına izin vermek",
        "duration_minutes": 15,
        "activity": "Sadece 15 dakika hafif esneme ve köpük rulo/masaj."
      },
      {
        "day": 6,
        "title": "Keşif Parkuru",
        "goal": "Kesintisiz ritim bulmak",
        "duration_minutes": 55,
        "activity": "Bildik bir orman veya tepe parkurunda kendi konforlu nabzında yürü-koş karışımıyla 5-6 km gezin."
      },
      {
        "day": 7,
        "title": "Toparlanma Yürüyüşü",
        "goal": "Haftayı yorgunluksuz kapatmak",
        "duration_minutes": 35,
        "activity": "Ağaçlık bir alanda tempolu ama koşusuz 35 dakikalık doğa yürüyüşü yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: patika koşusu trail running başlangıç teknikleri",
        "url": "https://www.youtube.com/results?search_query=patika+ko%C5%9Fusu+trail+running+ba%C5%9Flang%C4%B1%C3%A7+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: trail running for beginners technique downhill",
        "url": "https://www.youtube.com/results?search_query=trail+running+for+beginners+technique+downhill",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Trail running",
        "url": "https://en.wikipedia.org/wiki/Trail_running",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Asfalt hızını patikada da tutturmaya çalışıp nabzı tavan yaptırmak.",
      "Yokuş yukarı inatla koşmaya çalışıp bacakları ilk 10 dakikada yakmak (patikada yokuş yürünür).",
      "İnişlerde uzun adımla topuk üzerine basıp dizlere yük bindirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Asfalt koşucularına göre çok yavaş hissediyorum.",
        "solution": "Patika koşusu hızla değil süre ve kazanılan irtifa ile ölçülür; saatteki tempo göstergesini kapatıp doğaya bak."
      },
      {
        "reason": "Bileğimi burkmaktan korkuyorum.",
        "solution": "İlk ay çok taşlı teknik zeminler yerine sıkışmış toprak orman yollarını seç ve küçük adımlar at."
      },
      {
        "reason": "Yakınımda orman yok.",
        "solution": "Şehirdeki büyük parkların çim kenarları, toprak yürüyüş yolları ve sahil kumları harika başlangıç zeminleridir."
      }
    ]
  },
  "slackline-balance": {
    "shortDescription": "İki ağaç arasına gerilen esnek bir perlon ip üzerinde yerçekimiyle dans ettiğin, merkez kaslarını ve zihinsel sükunetini bir arada çalıştıran eğlenceli bir denge sporu. İlk 10 saniyeyi tutturduğun an tüm günün stresini unutursun.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.35,
      "physical_movement": 0.85,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "15 m başlangıç slackline seti (5 cm genişlik, cırcır mekanizmalı)",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "5 cm genişlik başlangıç için 2.5 cm'den daha kolaydır"
        },
        {
          "item": "Ağaç koruyucu keçe sargı (2 adet)",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Ağaç kabuklarına zarar vermemek için zorunludur"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Diz Yüksekliğinde Tek Ayak Denge Tutma",
      "duration_minutes": 15,
      "materials_needed": "Slackline seti, ağaç koruyucu keçeler ve 5-7 metre arayla duran iki sağlam ağaç",
      "home_alternative": "İp almadan önce evde yerdeki bir bant çizgisi veya dar bir kalas üzerinde kollarını başının üstünde tutup tek ayakla 30 saniye durarak temel denge refleksini test edebilirsin.",
      "steps": [
        "İpi iki ağacın gövdesine koruyucu keçeler üstünden diz yüksekliğinde (40-50 cm) ve fazla uzun olmayacak (5-6 m) şekilde ger.",
        "İpin ortasına değil, ağaca yakın ilk 1 metrelik daha az sallanan kısmına sağ ayağını tam ip yönünde koy.",
        "Ayaklarına bakma! Gözünü karşıdaki ağacın üzerindeki sabit bir noktaya kilitle, kollarını baş hizandan yukarı kaldır.",
        "Sol ayağını yerden kesip dizini hafifçe kırarak 5 saniye sadece sağ ayak üzerinde sallanmaya karşı dur."
      ],
      "success_criterion": "Ayak ucuna bakmadan, karşıdaki sabit noktaya odaklanıp ip üzerinde tek ayakla 5 saniye durabiliyorsun.",
      "expected_outcome": "İlk başta deli gibi titreyen bacağının birkaç denemede aniden sakinleşip dengeyi yakaladığını hissetmek.",
      "safety_note": "İpi asla bel yüksekliğinden yukarı kurma; zemin çim veya toprak olsun. Kuru veya çürük ince ağaçlara bağlama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kurulum ve Tek Ayak",
        "goal": "Doğru bakış noktası ve kol pozisyonunu bulmak",
        "duration_minutes": 20,
        "activity": "Ağaca 1 metre mesafede sağ ve sol ayakla ayrı ayrı 5-10 saniye durma denemeleri yap."
      },
      {
        "day": 2,
        "title": "İki Ayak Üstünde Durma",
        "goal": "Ağırlık merkezini iki ayak arasına almak",
        "duration_minutes": 20,
        "activity": "Arka ayağı ipin üstüne çapraz yerleştirip kalçanı alçaltarak 15 saniye ayakta kalmaya çalış."
      },
      {
        "day": 3,
        "title": "İlk 3 Adım",
        "goal": "Ağırlığı öne aktarmayı öğrenmek",
        "duration_minutes": 20,
        "activity": "Ağaçtan başlayıp arkaya yaslanmadan, dizleri kırık tutarak ilk 3 adımı at."
      },
      {
        "day": 4,
        "title": "Dinlenme",
        "goal": "Ayak bileği ve iç bacak kaslarını dinlendirmek",
        "duration_minutes": 10,
        "activity": "İp kurma; sadece 10 dakika baldır ve kalça esnetmesi yap."
      },
      {
        "day": 5,
        "title": "Yarı Yola Ulaşma",
        "goal": "İpin ortasındaki salınıma alışmak",
        "duration_minutes": 20,
        "activity": "5-6 metrelik ipin ortasına kadar yürüyüp orada 10 saniye durmayı dene."
      },
      {
        "day": 6,
        "title": "Geriye Doğru Dönüş",
        "goal": "İp üstünde güvenli inme ve yön değiştirme",
        "duration_minutes": 15,
        "activity": "Ortada iki ayağını çevirerek yön değiştirme veya kontrollü çömelme (chongo) denemesi yap."
      },
      {
        "day": 7,
        "title": "Baştan Sona Geçiş",
        "goal": "Tam bir hattı nefesle yürümek",
        "duration_minutes": 20,
        "activity": "Acele etmeden, nefesini tutmadan tüm hattı bir ağaçtan diğerine geçmeye çalış."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: slackline nasıl kurulur nasıl yürünür",
        "url": "https://www.youtube.com/results?search_query=slackline+nas%C4%B1l+kurulur+nas%C4%B1l+y%C3%BCr%C3%BCn%C3%BCr",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to slackline for beginners step by step",
        "url": "https://www.youtube.com/results?search_query=how+to+slackline+for+beginners+step+by+step",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Slacklining",
        "url": "https://en.wikipedia.org/wiki/Slacklining",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yürürken sürekli aşağı, kendi ayaklarına bakmak (göz nereye bakarsa vücut oraya düşer).",
      "Bacakları dümdüz kilitleyip kolları aşağı indirmek (dizler kırık, kollar omuz üstünde denge çubuğu gibi olmalı).",
      "Başlangıçta 15 metrelik hattın tamamını kurup ipin ortasında aşırı sallanmak (5-6 metreyle başla)."
    ],
    "quit_reasons": [
      {
        "reason": "Bacağım makine gibi titriyor, duramıyorum.",
        "solution": "O titreme (dikiş makinesi bacağı) tamamen normaldir; beyin yeni sinir yolları kuruyor. 3. seansında kendiliğinden azalacak."
      },
      {
        "reason": "Her seferinde kurup sökmek zor geliyor.",
        "solution": "Cırcır mekanizmasını çözdükten sonra kurulum ve toplama sadece 4 dakika sürer."
      },
      {
        "reason": "Parkta herkes bana bakıyor gibi hissediyorum.",
        "solution": "Genelde insanlar hayranlıkla izleyip denemek ister; yine de ilk 3 gün daha sakin bir köşedeki ağaçları seçebilirsin."
      }
    ]
  },
  "badminton-play": {
    "shortDescription": "Hafif bir raket ve tüytop ile reflekslerini, ayak hızını ve stratejini test ettiğin, saatte 300 km'ye ulaşabilen ama yeni başlayanlar için de son derece erişilebilir bir raket sporu. İlk 10 dakikadan itibaren karşılıklı ralli çevirebilmek çok keyiflidir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.2,
      "physical_movement": 0.9,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "2 adet başlangıç badminton raketi ve 3'lü tüytop (plastik/naylon)",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Tek parça alüminyum-grafit ikili setler başlangıç için idealdir"
        },
        {
          "item": "İz bırakmayan spor salonu veya tenis ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Mevcut spor ayakkabınla parkta veya açık alanda başlayabilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "El Sıkışma Tutuşu ve 20 Kesintisiz Sektirme",
      "duration_minutes": 10,
      "materials_needed": "1 badminton raketi, 1 tüytop (shuttlecock)",
      "home_alternative": "Raket almadan önce evdeki tahta kaşıkla hafif bir balonu veya buruşturulmuş kağıt topu elinle bilekten sektirerek raket-bilek koordinasyonunu deneyebilirsin.",
      "steps": [
        "Raketi tavayı tutar gibi düz değil, biriyle el sıkışır gibi yandan kavra (forehand grip); V şekli sapın üst sırtına denk gelsin.",
        "Tüytopu mantar kısmından bırakıp havada bilekten küçük hareketlerle yukarı doğru sektirmeye başla.",
        "Her 5 vuruşta bir raket yüzünü elinle hafif çevirip ters el (backhand) yüzüyle de sektir.",
        "Durmadan arka arkaya 20 kez yere düşürmeden sektirmeyi hedefle."
      ],
      "success_criterion": "Kolunu omuzdan savurmadan sadece önkol ve bilek hareketiyle topu 20 kez kontrol edebiliyorsun.",
      "expected_outcome": "Badmintonun tenis gibi ağır kol vuruşu değil, çevik bilek oyunu olduğunu ilk dakikada kavramak.",
      "safety_note": "Ani yan hamleler öncesinde mutlaka ayak bileklerini ve dizlerini 3 dakika ısıt."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tutuş ve Sektirme",
        "goal": "El sıkışma tutuşunu (V grip) oturtmak",
        "duration_minutes": 20,
        "activity": "20 ardışık sektirme ve duvara karşı hafif vuruş alıştırması yap."
      },
      {
        "day": 2,
        "title": "Alttan Servis ve Ralli",
        "goal": "Topu oyuna sokmak ve karşılıklı paslaşmak",
        "duration_minutes": 30,
        "activity": "Bir arkadaşınla rüzgarsız alanda veya salonda alttan servis atıp sayı saymadan 15 vuruşluk ralli çevir."
      },
      {
        "day": 3,
        "title": "Ayak Adımlaması (Footwork)",
        "goal": "Merkeze dönme alışkanlığı kazanmak",
        "duration_minutes": 25,
        "activity": "Evde veya sahada sağa-sola hamle (lunge) yapıp her vuruştan sonra orta noktaya dönme gölge antrenmanı yap."
      },
      {
        "day": 4,
        "title": "Dinlenme",
        "goal": "Bilek ve omuz tendonlarını dinlendirmek",
        "duration_minutes": 10,
        "activity": "10 dakika önkol ve baldır esnetmesi yap."
      },
      {
        "day": 5,
        "title": "Yüksek Temiz Vuruş (Clear)",
        "goal": "Topu sahanın arkasına yüksek göndermek",
        "duration_minutes": 30,
        "activity": "Partnerinle baş üstü vuruşlarla topu birbirinizin kafasının üstünden arkaya atmaya çalış."
      },
      {
        "day": 6,
        "title": "File Önü Düşürme (Drop)",
        "goal": "Sert ve yumuşak vuruş kontrastını kullanmak",
        "duration_minutes": 35,
        "activity": "Bir yüksek arka vuruşun ardından bileğini yumuşatıp topu hemen file önüne bırakma denemeleri yap."
      },
      {
        "day": 7,
        "title": "İlk Set Maçı",
        "goal": "21 sayılık gerçek oyun temposunu görmek",
        "duration_minutes": 35,
        "activity": "21 sayılık 2 kısa set oyna; oyunda sadece güce değil rakibi koşturmaya odaklan."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: badminton kuralları ve temel vuruş teknikleri",
        "url": "https://www.youtube.com/results?search_query=badminton+kurallar%C4%B1+ve+temel+vuru%C5%9F+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: badminton basic grip footwork beginner",
        "url": "https://www.youtube.com/results?search_query=badminton+basic+grip+footwork+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Badminton",
        "url": "https://tr.wikipedia.org/wiki/Badminton",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Raketi sineklik/tava gibi tutup backhand vuruşlarda bileği kilitlemek.",
      "Vurduğun yerde çakılı kalmak (her vuruştan sonra sahanın merkezine bir adım dönmek gerekir).",
      "Rüzgarlı açık havada tüytopla oynamaya çalışıp topun havada savrulmasından soğumak."
    ],
    "quit_reasons": [
      {
        "reason": "Açık havada rüzgar yüzünden hiç oynanmıyor.",
        "solution": "Park için daha ağır 'outdoor/windproof' plastik toplar al veya belediyelerin/okulların uygun fiyatlı kapalı salon saatlerini araştır."
      },
      {
        "reason": "Oynayacak partner bulamıyorum.",
        "solution": "Çevrendeki belediye spor tesislerinde veya üniversite/sosyal kulüplerde badminton gruplarına tek başına katılabilirsin."
      },
      {
        "reason": "Ön kolum ve omzum çok çabuk ağrıyor.",
        "solution": "Raket sapını ölümüne sıkma; vuruş anına kadar gevşek tut, sadece çarpma anında sık."
      }
    ]
  },
  "bjj-grappling": {
    "shortDescription": "Yumruk ve tekme olmadan, kaldıraç mekaniği ve vücut ağırlığı kontrolüyle daha iri rakipleri bile etkisiz hale getirebileceğin 'insan satrancı' olarak anılan yer dövüşü sanatı. Egonu kapıda bırakıp her antrenmanda bir problem çözersin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.65,
      "physical_movement": 0.95,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 900,
      "starter_kit": [
        {
          "item": "Başlangıç giysisi (gi/kimono veya no-gi rashguard + şort)",
          "is_mandatory": true,
          "approx_cost": 900,
          "note": "Deneme dersine normal spor tişört ve şortla gidebilirsin"
        },
        {
          "item": "Dişlik (mouthguard)",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Çarpışmalarda diş güvenliği için şarttır"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Evde Karides Hareketi (Shrimp / Hip Escape) ve Teknik Kalkış",
      "duration_minutes": 10,
      "materials_needed": "Yumuşak bir halı veya yoga matı, rahat spor kıyafeti",
      "home_alternative": "Salona yazılmadan önce evdeki halının üzerinde en temel BJJ kaçış hareketini hemen öğrenebilirsin.",
      "steps": [
        "Sırtüstü uzan, dizlerini bük ve ayak tabanlarını yere bas; sağ kolunu dirseğinle göğsüne yakın tut (çerçeve).",
        "Sol omzunun üzerine doğru yan dön, ayaklarını yere iterek kalçanı havaya kaldır ve geriye doğru kaydır (karides şekli alarak boşluk yaratma).",
        "Şimdi diğer tarafa (sağ omzuna) dönerek aynı kalça kaçışını 10 kez tekrar et.",
        "Ardından yerde oturup bir elini arkaya destek koyarak, diğer kolunu yüzünün önünde kalkan yapıp kalçanı geri çekerek güvenli pozisyona kalk (teknik kalkış)."
      ],
      "success_criterion": "Sırtını düz sürüklemek yerine omzun üzerine dönerek kalçanla arkaya hızlı boşluk yaratabiliyorsun.",
      "expected_outcome": "Salona ilk gittiğin gün neredeyse tüm ısınma ve kaçış drillerinin temelini şimdiden bilmek.",
      "safety_note": "Partnerli antrenmanda kilit hissettiğin an acımasını beklemeden sesli veya elinle iki kez hafif vurarak (tap) oyunu durdur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Temel Hareketler (Solo)",
        "goal": "Minder mekaniklerini evde tanımak",
        "duration_minutes": 25,
        "activity": "Halıda karides (shrimp), köprü (bridge) ve teknik kalkış hareketlerini 3'er set uygula."
      },
      {
        "day": 2,
        "title": "Deneme Dersi Keşfi",
        "goal": "Yakındaki bir BJJ salonunun temel sınıfına katılmak",
        "duration_minutes": 60,
        "activity": "Tişört ve cebi olmayan şortla ilk deneme dersine katıl; kuralları ve 'tap' etmeyi öğren."
      },
      {
        "day": 3,
        "title": "Dinlenme ve Mobilite",
        "goal": "İlk antrenmanın kalça-omuz sertliğini açmak",
        "duration_minutes": 15,
        "activity": "15 dakika boyun, kalça ve bel esnetme hareketleri yap."
      },
      {
        "day": 4,
        "title": "Temel Pozisyon Haritası",
        "goal": "Guard, Mount ve Side Control farkını anlamak",
        "duration_minutes": 50,
        "activity": "İkinci derste üstte ve altta kalmanın farkını izle; alttayken ayaklarını rakibin etrafına kilitlemeyi (Closed Guard) öğren."
      },
      {
        "day": 5,
        "title": "Aktif Dinlenme",
        "goal": "Düşünerek pekiştirmek",
        "duration_minutes": 15,
        "activity": "Derste gördüğün tek bir kaçış hareketinin adımlarını defterine 3 maddede not et."
      },
      {
        "day": 6,
        "title": "Pozisyonel Oyun",
        "goal": "Kuvvet değil kaldıraç ve çerçeve kullanmak",
        "duration_minutes": 60,
        "activity": "Ders sonunda sadece guard geçme veya kurtulma odaklı kontrollü sparring yap, nefesini tutma."
      },
      {
        "day": 7,
        "title": "Tam Dinlenme",
        "goal": "Eklem ve kas toparlanması",
        "duration_minutes": 15,
        "activity": "Hafif yürüyüş ve esneme; tırnaklarını kesmeyi ve ekipmanını yıkamayı rutinleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bjj nedir başlangıç temel hareketler",
        "url": "https://www.youtube.com/results?search_query=bjj+nedir+ba%C5%9Flang%C4%B1%C3%A7+temel+hareketler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: brazilian jiu jitsu beginner fundamentals shrimp",
        "url": "https://www.youtube.com/results?search_query=brazilian+jiu+jitsu+beginner+fundamentals+shrimp",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi: Brezilya jiujitsusu",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%3A%20Brezilya%20jiujitsusu%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk aylarda teknik yerine tüm kas gücünü sıkıp 2 dakikada nefesinin kesilmesi (spazzing).",
      "Altta kalınca kibir yapıp 'tap' etmeyi geciktirerek eklemi zorlamak.",
      "İlk günden karmaşık YouTube oyunlarına çalışıp temel savunma duruşunu (çerçeve/frame) ihmal etmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk 2 ay herkese sürekli yeniliyorum, moralim bozuluyor.",
        "solution": "BJJ'de ilk 6 ay 'hayatta kalma ve savunma' dönemidir; hedefini kazanmak değil 'daha geç tap etmek' olarak belirle."
      },
      {
        "reason": "Çok yakın temas başlangıçta garip geliyor.",
        "solution": "2-3 dersten sonra temas tamamen sporun doğal fiziğine dönüşür; temiz ve saygılı bir salon seçmek her şeyi çözer."
      },
      {
        "reason": "Vücudumda morluklar ve yorgunluk oluyor.",
        "solution": "Haftada 2 dersle başla, 3. dersi vücudun alıştıktan 1 ay sonra ekle."
      }
    ]
  },
  "roller-skating": {
    "shortDescription": "Dört tekerlekli (quad) patenlerle müziğin ritmine kapılıp hem açık havada kayabileceğin hem de temel dans figürleri öğrenebileceğin retro ruhlu bir hareket hobisi. Dengeni bulduğun ilk an uçuyormuş gibi hafiflersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.6,
      "physical_movement": 0.95,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi 4 tekerlekli (quad) paten (döküm/poliüretan teker)",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Sert plastik oyuncak tekerli patenlerden kaçın, kaymaz ve zangırdatır"
        },
        {
          "item": "Bileklik, dizlik ve kask koruma seti",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Özellikle bileklik ilk haftalarda hayat kurtarır"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Halı Üzerinde Güvenli Duruş ve Düşme Pratiği",
      "duration_minutes": 15,
      "materials_needed": "Quad patenler, bileklik, dizlik, kask ve evdeki kalın halı",
      "home_alternative": "Paten almadan önce çorapla veya spor ayakkabıyla dizlerini kırıp kalçanı alçaltarak (ready stance) V şeklinde yürüyüp tek ayak üstünde 5 saniye denge durmayı deneyebilirsin.",
      "steps": [
        "Koruma ekipmanlarını ve patenlerini evde kaymayan bir halının üstünde giy (tekerler halıda kaymaz, kontrol sende olur).",
        "Dizlerini hafifçe bük, ağırlığını öne ver (asla arkaya yaslanma) ve bir elinle sandalyeye tutunup dengeni hisset.",
        "Ayaklarını V şekline (topuklar yakın, uçlar dışa açık) getirip penguen gibi küçük adımlar at.",
        "Kontrollü düşmeyi öğren: Dengeni kaybettiğini hissettiğin an kollarını yukarı açma, hemen dizlerini kırıp dizliklerin üstüne çök (pick a cheek)."
      ],
      "success_criterion": "Dik durup arkaya devrilmek yerine dizler kırık, öne eğik 'hazır duruş' pozisyonunda sabit kalabiliyorsun.",
      "expected_outcome": "Düşme korkusunu kırıp asfalta çıkmaya hazır, dengeli ilk paten duruşu.",
      "safety_note": "İlk ay bileklik, dizlik ve kask olmadan asla asfalta çıkma; küçük taşlara takılınca refleksle elin yere gider."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Halı Üstü Duruş ve Düşüş",
        "goal": "Arkaya düşme refleksini yenmek",
        "duration_minutes": 20,
        "activity": "Evde halıda patenlerle ayakta dur, penguen yürüyüşü yap ve 5 kez dizliklerin üstüne kontrollü çök."
      },
      {
        "day": 2,
        "title": "Düz Zeminde Limon (Bubbles)",
        "goal": "Tekerleri yerden kesmeden ivmelenmek",
        "duration_minutes": 30,
        "activity": "Boş ve düz bir basketbol sahasında ayaklarını dışa açıp içe toplayarak limon şekli çizip ilerle."
      },
      {
        "day": 3,
        "title": "Ön Fren (Toe Stop) ve T-Stop",
        "goal": "Güvenli durmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Yavaş kayarken bir ayağını hafifçe arkada yan çevirip sürterek (T-stop) yavaşlama pratiği yap."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Teker Kontrolü",
        "goal": "Bilekleri dinlendirip ekipmanı tanımak",
        "duration_minutes": 15,
        "activity": "Bacak esnet ve paten tekerlerinin çok sıkı mı yoksa rahat dönüyor mu olduğunu anahtarla kontrol et."
      },
      {
        "day": 5,
        "title": "Tek Ayak Kayma (Glide)",
        "goal": "Adım atmak yerine süzülmeyi öğrenmek",
        "duration_minutes": 30,
        "activity": "İki itiş yapıp tüm ağırlığını tek patene vererek 3 saniye süzül; sağ ve sol için tekrarla."
      },
      {
        "day": 6,
        "title": "Geniş Dönüşler",
        "goal": "Diz ve omuzla yön vermek",
        "duration_minutes": 30,
        "activity": "Bakışını döneceğin yöne çevirip dizlerini kırarak geniş S harfleri çiz."
      },
      {
        "day": 7,
        "title": "Müzikli Serbest Kayış",
        "goal": "İlk haftanın akışını keyifle kutlamak",
        "duration_minutes": 30,
        "activity": "Kulaklığına sevdiğin bir ritim aç (dış sesleri duyacak seviyede) ve 20 dakika kesintisiz limon-süzülme kombinasyonu yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: quad paten başlangıç nasıl kayılır fren",
        "url": "https://www.youtube.com/results?search_query=quad+paten+ba%C5%9Flang%C4%B1%C3%A7+nas%C4%B1l+kay%C4%B1l%C4%B1r+fren",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: roller skating beginners bubbles stopping",
        "url": "https://www.youtube.com/results?search_query=roller+skating+beginners+bubbles+stopping",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Roller skating",
        "url": "https://en.wikipedia.org/wiki/Roller_skating",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bacakları dümdüz dik tutmak (bu en küçük çakılda geriye sırt üstü düşmene yol açar).",
      "Durmayı öğrenmeden yokuş aşağı yollara girmek.",
      "Pürüzlü sokak asfaltı için çok sert (salon içi) tekerleklerle çıkmak (78A yumuşak teker dış mekan için idealdir)."
    ],
    "quit_reasons": [
      {
        "reason": "İlk çıktığımda düştüm ve korktum.",
        "solution": "Korumalık takmak düşme korkusunu %80 azaltır; her zaman dizlerini kırık tutarsan düştüğünde de yumuşacık dizliklerine inersin."
      },
      {
        "reason": "Çevremde pürüzsüz zemin yok.",
        "solution": "Boş açık otoparklar, okul bahçeleri ve basketbol sahaları başlamak için en pürüzsüz ve trafiksiz alanlardır."
      },
      {
        "reason": "Tekerlerim hiç kaymıyor ya da çok yavaş.",
        "solution": "Fabrika çıkışı teker somunları genelde aşırı sıkılıdır; somunu çeyrek tur gevşetince tekerler yağ gibi akmaya başlar."
      }
    ]
  },
  "kayaking-paddle": {
    "shortDescription": "Suya sadece birkaç santim mesafede oturup iki taraflı küreğinle koyları, gölleri veya sakin nehirleri keşfettiğin huzurlu ama üst vücudu harika çalıştıran bir su sporu. Sadece kollarla değil gövde dönüşüyle kürek çektiğinde kilometrelerce yorulmadan süzülürsün.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.6,
      "creativity": 0.1,
      "physical_movement": 0.85,
      "discovery_curation": 0.9,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 500,
      "starter_kit": [
        {
          "item": "Başlangıç için saatlik/günlük kano ve can yeleği kiralama (kulüp veya sahil noktası)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Kendi kanonu almadan önce en az 4-5 kez kiralayarak deneyimle"
        },
        {
          "item": "Su geçirmez telefon kılıfı veya 5L dry-bag çanta",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Telefon ve anahtarın ıslanmaması için"
        },
        {
          "item": "Şapka ve güneş kremi",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdekileri kullanabilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kuru Gövde Rotasyonu ve İlk Sakin Su Süzülüşü",
      "duration_minutes": 15,
      "materials_needed": "Kiralık sit-on-top kano, çift taraflı kürek, can yeleği (sahilde verilir)",
      "home_alternative": "Suya inmeden önce evde sandalyeye oturup bir süpürge sapını omuz genişliğinden biraz fazla tutarak sağa-sola gövde döndürme (torso rotation) hareketiyle kollarını yormadan nasıl kürek çekileceğini deneyebilirsin.",
      "steps": [
        "Can yeleğini tüm tokaları sıkı olacak şekilde giy; kanoya binerken ağırlık merkezini alçak tut ve tam ortaya otur.",
        "Küreği omuz genişliğinden biraz daha açık tut; elinle kürek sapının üzerine koydüğunda dirseklerin 90 derece olmalı.",
        "Küreği suya ayak bileklerinin hizasında batır ve kolunu çekmek yerine belinden gövdeni döndürerek küreği kalçan hizasında çıkar.",
        "İlk 10 dakika sadece kıyıya paralel ileri gitmeyi, geri kürekle (backstroke) durmayı ve tek taraftan süpürerek (sweep stroke) dönmeyi dene."
      ],
      "success_criterion": "Sadece kollarınla değil gövdeni çevirerek kürek çekiyor ve kanoyu istediğin yöne döndürebiliyorsun.",
      "expected_outcome": "Su üstünde kendi ritminle ilerlemenin ve kıyıyı bambaşka bir açıdan görmenin eşsiz huzuru.",
      "safety_note": "Yüzme bilsen bile asla can yeleksiz çıkma; rüzgarın kıyıdan açığa estiği günlerde açılma ve hava durumunu kontrol et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kuru Kürek Mekaniği",
        "goal": "Gövde rotasyonunu kas hafızasına almak",
        "duration_minutes": 15,
        "activity": "Evde süpürge sapıyla 15 dakika kol yerine belden dönerek kürek çekme ve omuz esnetme pratiği yap."
      },
      {
        "day": 2,
        "title": "İlk Sakin Koy Denemesi",
        "goal": "Denge ve ileri-geri kontrolü kazanmak",
        "duration_minutes": 50,
        "activity": "Sabah rüzgarsız saatte bir kano kiralayıp kıyıdan 50 m açıkta ileri gitme, durma ve geniş dönüşler çalış."
      },
      {
        "day": 3,
        "title": "Dinlenme",
        "goal": "Üst sırt ve el ayalarını dinlendirmek",
        "duration_minutes": 10,
        "activity": "Su toparlanması için hafif omuz esnetmesi yap."
      },
      {
        "day": 4,
        "title": "Dönüş ve Yön Sabitleme",
        "goal": "Tek taraflı süpürme (Sweep Stroke) tekniğini kullanmak",
        "duration_minutes": 45,
        "activity": "İkinci seansında kanoyu yerinde 360 derece döndür ve rüzgara karşı düz bir hatta kalmayı dene."
      },
      {
        "day": 5,
        "title": "Rota Planlama ve Güvenlik",
        "goal": "Rüzgar ve akıntı okumayı öğrenmek",
        "duration_minutes": 15,
        "activity": "Haritadan bölgedeki korunaklı koy/göl noktalarını ve rüzgar yönü tahminlerini nasıl okuyacağını incele."
      },
      {
        "day": 6,
        "title": "Kıyı Keşif Turu",
        "goal": "Uzun ve ekonomik ritim tutturmak",
        "duration_minutes": 60,
        "activity": "Sabit ve hafif bir tempoyla kıyı boyunca 3-4 km gidip sakin bir noktada mola vererek geri dön."
      },
      {
        "day": 7,
        "title": "Toparlanma",
        "goal": "Haftayı değerlendirmek",
        "duration_minutes": 15,
        "activity": "Avuç içi nasır kontrolü, esneme ve sonraki hafta için bir kürek arkadaşı/kulübü araştır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: deniz kanosu nasıl kullanılır başlangıç teknikleri",
        "url": "https://www.youtube.com/results?search_query=deniz+kanosu+nas%C4%B1l+kullan%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kayaking for beginners forward stroke torso rotation",
        "url": "https://www.youtube.com/results?search_query=kayaking+for+beginners+forward+stroke+torso+rotation",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Kayaking",
        "url": "https://en.wikipedia.org/wiki/Kayaking",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Küreği kol pazılarıyla çekmeye çalışıp 15 dakikada kolların kilitlenmesi (güç sırt ve karın dönüşünden gelir).",
      "Küreğin kavisli kaşığını ters tutup suyu verimsiz sıçratmak.",
      "Öğleden sonra rüzgarın sertleşeceğini hesaplamadan uzağa açılıp dönüşte karşı rüzgarla savaşmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kano satın almak ve evde saklamak imkansız.",
        "solution": "Başlangıçta hiç satın alma; sahil kulüplerinden veya belediye su sporları merkezlerinden kiralamak veya şişme kano denemek çok daha pratiktir."
      },
      {
        "reason": "Devrilmekten korkuyorum.",
        "solution": "Turistik/eğlence tipi geniş 'sit-on-top' kanolar çok dengelidir ve devrilse bile üstüne tekrar çıkması 10 saniye sürer."
      },
      {
        "reason": "Omuzlarım ve belim ağrıyor.",
        "solution": "Koltuğun sırt desteğini dik ayarla ve kürek çekerken gövdeni hafif öne eğik tut; arkaya yaslanmak beli yorar."
      }
    ]
  },
  "kettlebell-flow": {
    "shortDescription": "Tek bir döküm demir güllesiyle evinin küçücük bir köşesinde hem nabzını yükselten hem de tüm gövdeni çelik gibi güçlendiren akıcı kuvvet antrenmanı. Hareketleri birbirine bağladığında spor salonu makinelerinden çok daha dinamik ve zevkli bir akış yakalarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.35,
      "physical_movement": 1,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "1 adet kettlebell (kadınlar için 8 kg, erkekler için 12 kg başlangıç idealdir)",
          "is_mandatory": true,
          "approx_cost": 490,
          "note": "Tutma sapı pürüzsüz olan döküm veya vinil kaplı model seç"
        },
        {
          "item": "Eski havlu veya ince yoga matı",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Parke zemini korumak için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Süpürge Sopasıyla Kalça Menteşesi (Hip Hinge) ve İlk Deadlift",
      "duration_minutes": 10,
      "materials_needed": "Kettlebell (veya ağırlık yoksa içine 5-6 litrelik su şişesi konmuş sağlam bir sırt çantası)",
      "home_alternative": "Kettlebell almadan önce kulbundan tutacağın 5 litrelik dolu bir su bidonu veya ağır kitaplarla doldurulmuş bir bez çantayla kalça menteşesi ve deadlift formunu birebir uygulayabilirsin.",
      "steps": [
        "Ayaklarını omuz genişliğinde açıp ağırlığı tam iki ayak bileğinin ortasına yerleştir.",
        "Belini bükmeden sadece kalçanı arkaya it (arkandaki kapalı kapıyı kalçanla ittiğini hayal et); dizlerin hafif bükülecek, kaval kemiklerin dik kalacak.",
        "İki elinle ağırlığı kavra, omuzlarını kulaklarından uzaklaştırıp sırtını sıkılaştır.",
        "Nefes vererek ayaklarınla yeri it ve kalçanı öne sıkarak dik duruşa kalk; 10 yavaş tekrar yap."
      ],
      "success_criterion": "Ağırlığı belinle değil kalça ve arka bacak kaslarınla kaldırıyor, sırtını tamamen düz tutabiliyorsun.",
      "expected_outcome": "Tüm kettlebell akışlarının temeli olan güvenli kalça gücünü ilk 10 dakikada hissetmek.",
      "safety_note": "Sırtını yuvarlama; ağırlığı kaldırırken nefesini tutma. Evde üstüne düşebilecek hassas eşyalardan 2 metre uzak dur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kalça Menteşesi ve Deadlift",
        "goal": "Bel güvenliğini ve doğru kaldırma mekaniğini oturtmak",
        "duration_minutes": 25,
        "activity": "5 dakika ısınmanın ardından 4x10 yavaş kontrollü kettlebell deadlift ve 3x8 goblet squat (göğüste tutarak çömelme) yap."
      },
      {
        "day": 2,
        "title": "Goblet Squat ve Halo",
        "goal": "Omuz mobilitesi ve merkez kuvveti açmak",
        "duration_minutes": 25,
        "activity": "Ağırlığı başının etrafında yavaşça çevir (Halo) ve göğsüne alıp 4x8 derin çömelme uygula."
      },
      {
        "day": 3,
        "title": "Dinlenme ve Esneme",
        "goal": "Kalça fleksörlerini ve arka bacağı rahatlatmak",
        "duration_minutes": 15,
        "activity": "Antrenman yok; 15 dakika kalça ve omurga mobilitesi çalış."
      },
      {
        "day": 4,
        "title": "Kettlebell Swing Mekaniği",
        "goal": "Ağırlığı kolla kaldırmayıp kalça patlamasıyla savurmak",
        "duration_minutes": 30,
        "activity": "Önce havluyla veya ağırlığı yere koyup alarak (deadstop swing) 10x5 patlayıcı swing tekrarı yap."
      },
      {
        "day": 5,
        "title": "Clean (Göğse Çekiş) ve Press",
        "goal": "Ağırlığı bileğe vurmadan omuza almayı öğrenmek",
        "duration_minutes": 30,
        "activity": "İki elle veya tek elle ağırlığı yumuşakça göğüs hizasına çekip kontrollü baş üstüne it (her kol 3x5)."
      },
      {
        "day": 6,
        "title": "Dinlenme",
        "goal": "Sinir sistemi ve el kavrama gücünü dinlendirmek",
        "duration_minutes": 15,
        "activity": "Hafif yürüyüş ve ön kol esnetme."
      },
      {
        "day": 7,
        "title": "İlk Mini Akış (Flow)",
        "goal": "Üç hareketi yere bırakmadan birleştirmek",
        "duration_minutes": 30,
        "activity": "5 Swing + 3 Goblet Squat + 3 Halo setini aralarda 90 saniye dinlenerek 4 tur kesintisiz tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kettlebell başlangıç antrenmanı doğru form",
        "url": "https://www.youtube.com/results?search_query=kettlebell+ba%C5%9Flang%C4%B1%C3%A7+antrenman%C4%B1+do%C4%9Fru+form",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kettlebell basics for beginners deadlift swing",
        "url": "https://www.youtube.com/results?search_query=kettlebell+basics+for+beginners+deadlift+swing",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Kettlebell",
        "url": "https://en.wikipedia.org/wiki/Kettlebell",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kettlebell swing yaparken squat gibi dizden çömelip ağırlığı omuz/kol gücüyle yukarı kaldırmak.",
      "Clean hareketinde kolu yukarı açıp ağırlığın bilek kemiğine sertçe çarpmasına yol açmak (elini gülleye dolayarak sokmalısın).",
      "Başlangıçta çok hafif (4 kg gibi) alıp kalça kuvvetini hissedememek ya da çok ağır alıp formu bozmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk antrenmandan sonra avuç içlerim su topladı veya acıdı.",
        "solution": "Sapı avucunun derinliğinde değil, parmak köklerinde kanca gibi tut; sıkı kavrama yerine rahat kanca tutuşu sürtünmeyi önler."
      },
      {
        "reason": "Belimde hafif bir yük hissediyorum.",
        "solution": "Swing'de ağırlık aşağı inerken hemen eğilme; ağırlık kasığına değmek üzereyken son anda kalçanı geri kır."
      },
      {
        "reason": "Tek ağırlık kısa sürede sıkıcı olur mu?",
        "solution": "Hayır; tek bir 12 kg kettlebell ile yüzlerce farklı akış kombinasyonu kurabilirsin."
      }
    ]
  },
  "salsa-bachata-dance": {
    "shortDescription": "Latin ritimleriyle sadece adım atmayı değil, müzikle nefes almayı, eşinle sözsüz iletişim kurmayı ve haftanın tüm stresini dans pistinde bırakmayı öğreten sosyal dans kültürü. Hiç dans geçmişin olmasa bile ilk gecede temel adımla piste çıkabilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.55,
      "creativity": 0.65,
      "physical_movement": 0.9,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "Başlangıç tanıtım atölyesi veya sosyal dans gecesi girişi",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Çoğu dans okulu ilk deneme dersini ücretsiz veya düşük ücretli yapar"
        },
        {
          "item": "Kaygan tabanlı rahat spor/gündelik ayakkabı",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdeki tabanı zemine yapışmayan ayakkabını kullan"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Evde 8 Sayılık Salsa ve Bachata Temel Adımı",
      "duration_minutes": 10,
      "materials_needed": "Rahat kıyafet, kaygan tabanlı çorap veya ayakkabı, orta tempolu bir Latin şarkısı",
      "home_alternative": "Kursa gitmeden önce evinin salonunda tek başına çorapla 10 dakikada temel ritmi tamamen öğrenebilirsin.",
      "steps": [
        "Bachata ile başla: 1-2-3 sayarak sağa doğru 3 küçük adım at, 4'te sol ayak ucunu yere hafifçe dokundur (tap) ve kalçanı gevşet; 5-6-7-8 ile sola dön.",
        "Salsa temel adımı için sol ayakla öne 1 adım at (1), sağda ağırlık değiştir (2), solu ortaya çek (3) ve 4'te bekle.",
        "Ardından sağ ayakla geriye adım at (5), solda ağırlık değiştir (6), sağı ortaya çek (7) ve 8'de bekle.",
        "Bu adımları dizlerini kilitlemeden hafif esnek tutarak müzik eşliğinde 3 dakika tekrar et."
      ],
      "success_criterion": "Aşağı bakmadan, adımları 1-2-3 / 5-6-7 ritminde şarkının vuruşuna denk getirebiliyorsun.",
      "expected_outcome": "Herhangi bir Latin müziği duyduğunda otomatik olarak ritme ayak uydurabilmenin verdiği özgüven.",
      "safety_note": "Zemine çok yapışan kalın kauçuk tabanlı koşu ayakkabıları dönüşlerde dizini zorlayabilir; daha düz ve rahat dönen bir ayakkabı seç."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bachata Temel ve Ritim",
        "goal": "4 vuruşlu yan adımı ve kalça esnekliğini kavramak",
        "duration_minutes": 25,
        "activity": "Evde yavaş bir bachata şarkısı açıp sağa-sola 1-2-3-tap adımını durmadan 15 dakika tekrar et."
      },
      {
        "day": 2,
        "title": "Salsa Öne-Arkaya Adım",
        "goal": "Hızlı-hızlı-yavaş ritmine alışmak",
        "duration_minutes": 25,
        "activity": "Salsa temel adımını önce sayarak, sonra müzikle çalış; ağırlığını her adımda tam basmayı hisset."
      },
      {
        "day": 3,
        "title": "Müzik Kulağı ve Sayma",
        "goal": "Şarkıdaki '1' vuruşunu yakalamak",
        "duration_minutes": 20,
        "activity": "3 farklı salsa veya bachata parçası dinleyip elinle sadece 1'den 8'e kadar tempoyu vur."
      },
      {
        "day": 4,
        "title": "İlk Grup Dersi",
        "goal": "Eşli tutuş ve yönlendirme (frame) mantığını görmek",
        "duration_minutes": 60,
        "activity": "Yakındaki bir dans stüdyosunun başlangıç deneme dersine katıl ve eş değişimli çalışmanın rahatlığını yaşa."
      },
      {
        "day": 5,
        "title": "Sağ Dönüş (Right Turn)",
        "goal": "Dönüşte baş dönmesini önlemek",
        "duration_minutes": 20,
        "activity": "Evde 5-6-7 sayılarında kendi etrafında küçük adımlarla tek tur dönmeyi çalış."
      },
      {
        "day": 6,
        "title": "Sosyal Pratik Gecesi",
        "goal": "Öğrendiğin 2 adımı gerçek müzikte uygulamak",
        "duration_minutes": 45,
        "activity": "Okulun pratik saatine kalıp sadece temel adım ve basit dönüşle 3 dans yap; figür ezberlemeye çalışma."
      },
      {
        "day": 7,
        "title": "Dinlenme ve Değerlendirme",
        "goal": "Kafanda yerleşen figürleri sakinleştirmek",
        "duration_minutes": 10,
        "activity": "Baldırlarını esnet ve hoşuna giden 3 parçayı çalma listene kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: salsa ve bachata temel adım başlangıç dersi",
        "url": "https://www.youtube.com/results?search_query=salsa+ve+bachata+temel+ad%C4%B1m+ba%C5%9Flang%C4%B1%C3%A7+dersi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: salsa basic steps beginner timing tutorial",
        "url": "https://www.youtube.com/results?search_query=salsa+basic+steps+beginner+timing+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Salsa (dans)",
        "url": "https://tr.wikipedia.org/wiki/Salsa_(dans)",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Eşinin elini veya omuzunu aşırı sıkıp yönlendirmeyi/takibi zorlaştırmak.",
      "Ritmi kaçırınca durup özür dilemek (müziği yakalayana kadar yerinde basit adım atmaya devam et).",
      "İlk günden karmaşık dönüşler ezberlemeye çalışıp temel adım kalitesini atlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Odun gibiyim, hiç ritim duygum yok.",
        "solution": "Ritim doğuştan bir mucize değil sayma işidir; bachata daha yavaş ve 4/4'lük olduğu için ritim tutmaya başlamak adına harikadır."
      },
      {
        "reason": "Tek başıma gitmeye çekiniyorum.",
        "solution": "Dans sınıflarına insanların %80'i tek gelir ve ders boyunca herkes sürekli eş değiştirir; çok hızlı arkadaşlık kurarsın."
      },
      {
        "reason": "Sosyal gecede kimseyi dansa kaldıramıyorum.",
        "solution": "Aynı kurstan yeni başlayan arkadaşlarınla ders çıkışında kalıp ilk 3 şarkıyı onlarla dans et."
      }
    ]
  },
  "pilates-mat": {
    "shortDescription": "Masa başında kaskatı kesilen omurganı nefes kontrolü ve derin karın kası aktivasyonuyla yeniden hizalarsın. Alet gerektirmeden yerde yaptığın kontrollü hareketler duruşunu ve bel konforunu belirgin şekilde iyileştirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.6,
      "creativity": 0.1,
      "physical_movement": 0.9,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "En az 10-15 mm kalınlığında pilates matı",
          "is_mandatory": true,
          "approx_cost": 600,
          "note": "İnce yoga matları omurga yuvarlama hareketlerinde sırtı acıtır."
        },
        {
          "item": "Orta dirençli pilates bandı ve küçük pilates topu",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Postür açma ve iç bacak hizalamasını destekler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "10 Dakikalık Nötr Omurga ve Köprü (Bridge) Serisi",
      "duration_minutes": 10,
      "materials_needed": "Pilates matı veya kalın bir halı",
      "home_alternative": "Evde kalın bir battaniyeyi ikiye katlayıp halının üzerine sererek yumuşak bir zemin kurabilirsin.",
      "steps": [
        "Sırtüstü uzan, dizlerini bük ve ayak tabanlarını kalça genişliğinde yere bas; belinin altında ince bir karınca geçecek kadar doğal boşluk bırak (nötr omurga).",
        "Burundan nefes al, ağızdan 'ssss' diyerek verirken kaburgalarını içeri topla ve karnını omurgaya doğru hafifçe çek (core aktivasyonu).",
        "Nefes verirken kuyruk sokumundan başlayarak omurlarını inci kolye gibi tek tek yerden kaldırıp omuz köprüsüne (Shoulder Bridge) çık.",
        "Yukarıda kısa bir nefes al, nefes verirken göğüs kafesinden başlayarak omurlarını tek tek yere indir; bunu 8 kontrollü tekrarla bitir."
      ],
      "success_criterion": "Belini küt diye kaldırmak yerine omurlarının teker teker yerden ayrılıp geri indiğini hissetmen.",
      "expected_outcome": "Bel gerginliği hafiflemiş, omuzları geriye açılmış ve daha dik hissedilen bir omurga.",
      "safety_note": "Bel fıtığı, boyun düzleşmesi veya aktif eklem ağrın varsa ters yuvarlanma hareketlerinden kaçınıp fizyoterapist onayı al."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nefes ve Pelvik Eğim",
        "goal": "Kaburga nefesini ve bel boşluğunu tanımak",
        "duration_minutes": 25,
        "activity": "Sırtüstü yatarak 10 dakika yan kaburga nefesi, pelvik saat (pelvis eğme) ve 8 tekrar omuz köprüsü yap."
      },
      {
        "day": 2,
        "title": "Kedi-İnek ve Kürek Kemiği Kontrolü",
        "goal": "Masa başı kamburluğunu çözmek",
        "duration_minutes": 30,
        "activity": "Dört ayak pozisyonunda kedi-inek esnemesi, kol-bacak uzatma (Bird-Dog) ve duvar melekleri çalış."
      },
      {
        "day": 3,
        "title": "Derin Karın Aktivasyonu",
        "goal": "Boynu yormadan merkez bölgeyi uyandırmak",
        "duration_minutes": 35,
        "activity": "Dead Bug, tek bacak uzatma ve modifiye Hundred nefes egzersizlerini yavaş tempoda uygula."
      },
      {
        "day": 4,
        "title": "Aktif Dinlenme ve Torakal Açılım",
        "goal": "Kasların toparlanmasına izin vermek",
        "duration_minutes": 20,
        "activity": "Yan yatışta kitap açma (book opener) ve çocuk pozuyla sırtı yumuşakça esnet."
      },
      {
        "day": 5,
        "title": "Yan Seri ve Kalça Dengesi",
        "goal": "Yürüyüş ve duruşu taşıyan yan kalçayı güçlendirmek",
        "duration_minutes": 40,
        "activity": "Yan yatışta istiridye (clamshell), bacak kaldırma ve yan plank hazırlık serisi yap."
      },
      {
        "day": 6,
        "title": "Sırt Extansörleri ve Kuğu Hazırlığı",
        "goal": "Zayıf üst sırt kaslarını uyandırmak",
        "duration_minutes": 40,
        "activity": "Yüzüstü yatıp göğsü hafifçe kaldıran baby swan, yüzme (swimming) ve kalça sıkma çalış."
      },
      {
        "day": 7,
        "title": "Akıcı Tam Mat Rutini",
        "goal": "Öğrenilen temel hareketleri kesintisiz birleştirmek",
        "duration_minutes": 40,
        "activity": "Nefes, köprü, karın serisi, yan kalça ve sırt esnemesini 40 dakikalık tek akışta uygula."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Klinik mat pilates başlangıç postür",
        "url": "https://www.youtube.com/results?search_query=Klinik+mat+pilates+ba%C5%9Flang%C4%B1%C3%A7+post%C3%BCr",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Beginner clinical mat pilates posture alignment",
        "url": "https://www.youtube.com/results?search_query=Beginner+clinical+mat+pilates+posture+alignment",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Pilates",
        "url": "https://tr.wikipedia.org/wiki/Pilates",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hareketleri hızlı tekrarlarla yapıp ivmeden güç almak; pilateste yavaşlık kas liflerini çalıştırır.",
      "Karın çalışırken nefesi tutmak ve boynu omuzlara doğru sıkmak.",
      "İnce yoga matı üzerinde omurga yuvarlama yapıp bel kemiklerini zedelemek."
    ],
    "quit_reasons": [
      {
        "reason": "Hareketleri yaparken karın yerine sadece boyun veya belimin ağrıması",
        "solution": "Başını yerden kaldırmak zorunda değilsin; başın altında küçük bir katlı havluyla tüm karın serilerini boyun yükü olmadan yapabilirsin."
      },
      {
        "reason": "Terletmediği için işe yaramıyor gibi hissetmek",
        "solution": "Pilates kardiyo değil derin postür antrenmanıdır; 2 hafta sonra aynadaki omuz duruşunu ve bel rahatlığını kıyasla."
      },
      {
        "reason": "Her gün 45 dakika ayırmaya üşenmek",
        "solution": "Sabah kahveni koyduktan sonra 12 dakikalık omurga açma akışıyla başla, süreyi zamanla uzat."
      }
    ]
  },
  "kickboxing-shadow": {
    "shortDescription": "Karşında hayali bir rakip varmış gibi gard alıp yumruk, tekme ve ayak oyunlarını ritme dökersin. Tek bir ekipman veya kum torbası olmadan dakikalar içinde nabzını yükseltip günün stresini terle atarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.6,
      "creativity": 0.3,
      "physical_movement": 1,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "2x2 metrelik boş oda veya park alanı ve spor ayakkabı/çıplak ayak",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Gölge boksu için ekstra hiçbir ekipmana ihtiyacın yok."
        },
        {
          "item": "El bandajı (bilek desteği için)",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Yüksek hızda yumruk atarken bilekleri sabit tutar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 Rauntluk Temel Gard ve 1-2 Kombinasyonu",
      "duration_minutes": 10,
      "materials_needed": "Rahat kıyafet ve bir duvar aynası (isteğe bağlı)",
      "home_alternative": "Salonda koltuklardan iki adım uzaklaş ve ayna ya da pencere yansımasında formunu izle.",
      "steps": [
        "Zayıf ayağını öne, güçlü ayağını arkaya alıp dizlerini hafifçe kır; ellerini çene hizasında tut (boks gardı).",
        "Ön elinle düz yumruk (Jab / 1) atıp hızla çenene geri çek; aynı anda ön ayağınla hafifçe öne kay.",
        "Arka elinle kalçanı ve arka topuğunu çevirerek güçlü düz yumruk (Cross / 2) at ve tekrar garda dön.",
        "2 dakika çalışıp 1 dakika dinlenerek toplam 3 raunt boyunca 1-2 (Jab-Cross) ve sağ-sol adım hareketlerini tekrarla."
      ],
      "success_criterion": "Her yumruktan sonra elinin sarktığı yere değil yeniden çene hizasına dönmesi ve nefesini 'şş-şş' diye vermen.",
      "expected_outcome": "Alnında hafif ter, omuzlarda hoş bir yanma ve zihninde boşalmış bir stres yükü.",
      "safety_note": "Havaya yumruk atarken dirsek eklemini tam kilitleyip (hiper-ekstansiyon) sakatlamamak için yumruğu son milimetrede hafif esnek bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş, Gard ve Jab-Cross",
        "goal": "Dengeli boks duruşu ve düz yumruk mekaniği",
        "duration_minutes": 15,
        "activity": "5 dakika omuz-bilek ısınması ardından 3x2 dakikalık Jab-Cross rauntları yap."
      },
      {
        "day": 2,
        "title": "Ayak Oyunu ve Savunma (Slip)",
        "goal": "Olduğun yerde çakılı kalmadan hareket etmek",
        "duration_minutes": 20,
        "activity": "Öne-arkaya adım atarken yumruk çıkar ve aralara sağa-sola baş kaçırma (slip) ekle."
      },
      {
        "day": 3,
        "title": "Kroşe ve Aparkat Eklemesi",
        "goal": "Vücut rotasyonuyla güç üretmeyi öğrenmek",
        "duration_minutes": 20,
        "activity": "Kalça dönüşüyle yakın mesafe kroşe (hook) ve alttan aparkat çalışıp 1-2-3 kombinasyonuna geç."
      },
      {
        "day": 4,
        "title": "Aktif Toparlanma ve Kalça Açma",
        "goal": "Tekmelere zemin hazırlamak",
        "duration_minutes": 10,
        "activity": "Baldır, kalça fleksörü ve omuz esnetme hareketleriyle eklemleri rahatlat."
      },
      {
        "day": 5,
        "title": "İtme Tekmesi (Teep) ve Alçak Tekme",
        "goal": "Dengeyi bozmadan bacak savurmayı öğrenmek",
        "duration_minutes": 20,
        "activity": "Yumrukların sonuna bel hizasında düz itme tekmesi ve düşük seviyede dairesel tekme ekle."
      },
      {
        "day": 6,
        "title": "Kombo Akışı ve Ritim",
        "goal": "3 dakikalık kesintisiz raunt dayanıklılığı",
        "duration_minutes": 20,
        "activity": "Sevdiğin tempolu bir müzik listesiyle 3x3 dakika serbest gölge kickboks yap."
      },
      {
        "day": 7,
        "title": "Form Kontrolü ve Soğuma",
        "goal": "Haftalık ilerlemeyi görmek",
        "duration_minutes": 15,
        "activity": "1 raundunu telefonla kaydedip gard düşüşlerini kontrol et, ardından uzun bir esneme yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Gölge boksu başlangıç teknikleri",
        "url": "https://www.youtube.com/results?search_query=G%C3%B6lge+boksu+ba%C5%9Flang%C4%B1%C3%A7+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Shadowboxing kickboxing combinations for beginners",
        "url": "https://www.youtube.com/results?search_query=Shadowboxing+kickboxing+combinations+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Gölge boksu",
        "url": "https://en.wikipedia.org/wiki/Shadowboxing",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sadece kollarla iterek yumruk atmak; güç yerden, ayak bileği ve kalça dönüşünden gelir.",
      "Yüksek tekme atmaya çalışıp belini ve arka bacağını ısıtmadan zorlamak.",
      "Nefesini tutmak; her darbede kısa ve keskin nefes vermemek."
    ],
    "quit_reasons": [
      {
        "reason": "Kendi kendine havaya yumruk atmanın garip hissettirmesi",
        "solution": "Karşında hayali bir rakip düşünmek yerine ritim müziği açıp bunu yüksek enerjili bir koordinasyon dansı gibi kurgula."
      },
      {
        "reason": "Omuzların ilk 3 dakikada hemen yanıp düşmesi",
        "solution": "Raunt sürelerini 90 saniyeye düşür ve ellerini sıkmadan gevşek tut, sadece vuruş anında yumruk sık."
      },
      {
        "reason": "Alt komşuya ayak seslerinin gitmesi endişesi",
        "solution": "Zıplamalı adımları çıkarıp parmak ucunda sessiz kaymalarla (pivot) tamamen gürültüsüz çalış."
      }
    ]
  },
  "indoor-cycling-spin": {
    "shortDescription": "Müzik temposuna uyarak direnç ayarını tırmanıştan sprinte çevirdiğin kapalı alan bisiklet antrenmanıdır. Hava durumuna veya trafiğe takılmadan yüksek kalp sağlığı ve bacak dayanıklılığı kazanırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.5,
      "creativity": 0.1,
      "physical_movement": 1,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ayarlanabilir dirençli kondisyon/spinning bisikleti (veya ikinci el)",
          "is_mandatory": true,
          "approx_cost": 4500,
          "note": "Bütçe dostu başlangıç için ikinci el mekanik keçe frenli modeller veya spor salonu denemesi uygundur."
        },
        {
          "item": "Jel sele kılıfı ve ter havlusu",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "İlk haftalardaki sele ağrısını ciddi oranda azaltır."
        },
        {
          "item": "Spor suluğu",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Yoğun terlemede su kaybını anında telafi etmek için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Doğru Sele Ayarı ve 15 Dakikalık Ritim Testi",
      "duration_minutes": 15,
      "materials_needed": "Kondisyon/spinning bisikleti, havlu ve su",
      "home_alternative": "Evde bisiklet almadan önce bir spor salonunda tek günlük girişle veya mahalle parkındaki açık hava kondisyon bisikletinde bu ayarları test edebilirsin.",
      "steps": [
        "Bisikletin yanında dur ve seleyi tam kalça kemiğin hizasına getir; pedala en alt noktada bastığında dizin 25-30 derece hafif bükülü kalmalı.",
        "Gidonu seleyle aynı hizada veya belin hassassa biraz daha yukarıda sabitle; omuzlarını kasmadan kolların hafif bükülü ulaşsın.",
        "Düşük dirençte 5 dakika pedal çevirerek bacaklarını ısıt.",
        "Sevdiğin tempolu 2 şarkı boyunca (yaklaşık 7 dakika) nakaratlarda direnci iki tık artırıp tempo tut, ardından 3 dakika soğuma pedalı çevir."
      ],
      "success_criterion": "Pedal çevirirken kalçanın selede sağa sola sallanmaması ve dizlerinde ağrı olmaması.",
      "expected_outcome": "Vücut ölçüne tam oturmuş bisiklet ayarı ve endorfin salgılatan ilk 15 dakikalık sürüş.",
      "safety_note": "Sıfır dirençte çok hızlı pedal çevirmek diz eklemlerine kontrolsüz yük bindirir; mutlaka hafif bir 'yol tutuş' direnci bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ergonomi ve Sabit Tempo",
        "goal": "Diz dostu sele-gidon yüksekliğini oturtmak",
        "duration_minutes": 25,
        "activity": "Ayarlarını kontrol et, orta-düşük dirençte konuşabileceğin tempoda 25 dakika düz yol sürüşü yap."
      },
      {
        "day": 2,
        "title": "Tepe Tırmanışı (Climb)",
        "goal": "Dirençle bacak gücünü hissetmek",
        "duration_minutes": 30,
        "activity": "5 dakika ısınma sonrası her 3 dakikada bir direnci kademeli artırıp oturarak ağır tırmanış intervali yap."
      },
      {
        "day": 3,
        "title": "Dinlenme ve Esneme",
        "goal": "Üst bacak (quad) gerginliğini dağıtmak",
        "duration_minutes": 15,
        "activity": "Bisiklete binmeden 15 dakika kalça, baldır ve alt sırt esnetmesi yap."
      },
      {
        "day": 4,
        "title": "Müzikle Kadans Oyunu",
        "goal": "Ritim duygunu pedala bağlamak",
        "duration_minutes": 30,
        "activity": "4 şarkılık liste seç; şarkı ritmine göre pedalı hızlandır, kıtalarda nefesini topla."
      },
      {
        "day": 5,
        "title": "Ayakta Sürüşe Geçiş",
        "goal": "Gövde dengesini ve kalça gücünü katmak",
        "duration_minutes": 30,
        "activity": "Yüksek dirençte 30 saniye ayakta tırman, 90 saniye oturarak çevir (5 set)."
      },
      {
        "day": 6,
        "title": "Dayanıklılık Sürüşü",
        "goal": "Sabit kalp atış hızında uzun kalmak",
        "duration_minutes": 35,
        "activity": "Orta dirençte tek bir film bölümü veya podcast eşliğinde 35 dakika akıcı sür."
      },
      {
        "day": 7,
        "title": "Sprint ve Tırmanış Karması",
        "goal": "Haftayı enerjik kapatmak",
        "duration_minutes": 25,
        "activity": "20 saniye hızlı sprint + 40 saniye yavaş çevirme bloklarıyla 25 dakikalık karma sürüş tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Spinning bisiklet sele ayarı ve başlangıç dersi",
        "url": "https://www.youtube.com/results?search_query=Spinning+bisiklet+sele+ayar%C4%B1+ve+ba%C5%9Flang%C4%B1%C3%A7+dersi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Beginner indoor cycling spin workout 20 min",
        "url": "https://www.youtube.com/results?search_query=Beginner+indoor+cycling+spin+workout+20+min",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Kondisyon bisikleti",
        "url": "https://en.wikipedia.org/wiki/Stationary_bicycle",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Seleyi çok alçak ayarlamak; diz kapağına aşırı baskı yapar ve bacak çabuk yorulur.",
      "Gidona tüm vücut ağırlığıyla yaslanıp bilekleri ve omuzları kilitlemek.",
      "Sürüş sonrası soğuma pedalı çevirmeden aniden bisikletten inmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk 3 gün selede oturmanın kalça kemiklerini acıtması",
        "solution": "Bu tamamen normal bir adaptasyon sürecidir; jel sele kılıfı tak ve ilk hafta sürüşleri 20 dakikayı geçme, 10 gün içinde acı kaybolur."
      },
      {
        "reason": "Duvara bakarak pedal çevirmenin sıkıcılaşması",
        "solution": "Bisikleti TV karşısına çek, bisiklet bakış açısı (POV) dağ yolu videoları aç ya da sadece yüksek tempolu müzik listeleri hazırla."
      },
      {
        "reason": "Terden bunalıp nefesin kesilmesi",
        "solution": "Önüne küçük bir masa vantilatörü koy; hava akışı algılanan yorgunluğu yarı yarıya düşürür."
      }
    ]
  },
  "tai-chi-chuan": {
    "shortDescription": "Suyun akışına benzeyen ağır çekim formlarla nefesini, dengeni ve eklemlerini tek bir akışta buluşturursun. Terleten sert idmanlar yerine sinir sistemini yatıştıran hareketli bir meditasyondur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.2,
      "physical_movement": 0.9,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 1,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Düz tabanlı, esnek ve kaymayan bir çift ayakkabı",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Yeri parmak uçlarınla hissetmek için kalın topuklu koşu ayakkabısı yerine ince taban seç."
        },
        {
          "item": "Bol ve hareketi kısıtlamayan pamuklu eşofman",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdeki rahat kıyafetlerinle hemen başlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bulut Gibi Eller (Cloud Hands) ile Ağırlık Aktarımı",
      "duration_minutes": 10,
      "materials_needed": "Düz bir zemin (oda veya bahçe)",
      "home_alternative": "Evde çorapla veya çıplak ayakla halı üzerinde yer kaplamadan hemen deneyebilirsin.",
      "steps": [
        "Ayaklarını omuz genişliğinde aç, dizlerini hafifçe kır ve omuzlarını serbest bırak (Wuji duruşu).",
        "Ağırlığının yüzde 70'ini yavaşça sağ bacağına aktarırken sağ elin göğüs hizasında yüzüne paralel, sol elin bel hizasında daire çizsin.",
        "Gövdeni kasmadan belden hafifçe sola dönerken ağırlığını sol bacağına geçir ve ellerinin yerini akıcı bir yay gibi değiştir (sol yukarı, sağ aşağı).",
        "Bunu soluk alıp verişinle senkronize biçimde 5 dakika boyunca hiç duraklamadan tekrar et."
      ],
      "success_criterion": "Hareket sırasında omuzlarının kulaklarına doğru kalkmaması ve bacağından diğerine geçerken topukların yerden kesilmemesi.",
      "expected_outcome": "Zihni yavaşlamış, bacaklarda hafif bir sıcaklık ve bedende akış hissi.",
      "safety_note": "Dizlerinde ağrı hissedersen dizlerini ayak parmak uçlarının ötesine taşıma; daha yüksek duruşta çalış."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Wuji Duruşu ve Köklenme",
        "goal": "Dik ama gevşek duruşu bedene tanıtmak",
        "duration_minutes": 25,
        "activity": "5 dakika Wuji duruşunda nefes dinle, ardından ayak tabanlarından zemine ağırlık aktarma alıştırması yap."
      },
      {
        "day": 2,
        "title": "Tai Chi Yürüyüşü (Kedi Adımı)",
        "goal": "Ağırlık vermeden boş adımı koymayı öğrenmek",
        "duration_minutes": 30,
        "activity": "Her adımda önce topuğu yere koyup ağırlığı sonra aktararak 20 metre boyunca ultra yavaş yürü."
      },
      {
        "day": 3,
        "title": "Bulut Gibi Eller (Cloud Hands)",
        "goal": "Bel dönüşü ile kol akışını birleştirmek",
        "duration_minutes": 35,
        "activity": "Kollara kuvvet vermeden belin yönlendirdiği Cloud Hands hareketini ayna karşısında 15 dakika akıt."
      },
      {
        "day": 4,
        "title": "Nefes ve Dinlenme",
        "goal": "Akışı zihinde canlandırmak",
        "duration_minutes": 20,
        "activity": "Ayakta durup kolları nefesle açıp kapama (Opening & Closing) egzersiziyle zihni dinlendir."
      },
      {
        "day": 5,
        "title": "Yabani Atın Yelesini Ayırma",
        "goal": "Çapraz kol-bacak koordinasyonu kurmak",
        "duration_minutes": 40,
        "activity": "Hayali bir enerji topu tutma ve çapraz adımla elleri iki yöne açma formunu 10 kez tekrarla."
      },
      {
        "day": 6,
        "title": "Beyaz Turna Kanatlarını Açar",
        "goal": "Tek bacak üzerinde hafiflik ve denge",
        "duration_minutes": 40,
        "activity": "Denge ayağını sabitleyip diğer ayağın parmak ucunu yere dokundurduğun Turna duruşuna geçmeyi çalış."
      },
      {
        "day": 7,
        "title": "3 Hareketli Mini Form Akışı",
        "goal": "Öğrenilen parçaları kesintisiz zincirlemek",
        "duration_minutes": 40,
        "activity": "Başlangıç açılışı, Atın Yelesini Ayırma ve Bulut Gibi Elleri duraksamadan peş peşe uygula."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Tai chi başlangıç temel hareketler",
        "url": "https://www.youtube.com/results?search_query=Tai+chi+ba%C5%9Flang%C4%B1%C3%A7+temel+hareketler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Tai chi 24 form beginner step by step",
        "url": "https://www.youtube.com/results?search_query=Tai+chi+24+form+beginner+step+by+step",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi - Tai Chi Chuan",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20-%20Tai%20Chi%20Chuan%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hareketleri sadece kollarla yapmak; Tai Chi'de tüm hareket merkezden (bel/kalça dönüşünden) doğar.",
      "Dizleri içe doğru bükerek çökmek; diz kapağı her zaman ayak parmak ucunla aynı yöne bakmalı.",
      "İleri hızlanmaya çalışmak; ne kadar yavaş yaparsan denge kasların o kadar derin çalışır."
    ],
    "quit_reasons": [
      {
        "reason": "Formların koreografisini ezberleyemeyip sürekli ekrana bakmak",
        "solution": "24 hareketlik koca formu birden öğrenmeye çalışma; ilk ay sadece 2-3 hareketi döngüye alıp keyfini çıkar."
      },
      {
        "reason": "Çok yavaş olduğu için sıkılmak",
        "solution": "Parkta ağaçların altında sabah saatinde dene; doğa içinde hareket hızın zihnini anında kavrayacaktır."
      },
      {
        "reason": "Bacakların beklenmedik şekilde erken titremesi",
        "solution": "Duruşunu biraz daha dik tut, ağırlığı daha yumuşak aktar ve ilk hafta setleri 10 dakikayla sınırla."
      }
    ]
  },
  "fencing-epee": {
    "shortDescription": "Fiziksel satranç olarak anılan eskrimde refleks, mesafe okuma ve soğukkanlı taktik kurma becerini geliştirirsin. Başlangıçta kılıç bile olmadan evde ayak oyunları ve hayali hamlelerle çevikliğini keskinleştirirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.4,
      "physical_movement": 0.9,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "Yerel eskrim kulübü başlangıç deneme dersi / ekipman kirası",
          "is_mandatory": true,
          "approx_cost": 600,
          "note": "Maske, ceket ve epe güvenliği için ilk aşamada kulüp şarttır"
        },
        {
          "item": "Düz tabanlı spor ayakkabı ve rahat eşofman",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Mevcut spor kıyafetlerin yeterli"
        },
        {
          "item": "Kişisel eskrim eldiveni ve başlangıç maskesi",
          "is_mandatory": false,
          "approx_cost": 1800,
          "note": "Düzenli devam etmeye karar verdiğinde"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "En Garde Duruşu ve Fente (Hamle) Mekaniği",
      "duration_minutes": 10,
      "materials_needed": "Spor ayakkabı, bir parça kağıt veya duvara yapıştırılmış hedef bandı",
      "home_alternative": "Koridorda duvara göz hizanda küçük bir post-it yapıştırıp elinle veya ahşap kaşıkla mesafe ölçümü çalışabilirsin.",
      "steps": [
        "Güçlü ayağını hedefe tam dik (ileri bakar şekilde), arka ayağını ise 90 derece yana açık şekilde L harfi formunda yerleştir ve dizlerini kır (En Garde).",
        "Ön kolunu dirseğin kaburgandan bir karış açıkta kalacak şekilde öne hazır tut, arka kolunu denge için yukarı kıvır.",
        "İleri adım atarken önce ön topuğu koyup sonra arkayı çek; geri giderken önce arka ayak parmak ucunu at.",
        "Hamle (Lunge / Fente) için önce ön kolunu dümdüz uzat, hemen ardından arka bacağını patlayıcı biçimde iterek ön ayağını öne fırlat ve arka topuk yerde kalsın."
      ],
      "success_criterion": "Hamle bittiğinde ön dizinin ayak bileğinin hizasında (dik açıda) kalması ve gövdenin öne devrilmemesi.",
      "expected_outcome": "Üst bacaklarda canlı bir yanma ve eskrimin temel hız-mesafe mantığını kavrama.",
      "safety_note": "Koridorda kaygan çoraplarla asla hamle yapma; mutlaka kaymaz spor ayakkabı giy ve evde gerçek eşyalara veya insanlara karşı sopa savurma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "L Duruşu ve En Garde Dengesi",
        "goal": "Ağırlık merkezini alçak ve dengeli tutmak",
        "duration_minutes": 15,
        "activity": "Ayna önünde En Garde duruşuna geçip her seferinde 30 saniye diz bükülü pozisyonda kal (5 set)."
      },
      {
        "day": 2,
        "title": "Marş ve Retret (İleri-Geri Adımlar)",
        "goal": "Zıplamadan çizgi üzerinde kaymak",
        "duration_minutes": 20,
        "activity": "Koridorda yere koyduğun hayali düz çizgide başın hiç yukarı-aşağı oynamadan 10'arlı ileri ve geri adım serileri yap."
      },
      {
        "day": 3,
        "title": "Önce El, Sonra Ayak: Fente",
        "goal": "Doğru hamle sırasını beyne kazımak",
        "duration_minutes": 20,
        "activity": "Duvara yapıştırdığın kağıt hedefe uzaktan mesafe ölçüp kol uzatma + hamle (lunge) birleşimini 20 kez uygula."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Kalça Esnetme",
        "goal": "İç bacak ve arka bacak kaslarını rahatlatmak",
        "duration_minutes": 10,
        "activity": "Hamleden yorulan kasık ve baldır bölgelerini nazikçe esnet."
      },
      {
        "day": 5,
        "title": "Taktik: Tempo Değiştirme",
        "goal": "Rakibi yanıltan ritim kırışları",
        "duration_minutes": 20,
        "activity": "İki yavaş ileri adımın ardından aniden hızlı bir geri sıçrama veya hamle kombinasyonları çalış."
      },
      {
        "day": 6,
        "title": "El-Göz Refleks Oyunu",
        "goal": "Karar hızını artırmak",
        "duration_minutes": 15,
        "activity": "Bir tenis topunu duvara atıp En Garde duruşunda düşmeden kaparak ayaklarla pozisyon yenile."
      },
      {
        "day": 7,
        "title": "İlk Kulüp veya Maç Analizi",
        "goal": "Gerçek düello mesafesini görmek",
        "duration_minutes": 20,
        "activity": "Olimpik bir Epe maçını izleyip sporcuların ayak mesafelerini ve sabırlı bekleyişlerini gözlemle; yakındaki bir kulübün deneme dersini araştır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Eskrim temel duruş ve ayak çalışması",
        "url": "https://www.youtube.com/results?search_query=Eskrim+temel+duru%C5%9F+ve+ayak+%C3%A7al%C4%B1%C5%9Fmas%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Fencing footwork and lunge tutorial for beginners",
        "url": "https://www.youtube.com/results?search_query=Fencing+footwork+and+lunge+tutorial+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Eskrim",
        "url": "https://tr.wikipedia.org/wiki/Eskrim",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hamle yaparken kolu uzatmadan önce ayakla atılmak; eskrimde kol önce çıkmalıdır.",
      "Arka ayağın hamle sırasında yan dönüp yerde sürüklenmesi; kenarı düz basılı kalmalı.",
      "Geri çekilirken ayakları birbirine çarpıştırmak veya çapraz atmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kendi başıma epe ve maske olmadan nasıl devam edeceğim endişesi",
        "solution": "Ayak oyunlarını 2 hafta evde oturttuktan sonra çoğu spor kulübü yetişkin hobi gruplarına ilk ay ücretsiz veya cüzi kirayla tüm ekipmanı sağlar."
      },
      {
        "reason": "Bacakların sürekli çömelmiş durmaktan yanması",
        "solution": "En Garde duruşunu başlangıçta çok derinleştirme; dizlerin 15-20 derece bükülü olması yeterli."
      },
      {
        "reason": "Karmaşık kuralları anlamakta zorlanmak",
        "solution": "Epe branşında öncelik kuralı yoktur; ilk dokunan puanı alır, anlaması en net branştır."
      }
    ]
  },
  "paddleboarding-sup": {
    "shortDescription": "Suyun üzerinde dev bir sörf tahtasında ayakta durup kürekle süzülürsün. Hem doğayla baş başa huzurlu bir gezi hem de tüm denge ve gövde kaslarını çalıştıran harika bir su sporu sunar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.6,
      "creativity": 0.1,
      "physical_movement": 0.9,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Saatlik SUP kiralama ve can yeleği (satın almadan deneyimlemek için)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Kendi şişme tahtanı almadan önce mutlaka birkaç kez kiralayarak dene."
        },
        {
          "item": "Telefon için su geçirmez bel çantası veya kılıf",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Acil durumlar ve su üstü manzara için."
        },
        {
          "item": "Güneş kremi, şapka ve hızlı kuruyan tişört",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdeki mevcut plaj eşyaların yeterli."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Diz Çöküşten Ayağa Kalkma ve Düz Kürek Çekme",
      "duration_minutes": 15,
      "materials_needed": "Kiralık SUP tahtası, boya göre ayarlanmış kürek, güvenlik tasması (leash) ve can yeleği",
      "home_alternative": "Suya gitmeden önce evde iki ayak omuz genişliğinde yere basıp denge yastığı veya katlı havlu üzerinde kürek çekme duruşu (dizler yumuşak, sırt düz) provası yapabilirsin.",
      "steps": [
        "Güvenlik tasmasını (leash) mutlaka ayak bileğine tak, diz hizasında sığ suya tahtayı it ve önce ortadaki taşıma tutacağının iki yanına diz çök.",
        "Kürek boyunu elin yukarı kalktığında el bileğin küreğin üst tutacağına (T-grip) değecek şekilde ayarla; küreğin eğimli palası öne bakmalı.",
        "Dizlerinin üstünde birkaç dakika kürek çekip tahtanın dengesini hissettikten sonra küreği önüne enlemesine koy ve tek tek ayaklarını ortadaki tutacağın yanına basıp yavaşça doğrul.",
        "Ufka doğru karşıya bakarak (ayaklarına değil) her iki yandan eşit 4'er vuruşla düz ilerle."
      ],
      "success_criterion": "Suya düşsen bile panik yapmadan tahtaya geri tırmanıp en az 5 dakika ayakta düz hat üzerinde ilerleyebilmen.",
      "expected_outcome": "Su yüzeyinin üstünde süzülmenin verdiği özgürlük ve suyun altındaki balıkları ayakta izleme keyfi.",
      "safety_note": "Açık rüzgar (kıyıdan açığa esen rüzgar) varken açılma; güvenlik tasması ve can yeleği olmadan kesinlikle suya çıkma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kuru Zemin ve Ekipman Hazırlığı",
        "goal": "Su korkusunu azaltıp temel mekaniği tanımak",
        "duration_minutes": 20,
        "activity": "Kürek tutuş yönünü, ayak bileği tasması kullanımını ve doğru diz çöküş/kalkış tekniğini evde 10 kez prova et."
      },
      {
        "day": 2,
        "title": "Gövde ve Denge Ön Hazırlığı",
        "goal": "Suda bacak titremesini önlemek",
        "duration_minutes": 20,
        "activity": "Evde tek ayak dengesi, hafif squat ve gövde rotasyonu egzersizleriyle ayak bileklerini güçlendir."
      },
      {
        "day": 3,
        "title": "İlk Suya Giriş: Diz Üstü ve Ayakta Kalkış",
        "goal": "Sakin sabah suyunda tahtaya alışmak",
        "duration_minutes": 40,
        "activity": "Sabah rüzgarsız saatte bir koyda kiralık SUP ile 15 dk diz üstü, 25 dk ayakta kıyı paralelinde süzül."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Hava Durumu Okuma",
        "goal": "Rüzgar ve akıntı takibi öğrenmek",
        "duration_minutes": 15,
        "activity": "Yakındaki su rotaları için rüzgar haritalarını (knot hızı ve yönü) okumayı öğren."
      },
      {
        "day": 5,
        "title": "Dönüş Teknikleri (Sweep Stroke)",
        "goal": "Tahtayı olduğu yerde döndürebilmek",
        "duration_minutes": 35,
        "activity": "Küreği tahtadan biraz uzakta geniş C harfi çizerek çekip 180 derece dönüşleri pratik et."
      },
      {
        "day": 6,
        "title": "Uzun Keşif Küreği",
        "goal": "Sadece kollarla değil karın-sırt ile çekmek",
        "duration_minutes": 40,
        "activity": "Kıyı şeridini takip eden sakin bir koy turu yap; ara verip tahta üstünde oturarak manzarayı izle."
      },
      {
        "day": 7,
        "title": "Gün Doğumu veya Gün Batımı Sürüşü",
        "goal": "Haftayı suyun en dingin anıyla taçlandırmak",
        "duration_minutes": 30,
        "activity": "Suyun ayna gibi olduğu erken veya geç saatte kısa, meditatif bir çıkış gerçekleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: SUP paddle board nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=SUP+paddle+board+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Stand up paddleboarding beginner tips technique",
        "url": "https://www.youtube.com/results?search_query=Stand+up+paddleboarding+beginner+tips+technique",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Stand up paddleboarding",
        "url": "https://en.wikipedia.org/wiki/Standup_paddleboarding",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Küreği ters tutmak (açılı ucu kendine bakacak şekilde tutarsan su itişi zayıflar ve tahta yalpalamaya başlar).",
      "Ayağa kalkarken ayaklarına bakmak; bakışların suyun ilerisinde ufukta olmalı.",
      "Dalgalı ve rüzgarlı öğleden sonra saatlerinde acemi olarak suya çıkmak."
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli suya düşerim korkusuyla ayağa kalkamamak",
        "solution": "Diz çökerek kürek çekmek de tamamen geçerli bir SUP şeklidir; ilk gün hiç ayağa kalkmadan keyfini çıkar."
      },
      {
        "reason": "Kendi tahtam yok, her seferinde satın almak çok pahalı",
        "solution": "Şişme tahtalar bagaja sığsa da sezon başında acele etme; ilk yaz sadece kiralayarak su tutkun kalıcı mı test et."
      },
      {
        "reason": "Ayak tabanlarının kısa sürede kramp girmesi",
        "solution": "Ayak parmaklarınla tahtayı pençelemeye çalışma; dizlerini hafif yumuşat ve parmaklarını gevşek bırak."
      }
    ]
  },
  "parkour-freerunning": {
    "shortDescription": "Şehrin merdivenlerini, alçak duvarlarını ve banklarını sadece kendi vücut kontrolünle aşılacak bir oyun alanına dönüştürürsün. Akrobasi şovlarından önce güvenli düşüş, sessiz iniş ve beden farkındalığı öğrenirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.7,
      "physical_movement": 1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.2,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Esnek ve yer tutuşu iyi olan bir çift koşu/antrenman ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 850,
          "note": "Sert tabanlı günlük ayakkabılar diz ve bilek şokunu ememez."
        },
        {
          "item": "Bileklik veya dizlik (çim/yumuşak alan dışı pratik için)",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Takla ve sıyrıklara karşı önlem."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sessiz Kedi İnişi (Silent Landing) & Denge Yürüyüşü",
      "duration_minutes": 10,
      "materials_needed": "Spor ayakkabı, parktaki alçak bir kaldırım veya bank",
      "home_alternative": "Evde kalın bir halı üzerinde alçak bir basamaktan inerken ayak sesini sıfıra indirmeye çalışarak hemen deneyebilirsin.",
      "steps": [
        "Yaklaşık 30-40 cm yüksekliğinde sağlam bir kaldırım kenarına veya park bordürüne çık.",
        "Yere doğru adım atıp zıplarken gövdeni dik tut; topukların yere değmeden sadece ayak taraklarının (parmak ucu arkası) üstüne in.",
        "İner inmez dizlerini derin bir şekilde bükerek sesi tamamen yut (kedi gibi ses çıkarmadan in) ve ellerini denge için öne uzat.",
        "Ardından parktaki yere sıfır bir bordür çizgisinin üstünde düşmeden 10 metre boyunca ileri ve geri yürü; bu iki hareketi 5 set tekrarla."
      ],
      "success_criterion": "Yere indiğinde neredeyse hiç 'küt' sesi çıkmaması ve dizlerinin içe doğru bükülmemesi.",
      "expected_outcome": "Eklemlere binen yükü emmeyi öğrenmiş güvenli bir iniş refleksi.",
      "safety_note": "Islak, yosunlu veya gevşek taşlarda asla zıplama; yükseklikten atlamak yerine önce yer seviyesinde iniş mekaniğini kusursuzlaştır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sessiz İniş (Precision Landing)",
        "goal": "Diz ve bilekleri şoktan korumayı öğrenmek",
        "duration_minutes": 30,
        "activity": "10 dakika eklem ısıtma, ardından yer seviyesinde küçük ileri sıçramalarda tamamen sessiz parmak ucu inişleri çalış."
      },
      {
        "day": 2,
        "title": "Dört Ayak Yürüyüşü (Quadrupedal Movement)",
        "goal": "Tüm vücut koordinasyonu ve el bileği gücü",
        "duration_minutes": 35,
        "activity": "Çim alanda dizleri yere değdirmeden örümcek/ayı yürüyüşüyle 20 metrelik parkurlar geç."
      },
      {
        "day": 3,
        "title": "Çim Üzerinde Parkur Taklası (PK Roll)",
        "goal": "İleri momentumu omuz üzerinden zararsızca dağıtmak",
        "duration_minutes": 40,
        "activity": "Düzgün çimde diz çökerek başını kenara çekip omuzdan çapraz kalçaya doğru yuvarlanma alıştırması yap (asla omurga üstünden yuvarlanma)."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Bilek/Ayak Mobilitesi",
        "goal": "Eklemlerin güçlenmesine zaman tanımak",
        "duration_minutes": 20,
        "activity": "El bileği esnetmeleri, baldır esnetme ve hafif yürüyüşle toparlan."
      },
      {
        "day": 5,
        "title": "Güvenlik Geçişi (Safety Vault)",
        "goal": "Alçak engeli tek elle zarifçe aşmak",
        "duration_minutes": 40,
        "activity": "Bel hizasının altındaki sağlam bir park bankına bir elini ve aynı taraf ayağını koyup diğer bacağı aradan geçirerek karşıya geç."
      },
      {
        "day": 6,
        "title": "Hassas Sıçrama (Precision Jump)",
        "goal": "Hedeflenen küçük noktaya tam konmak",
        "duration_minutes": 40,
        "activity": "Yere çizdiğin veya seçtiğin taş hedeflere çift ayakla sıçrayıp 3 saniye kıpırdamadan dengede kal."
      },
      {
        "day": 7,
        "title": "Mini Akış Parkuru",
        "goal": "Öğrenilen 3 temel hareketi birleştirmek",
        "duration_minutes": 35,
        "activity": "Park içinde bordür dengesi, alçak engel geçişi ve çimde sessiz inişi tek kesintisiz hatta akıt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Parkur başlangıç temel hareketleri güvenli iniş",
        "url": "https://www.youtube.com/results?search_query=Parkur+ba%C5%9Flang%C4%B1%C3%A7+temel+hareketleri+g%C3%BCvenli+ini%C5%9F",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Parkour beginner basics landing roll vault",
        "url": "https://www.youtube.com/results?search_query=Parkour+beginner+basics+landing+roll+vault",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi - Parkur",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20-%20Parkur%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Videolarda görülen yüksek çatılara ve tehlikeli atlayışlara ilk aydan özenmek; parkur yerde başlar.",
      "İnişlerde topukları sertçe yere çarpmak; topuk inişi omurga ve dizlere direkt şok verir.",
      "İleri taklada kafayı öne eğip ense/omurga üstüne yuvarlanmak (omuzdan çapraz yuvarlanılmalı)."
    ],
    "quit_reasons": [
      {
        "reason": "Çevredeki insanların garip bakmasından çekinmek",
        "solution": "Sabah erken saatlerde sakin parkları seç ya da duvar barları ve çim alanlarda antrenman yaparak başla."
      },
      {
        "reason": "Sürekli düşme veya bilek burkma korkusu",
        "solution": "Her zaman ayaklarının yerden 30 cm'den fazla kalkmadığı, zeminin yumuşak olduğu tekrarlara odaklan; korku güvenle yer değiştirir."
      },
      {
        "reason": "El ve avuç içi derisinin tahriş olması",
        "solution": "Bütün ağırlığını duvarlara sürtmek yerine temiz tutuşlar yap ve ellerini sabunlayıp nemlendir."
      }
    ]
  },
  "hula-hooping-flow": {
    "shortDescription": "Çocukluk oyuncağı sandığın çemberi belinde, kollarında ve omuzlarında müzik eşliğinde döndürerek akıcı bir dansa çevirirsin. Farkına bile varmadan karın kaslarını çalıştırıp yüzünü güldüren bir ritim sanatıdır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.5,
      "creativity": 0.7,
      "physical_movement": 0.9,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yetişkin dans/flow çemberi (HDPE/PE, 95–105 cm)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Çocuk çemberleri belde dönmez; yetişkin çapı gerekir"
        },
        {
          "item": "Açık park veya geniş oda alanı",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Ücretsiz kullanım alanı"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Adım Duruşuyla 30 Saniye Kesintisiz Bel Çevirme",
      "duration_minutes": 10,
      "materials_needed": "Geniş çaplı bir çember (yere koyduğunda göbek deliğine kadar gelen boyda)",
      "home_alternative": "Eğer elinde sadece küçük bir çocuk çemberi varsa bel yerine tek elinle avuç çevirme (hand spin) ve kol geçişi figürleriyle başlayabilirsin.",
      "steps": [
        "Ayaklarını yan yana değil, biri önde biri arkada (yürüyüş duruşunda) aç; bu denge sağlar.",
        "Çemberi belinin arkasına yasla, yere tam paralel tut ve güçlü bir ivmeyle düz şekilde döndürerek bırak.",
        "Kalçanı daire çizerek değil, sadece öne-arkaya veya sağa-sola hafifçe iterek ritim ver.",
        "Çember aşağı kaymaya başlarsa dizlerini hafifçe kırıp hemen hızlıca aynı yönde kalça itişini hızlandırarak yukarı çıkar."
      ],
      "success_criterion": "Çemberi yere düşürmeden en az 20-30 saniye belinde tutabilmen.",
      "expected_outcome": "İlk dakikadaki düşüşlerin ardından ritmi yakalayıp yüzünde gülümseme bırakan akış anı.",
      "safety_note": "Sert plastik veya aşırı ağır masaj çıkıntılı çemberler ilk günlerde bel çevresinde morluk yapabilir; düz yüzeyli akış çemberi kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Çemberin İvmesi",
        "goal": "Dairesel sallanma yerine düz itişi çözmek",
        "duration_minutes": 15,
        "activity": "Öne-arkaya adım duruşunda çemberi belinde 20'şer saniye döndürüp durdurmayı dene."
      },
      {
        "day": 2,
        "title": "Çemberi Kurtarma ve Dönüş",
        "goal": "Düşen çemberi tekrar yukarı çıkarmak",
        "duration_minutes": 20,
        "activity": "Çemberle birlikte kendi eksenin etrafında çemberin döndüğü yöne doğru dönerek dönüş süreni ikiye katla."
      },
      {
        "day": 3,
        "title": "El ve Kol Akışına Geçiş (Lasso)",
        "goal": "Çemberi belden alıp havada çevirmek",
        "duration_minutes": 20,
        "activity": "Çemberi tek elinle başının üstünde kement gibi (lasso) döndürüp diğer eline aktar."
      },
      {
        "day": 4,
        "title": "Müzik Dinleme ve İzolasyon",
        "goal": "Görsel illüzyon hareketi tanımak",
        "duration_minutes": 15,
        "activity": "Çemberi önüne dik tutup iki elinle çerçevesinden kaydırarak havada sabit duruyormuş gibi (isolation) hareket ettir."
      },
      {
        "day": 5,
        "title": "Zayıf Yönünü Çalıştırma",
        "goal": "Bedenin iki tarafını dengelemek",
        "duration_minutes": 20,
        "activity": "Hep sağa çeviriyorsan bugün sadece ters yöne (sola) bel ve kol dönüşü çalış."
      },
      {
        "day": 6,
        "title": "Belden Kola Çıkarma (Lift)",
        "goal": "İki figürü kesintisiz bağlamak",
        "duration_minutes": 20,
        "activity": "Belde dönerken iki elini çemberin içine sokup avuçlarınla yukarı iterek Lasso pozisyonuna geç."
      },
      {
        "day": 7,
        "title": "Bir Şarkılık Serbest Akış",
        "goal": "Kuralsız, keyifli bir mini koreografi",
        "duration_minutes": 15,
        "activity": "En sevdiğin 3 dakikalık şarkıyı aç ve 3 kez tekrarlayıp düşürdüğün yerde gülerek yeniden yakala."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Hula hoop dans hareketleri başlangıç",
        "url": "https://www.youtube.com/results?search_query=Hula+hoop+dans+hareketleri+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Hula hooping flow tricks for beginners",
        "url": "https://www.youtube.com/results?search_query=Hula+hooping+flow+tricks+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi - Hulahop",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20-%20Hulahop%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Oyuncakçıdan küçük boy çocuk çemberi alıp belde döndürmeye çalışmak; çap küçüldükçe çevirmek katbekat zorlaşır.",
      "Kalçayla büyük daireler çizmek; aslında hızlı ve küçük öne-arkaya itiş gerekir.",
      "Çemberi atarken eğri fırlatmak; başlangıç açısı yamuksa çember birkaç turda yere düşer."
    ],
    "quit_reasons": [
      {
        "reason": "Ne yaparsam yapayım 5 saniyede yere düşüyor",
        "solution": "Sorun sende değil büyük ihtimalle çemberin küçük veya çok hafif olmasında; çapını göbek hizana çıkardığında anında döndüğünü göreceksin."
      },
      {
        "reason": "Evde lambalara ve eşyalara çarpma tedirginliği",
        "solution": "Yüksek tavanlı salon ortasını seç ya da akşamüstü parka çıkıp çimenlerde özgürce dön."
      },
      {
        "reason": "Bel çevresinde hafif hassasiyet oluşması",
        "solution": "Süreleri kısa tut, ince bir tişört üstüne çalış ve belin dinlenirken el-kol akış figürlerine geç."
      }
    ]
  },
  "dogaclama-tiyatro": {
    "shortDescription": "Önceden yazılmış bir metin olmadan partnerinin sunduğu fikri 'Evet, ve...' diyerek sahnede anlık bir hikâyeye dönüştürürsün. Hata yapma korkusunu kırıp hızlı düşünme, dinleme ve yaratıcı espri refleksini geliştirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.95,
      "physical_movement": 0.7,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 1
    },
    "budget_fix": {
      "monthly_recurring_min": 1600,
      "starter_kit": [
        {
          "item": "Rahat Hareket Kıyafeti ve Spor Ayakkabı",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Dolabındaki rahat bir eşofman ve tişört sahne egzersizleri için yeterlidir."
        },
        {
          "item": "Doğaçlama Tiyatro Tanışma Atölyesi Katılımı",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Şehirdeki tiyatro topluluklarının tek günlük başlangıç atölyesi ortalama ücreti."
        },
        {
          "item": "Cep Boyu Gözlem Not Defteri",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "Atölye dışında sokakta yakaladığın ilginç karakter özelliklerini not etmek için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Evet, ve... ile tek dakikalık doğaçlama sahne kurulumu",
      "duration_minutes": 15,
      "materials_needed": "Boş bir oda alanı ve varsa bir partner (yoksa iki farklı şapka/nesne).",
      "home_alternative": "Evde tek başınaysan masaya iki ayrı sandalye koy; her sandalyeye oturduğunda farklı bir karakter olup diğerinin cümlesini 'Evet, ve...' ile büyüt.",
      "steps": [
        "Ortamda bir yer seç ve bedenini rahatlatmak için omuzlarını gevşetip derin bir nefes al.",
        "İlk cümleyi kuran kişi olarak yer ve ilişki belirten basit bir gerçek kur (Örn: 'Bu asansör tam 40 dakikadır burada duruyor').",
        "Karşı karakterin rolüne geç ve önceki cümleyi reddetmeden 'Evet, ve...' diyerek yeni bir detay ekle (Örn: 'Evet, ve çantamdaki dondurmalar erimeye başladı').",
        "Üçüncü turda hayali bir obje hareketi (pantomim) ekleyerek ellerinle o dondurma kutusunu açmaya çalış.",
        "En az 6 karşılıklı cümle kurduktan sonra sahneyi net bir karar cümlesiyle sonlandır."
      ],
      "success_criterion": "Hiç 'Hayır, öyle değil' demeden birbirini besleyen en az 6 cümlelik tutarlı bir sahne tamamlayabiliyorsun.",
      "expected_outcome": "Akıcı, şaşırtıcı ve enerjik bir anlık diyalog sahnesi.",
      "safety_note": "Fiziksel sahne egzersizlerinde alanı kontrol et; kaygan zeminlerde çorap yerine tabanı tutan spor ayakkabı giy ve partnerinle fiziksel sınırları zorlama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "'Evet, ve...' kuralını yaşa",
        "goal": "Fikir engellemeyi (bloklamayı) bırak.",
        "duration_minutes": 15,
        "activity": "Gün içindeki sıradan bir cümleyi seçip zihninde veya bir arkadaşınla 'Evet, ve...' diyerek 5 adım ilerlet."
      },
      {
        "day": 2,
        "title": "Obje çalışması (Space Work)",
        "goal": "Olmayan nesneye ağırlık ve hacim kazandır.",
        "duration_minutes": 15,
        "activity": "Ayna karşısında hayali bir fincan, ağır bir kova ve iğne-iplik kullanarak üç günlük eylemi sessizce canlandır."
      },
      {
        "day": 3,
        "title": "Bir kelimelik hikâye",
        "goal": "Planlamadan akışa güven.",
        "duration_minutes": 15,
        "activity": "Kendi kendine veya partnerle her seferinde tek cümle söyleyerek 1 dakikalık saçma ama tutarlı bir masal anlat."
      },
      {
        "day": 4,
        "title": "Beden ve ses karakterleri",
        "goal": "Yürüyüş ve ses tonundan karakter yarat.",
        "duration_minutes": 15,
        "activity": "Odada önce topuklarına, sonra parmak uçlarına basarak yürü ve her yürüyüş şekline uygun bir ses tonuyla kendini tanıt."
      },
      {
        "day": 5,
        "title": "Duygu geçişi oyunu",
        "goal": "Aynı cümleyi farklı duygularla oyna.",
        "duration_minutes": 15,
        "activity": "'Anahtarımı yine evde unutmuşum' cümlesini sırayla çok neşeli, çok korkmuş ve aşırı gururlu bir tonda canlandır."
      },
      {
        "day": 6,
        "title": "Hızlı çağrışım ısınması",
        "goal": "Sansür mekanizmasını kapat.",
        "duration_minutes": 15,
        "activity": "Odadaki nesnelere bakıp her nesneye gerçek adı dışında rastgele ilk aklına gelen ismi vererek 60 saniye say."
      },
      {
        "day": 7,
        "title": "Atölye veya ilk grup oyunu",
        "goal": "Öğrendiklerini gerçek bir grupla dene.",
        "duration_minutes": 30,
        "activity": "Yakınındaki bir doğaçlama tiyatro tanışma atölyesine katıl ya da iki arkadaşınla 3 kişilik bir 'Don ve Değiştir' oyunu oyna."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: doğaçlama tiyatro teknikleri evet ve oyunu",
        "url": "https://www.youtube.com/results?search_query=do%C4%9Fa%C3%A7lama+tiyatro+teknikleri+evet+ve+oyunu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: improv theater beginner games yes and",
        "url": "https://www.youtube.com/results?search_query=improv+theater+beginner+games+yes+and",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Partnerin kurduğu fikri reddedip ('Hayır, biz uzayda değiliz') sahneyi tıkamak.",
      "Sürekli komik espri bulmaya çalışıp beden dili ve dinlemeyi unutmak.",
      "Soru üstüne soru sorarak sahneyi kurma yükünü tamamen karşı tarafa yıkmak."
    ],
    "quit_reasons": [
      {
        "reason": "Sahnede aklıma hiçbir fikir gelmiyor, donuyorum.",
        "solution": "Fikir üretmeye çalışma; karşındakinin son kelimesini veya duruşunu sadece fiziksel olarak taklit edip bir cümleyle yanıtla."
      },
      {
        "reason": "İnsanların önünde saçmalamaktan utanıyorum.",
        "solution": "Başlangıç atölyelerinde herkes aynı çekingenlikle başlar; ilk 15 dakikalık ısınma oyunları bu gerginliği hızla eritir."
      },
      {
        "reason": "Grup saatleri programıma uymuyor.",
        "solution": "Haftalık düzenli kurs yerine tek seferlik akşamüstü 'improv jam' buluşmalarına katılabilirsin."
      }
    ]
  },
  "koro-sarkiciligi": {
    "shortDescription": "Onlarca farklı sesin aynı anda tek bir armonide buluştuğu anı kendi nefesinle hissedersin. İlk provada bile sesini topluluğun içine güvenle bırakmanın rahatlığını yaşarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.6,
      "physical_movement": 0.45,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Siyah nota klasörü (telli veya poşet dosyalı)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Provalarda ve sahnede notaları dağılmadan tutmak için."
        },
        {
          "item": "Kurşun kalem ve yumuşak silgi",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Şefin söylediği nefes yerlerini ve vurgu işaretlerini notaya işlemek için."
        },
        {
          "item": "Özel koro katılım aidatı (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 400,
          "note": "Belediye ve kültür merkezi korolarının çoğu ücretsizdir; bağımsız korolarda aylık küçük bir salon payı olabilir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Diyafram nefesiyle tek seste uzun tını çalış",
      "duration_minutes": 15,
      "materials_needed": "Bir bardak ılık su ve sessiz bir oda köşesi.",
      "home_alternative": "Koro provasına gitmeden önce evde bildiğin sade bir türkünün veya şarkının nakaratını tek nefeste, rahat bir ses tonuyla mırıldan.",
      "steps": [
        "Ayakta veya sandalyede omurganı dikleştirip çeneni yere paralel tut.",
        "Bir elini karnının üstüne koy ve omuzlarını kaldırmadan 4 saniye nefes al.",
        "Dudaklarını hafifçe aralayarak 'mmm' uğultusuyla boğazını zorlamadan tını çıkar.",
        "Aynı sesi rahatça çıkarabildiğin orta bir perdede 'laaa' hecesiyle 8 saniye sabit tut.",
        "Sesi kesmeden bir yudum su iç ve aynı cümleyi bir tık daha yumuşak hacimde tekrarla."
      ],
      "success_criterion": "Boğazında yanma veya sıkışma hissetmeden 8 saniye boyunca titreşmeyen sabit bir ses tutabildin.",
      "expected_outcome": "İlk koro provasında sesini nasıl kontrol edeceğine dair temel nefes ve tını farkındalığı.",
      "safety_note": "Ses tellerin yorulduğunda veya boğazın kuruduğunda yüksek sesle zorlama; ılık su içip çalışmayı sonlandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nefes ve tınıyı tanı",
        "goal": "Diyafram desteğini hisset",
        "duration_minutes": 20,
        "activity": "İlk deneme rehberindeki nefes ve 'mmm' uğultusu egzersizlerini uygula, sesinin rahat ettiği aralığı fark et."
      },
      {
        "day": 2,
        "title": "Sesini kulakla eşleştir",
        "goal": "Orta sesleri temiz tut",
        "duration_minutes": 20,
        "activity": "Sevdiğin sade bir şarkının tek bir kıtasını önce mırıldanarak, sonra sözleriyle eşit ses şiddetinde söyle."
      },
      {
        "day": 3,
        "title": "Koro seçimi ve araştırma",
        "goal": "Yakınındaki koroları listele",
        "duration_minutes": 25,
        "activity": "İlçendeki belediye, kültür merkezi veya amatör polifonik koroların prova günlerini ve başvuru koşullarını not al."
      },
      {
        "day": 4,
        "title": "İki sesli uyum pratiği",
        "goal": "Başka sesi dinlerken kendi çizgini koru",
        "duration_minutes": 20,
        "activity": "Çok sesli bir koro kaydını dinlerken yalnızca bas veya soprano gibi tek bir ses grubunu seçip baştan sona takip et."
      },
      {
        "day": 5,
        "title": "Diksiyon ve artikülasyon",
        "goal": "Sözleri boğmadan anlaşılır söyle",
        "duration_minutes": 20,
        "activity": "Seçtiğin parçanın sözlerini önce abartılı dudak hareketleriyle sessizce oku, ardından melodisiyle birleştir."
      },
      {
        "day": 6,
        "title": "İlk deneme provası",
        "goal": "Topluluk içinde sesini bırak",
        "duration_minutes": 60,
        "activity": "Seçtiğin koronun tanışma provasına katıl ya da evde tam bir prova süresi boyunca 4–5 parçayı ayakta durarak seslendir."
      },
      {
        "day": 7,
        "title": "Haftalık değerlendirme",
        "goal": "Gelişim notunu çıkar",
        "duration_minutes": 15,
        "activity": "Provada zorlandığın ritim veya nefes geçişlerini klasörüne kurşun kalemle işaretle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için şan diyafram nefesi koro",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+%C5%9Fan+diyafram+nefesi+koro",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: choir singing vocal warmup tips for beginners",
        "url": "https://www.youtube.com/results?search_query=choir+singing+vocal+warmup+tips+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topluluğu bastıracak kadar yüksek sesle söylemeye çalışmak",
      "Nefes alırken omuzları yukarı çekip göğsü sıkıştırmak",
      "Şefin el işaretlerine bakmadan yalnızca nota kâğıdına gömülmek"
    ],
    "quit_reasons": [
      {
        "reason": "Sesimin güzel olmadığını düşünüp çekiniyorum.",
        "solution": "Koro solistlik değil uyum işidir; ilk haftalarda sesini yarım tonda tutup yanındaki sese karışarak başla."
      },
      {
        "reason": "Nota bilmediğim için geri kalıyorum.",
        "solution": "Şefin çalıştırdığı bölümlerde kulaktan ezberlediğin yerlere kalemle yukarı/aşağı ok işaretleri çiz."
      },
      {
        "reason": "Provalar iş çıkışı yorucu geliyor.",
        "solution": "Prova öncesi 10 dakika sessizce oturup su içerek zihnini günün temposundan ayır."
      }
    ]
  },
  "amator-tiyatro": {
    "shortDescription": "Bir karakterin ayakkabısını giyip sahnede başka bir hayatın duygusunu bedeninle ve sesinle taşırsın. Her prova, oyunculuk kadar dinlemeyi ve anın içinde kalmayı öğretir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.7,
      "creativity": 0.9,
      "physical_movement": 0.7,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.35,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kısa oyun metni veya monolog çıktısı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Replikleri elinde rahat tutmak ve üzerine sahne yönü notları yazmak için."
        },
        {
          "item": "Fosforlu kalem ve kurşun kalem",
          "is_mandatory": true,
          "approx_cost": 70,
          "note": "Kendi karakterinin cümlelerini ve duraklama noktalarını işaretlemek için."
        },
        {
          "item": "Rahat prova kıyafeti ve düz taban ayakkabı (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdeki esnek eşofman ve spor ayakkabı beden çalışmaları için fazlasıyla yeterlidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç farklı amaçla tek cümle oyna",
      "duration_minutes": 20,
      "materials_needed": "Kısa bir diyalog veya tek cümlelik not kâğıdı ve rahat hareket alanı.",
      "home_alternative": "Evde tek başına aynaya bakmadan, odanın diğer ucundaki hayali bir partnerle konuşuyormuş gibi çalış.",
      "steps": [
        "Odanın içinde 2 dakika boyunca farklı hızlarda yürüyüp kollarını ve çeneni gevşet.",
        "'Anahtarları masanın üstüne bıraktım' gibi günlük bir cümleyi kâğıda yaz.",
        "Bu cümleyi karşıdakini ikna etmeye çalışarak, odanın karşı köşesine duyuracak netlikte söyle.",
        "Ardından aynı cümleyi karşındakinden bir şeyi saklıyormuş gibi gergin ve yavaş bir tempoyla tekrarla.",
        "Her iki denemede beden duruşunun ve ellerinin nasıl kendiliğinden değiştiğini gözlemle."
      ],
      "success_criterion": "Aynı cümleyi üç farklı niyetle söylerken ses tonun ve beden duruşun belirgin biçimde değişti.",
      "expected_outcome": "Ezberden önce niyet ve aksiyon odaklı oyunculuk mantığını deneyimlemiş oldun.",
      "safety_note": "Fiziksel ısınmada ani boyun ve bel dönüşlerinden kaçın; mekânda takılacak kablo veya halı kenarı bırakma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Beden ve niyet ısınması",
        "goal": "Tek cümlede niyet değiştir",
        "duration_minutes": 25,
        "activity": "İlk deneme rehberindeki yürüyüş ve üç farklı amaçla cümle okuma çalışmasını uygula."
      },
      {
        "day": 2,
        "title": "Diksiyon ve nefes akışı",
        "goal": "Sesini karşı duvara ulaştır",
        "duration_minutes": 25,
        "activity": "5 dakika tekerleme çalıştıktan sonra sevdiğin bir oyundan yarım sayfalık metni bağırmadan ama net bir hacimle oku."
      },
      {
        "day": 3,
        "title": "Gözlem ve karakter yürüyüşü",
        "goal": "Farklı bir beden ritmi dene",
        "duration_minutes": 30,
        "activity": "Gün içinde gözlemlediğin bir insanın yürüyüş temposunu ve el hareketlerini evde 10 dakika taklit ederek hareket et."
      },
      {
        "day": 4,
        "title": "Metin çözümleme",
        "goal": "Karakterinin amacını bul",
        "duration_minutes": 30,
        "activity": "Seçtiğin 1 dakikalık monoloğu oku; karakterin karşısındakinden tam olarak ne istediğini tek cümleyle kenara not et."
      },
      {
        "day": 5,
        "title": "Nesneyle doğaçlama",
        "goal": "Sahnede ellerini doğal kullan",
        "duration_minutes": 25,
        "activity": "Monoloğu oynarken eline bir fincan veya anahtarlık al; replikleri gerçek bir iş yaparken söylemeye çalış."
      },
      {
        "day": 6,
        "title": "Topluluk veya atölye provası",
        "goal": "Partner dinlemeyi deneyimle",
        "duration_minutes": 70,
        "activity": "Bir amatör tiyatro topluluğunun açık provasına katıl ya da evde bir arkadaşınla kısa bir 2 kişilik sahneyi canlandır."
      },
      {
        "day": 7,
        "title": "Sahne notları ve toparlama",
        "goal": "Güçlü ve geliştirilecek yönleri yaz",
        "duration_minutes": 30,
        "activity": "Monoloğu baştan sona akıcı biçimde oyna ve bir sonraki hafta odaklanacağın tek bir hedefi defterine yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: temel tiyatro oyunculuk doğaçlama egzersizleri",
        "url": "https://www.youtube.com/results?search_query=temel+tiyatro+oyunculuk+do%C4%9Fa%C3%A7lama+egzersizleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner acting exercises stage presence",
        "url": "https://www.youtube.com/results?search_query=beginner+acting+exercises+stage+presence",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sahnede karşındaki oyuncuyu dinlemek yerine yalnızca kendi sıranı beklemek",
      "Duyguyu göstermek için aşırı yapay el kol hareketleri ve yüksek bağırma kullanmak",
      "Replikleri tekdüze bir melodiyle ezberleyip anlamdan kopmak"
    ],
    "quit_reasons": [
      {
        "reason": "Sahnede donup kalmaktan korkuyorum.",
        "solution": "Metni harfi harfine ezberlemek yerine sahnede yapacağın fiziksel bir eyleme (örneğin masa toplamak) odaklan."
      },
      {
        "reason": "Provalar çok zaman alıyor.",
        "solution": "Tam uzunlukta oyun yerine tek perdelik kısa skeç çalışan topluluklarla başla."
      },
      {
        "reason": "Kendimi izlerken veya dinlerken utanıyorum.",
        "solution": "İlk birkaç hafta kendini değerlendirmeyi bırakıp yalnızca sahne içi oyun kurallarına odaklan."
      }
    ]
  },
  "stand-up-komedi": {
    "shortDescription": "Günlük hayatın küçük garipliklerini keskin bir bakış açısıyla yakalayıp mikrofonda zamanlamalı şakalara dönüştürürsün. Bir cümlenin salonda kahkahaya döndüğü o saniye bambaşka bir özgüven verir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.95,
      "physical_movement": 0.35,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Cep boyu şaka ve gözlem defteri",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Toplu taşımada veya işte aklına gelen komik tespitleri sıcağı sıcağına yazmak için."
        },
        {
          "item": "Akıcı yazan jel veya tükenmez kalem",
          "is_mandatory": true,
          "approx_cost": 40,
          "note": "Sahneye çıkmadan önce set listeni kartlara büyük puntolarla yazmak için."
        },
        {
          "item": "Açık mikrofon (open mic) mekân katılım harcaması (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Açık mikrofon gecelerinin çoğu bilet gerektirmez, mekânda bir içecek almak yeterli olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kurulum ve vurucu sonlu 3 şaka yaz",
      "duration_minutes": 25,
      "materials_needed": "Defter, kalem ve süreyi ölçmek için basit bir saat.",
      "home_alternative": "Doğrudan evde ayakta durup eline bir saç fırçası ya da su şişesi alarak mikrofon tutuyormuş gibi kendi kendine sunum yap.",
      "steps": [
        "Son günlerde yaşadığın gerçek ve küçük bir aksiliği (örneğin kargo veya komşu diyaloğu) 2 cümlelik sade bir kurulum (setup) olarak yaz.",
        "Kurulumun sonuna beklentiyi kıran, en fazla 1 cümlelik kısa bir vurucu son (punchline) ekle.",
        "Aynı yöntemle toplam 3 ayrı kısa şaka taslağı oluştur.",
        "Ayağa kalk, ilk şakayı oku ve vurucu sondan sonra 2 tam saniye sessizce bekle.",
        "Gereksiz sıfatları ve uzun girişleri çizerek her şakayı en keskin haline indir."
      ],
      "success_criterion": "Her biri kurulum ve tek cümlelik vurucu sondan oluşan, sesli okuduğunda 90 saniyeyi geçmeyen 3 şaka taslağın hazır.",
      "expected_outcome": "Açık mikrofon gecelerinde test etmeye uygun ilk mini stand-up seti.",
      "safety_note": "Açık mikrofonlarda süre sınırına kesinlikle uy; sahne zamanı dolduğunda verilen ışık uyarısını görür görmez seti kapat."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Gözlem avına çık",
        "goal": "10 günlük tuhaflık yakala",
        "duration_minutes": 20,
        "activity": "Gün boyu dikkatini çeken küçük çelişkileri veya seni güldüren cümleleri cep defterine ham notlar halinde yaz."
      },
      {
        "day": 2,
        "title": "Kurulum ve vurucu son",
        "goal": "3 şaka taslağı kur",
        "duration_minutes": 30,
        "activity": "İlk deneme rehberindeki adımlarla en iyi 3 gözlemini setup-punchline yapısına dönüştür."
      },
      {
        "day": 3,
        "title": "Kelime budama",
        "goal": "Fazlalıkları at, tempoyu sıkılaştır",
        "duration_minutes": 25,
        "activity": "Yazdığın şakaları yüksek sesle okuyup gülünçlüğe hizmet etmeyen her açıklama cümlesini sil."
      },
      {
        "day": 4,
        "title": "Mikrofon duruşu ve duraklama",
        "goal": "Vurucu sondan sonra beklemeyi öğren",
        "duration_minutes": 20,
        "activity": "Elinde kalem veya şişeyle ayakta prova yap; her şakanın sonunda kahkaha payı için 2 saniye dur."
      },
      {
        "day": 5,
        "title": "Bağlantı cümleleri",
        "goal": "Şakaları tek akışa bağla",
        "duration_minutes": 25,
        "activity": "3 şakanı birbirine bağlayacak kısa geçişler ve güçlü bir açılış cümlesi ekle; hepsini küçük bir kartta özetle."
      },
      {
        "day": 6,
        "title": "Açık mikrofon veya arkadaş testi",
        "goal": "Gerçek tepkiyi ölç",
        "duration_minutes": 40,
        "activity": "Bir açık mikrofon gecesinde izleyici veya 3 dakikalık katılımcı ol ya da yakın bir arkadaşına setini canlı anlat."
      },
      {
        "day": 7,
        "title": "Set analizi ve yenileme",
        "goal": "Çalışan yerleri işaretle",
        "duration_minutes": 20,
        "activity": "Hangi cümlenin tepki aldığını, hangisinin yavaş kaldığını defterine yazıp gelecek hafta için yeni bir konu seç."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: stand up komedi şaka nasıl yazılır açık mikrofon",
        "url": "https://www.youtube.com/results?search_query=stand+up+komedi+%C5%9Faka+nas%C4%B1l+yaz%C4%B1l%C4%B1r+a%C3%A7%C4%B1k+mikrofon",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to write stand up comedy jokes setup punchline",
        "url": "https://www.youtube.com/results?search_query=how+to+write+stand+up+comedy+jokes+setup+punchline",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Vurucu sondan sonra beklemek yerine hemen bir sonraki cümleye atlayıp kahkahayı kesmek",
      "Şakayı anlatmadan önce 'geçen çok komik bir şey oldu' diyerek beklentiyi gereksiz şişirmek",
      "Sadece yakın çevrenin bildiği özel şakaları genel izleyiciye uyarlamadan anlatmak"
    ],
    "quit_reasons": [
      {
        "reason": "İlk sahnemde kimse gülmezse rezil olurum diye korkuyorum.",
        "solution": "Önce izleyici olarak birkaç açık mikrofon gecesine git; yeni başlayan herkesin sessiz anlar yaşadığını gör."
      },
      {
        "reason": "Aklıma komik hikâye gelmiyor.",
        "solution": "Büyük hikâyeler arama; seni en çok yoran veya sinirlendiren günlük rutinleri abartarak yazmaya başla."
      },
      {
        "reason": "Sahnede metni unutuyorum.",
        "solution": "Metni ezberlemek yerine sadece 3–4 anahtar kelimeyi küçük bir kâğıda yazıp tabureye koy."
      }
    ]
  },
  "kukla-oynaticiligi": {
    "shortDescription": "Sıradan bir kumaşa veya el kuklasına nefes, bakış ve karakter vererek cansız bir nesneyi izleyenlerin gözünde canlı kılarsın. Hem el emeğini hem hikâye anlatımını aynı anda besler.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.7,
      "mental_focus": 0.7,
      "creativity": 0.9,
      "physical_movement": 0.55,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "El kuklası (hazır başlangıç kuklası veya çorap/keçe yapım seti)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Ağız hareketi kolay yapılan ağızlı bir el kuklası veya kalın çorapla keçe kumaş."
        },
        {
          "item": "Kumaş yapıştırıcısı, makas ve göz düğmeleri",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Kuklanın göz odağını ayarlamak ve temel karakter aksesuarı eklemek için."
        },
        {
          "item": "Katlanabilir karton masa paravanı (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "İlk haftalarda masa kenarını veya koltuk arkasını paravan olarak kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çorap kuklaya nefes ve göz odağı kazandır",
      "duration_minutes": 20,
      "materials_needed": "Uzun bir çorap, iki adet büyük düğme veya kâğıt göz, lastik toka ya da bant ve ayna.",
      "home_alternative": "Hiç yapıştırma yapmadan bile eline geçirdiğin tek renk bir çorabın üstüne kâğıttan iki göz bantlayarak hemen deneyebilirsin.",
      "steps": [
        "Çorabı eline geçir; başparmağını topuk kısmının altına yerleştirip elini gevşet.",
        "Gözleri (düğme veya kâğıt daireleri) kuklanın tam karşıya değil hafifçe aşağıya bakacağı açıda üst kısma sabitle.",
        "Ayna karşısına geçip kuklayı koltuk arkasından yavaşça çıkar ve konuşmadan önce 3 kez nefes alırmış gibi hafifçe şişirip indir.",
        "Kuklanın gözlerini aynadaki kendi gözlerine kilitle; sonra sağdaki bir nesneye çevirip şaşkınlıkla geri döndür.",
        "'Merhaba, burada kimse var mı?' cümlesini her hecede başparmağını aşağı indirerek 3 kez söyle."
      ],
      "success_criterion": "Kukla konuşmadığı anlarda bile nefesi ve net göz odağı sayesinde canlı bir karaktere benzedi.",
      "expected_outcome": "Senkronize ağız hareketi ve canlı bakış açısına sahip ilk kukla karakterin.",
      "safety_note": "Sıcak silikon tabancası kullanırsan doğrudan çorap elindeyken yapıştırma; soğumasını bekleyip eline geçir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nefes ve göz odağı",
        "goal": "Canlılık yanılsaması kur",
        "duration_minutes": 20,
        "activity": "İlk deneme rehberini uygula; kuklanın durduğu yerde hafif nefes alıp verdiğini hissettir."
      },
      {
        "day": 2,
        "title": "Hece ve çene senkronu",
        "goal": "Alt çeneyi doğru aç",
        "duration_minutes": 25,
        "activity": "10'a kadar sayarak her hecede sadece başparmağını aşağı indirip üst kafayı sabit tutmayı çalış."
      },
      {
        "day": 3,
        "title": "Karakterin yürüyüşü ve girişi",
        "goal": "Sahneye çıkış ritmi bul",
        "duration_minutes": 25,
        "activity": "Kuklayı paravan arkasından zıplayarak, sürünerek ve çekinerek olmak üzere 3 farklı kişilikle sahneye çıkar."
      },
      {
        "day": 4,
        "title": "Karakter sesi ve hızı",
        "goal": "Kendi sesinden ayır",
        "duration_minutes": 25,
        "activity": "Boğazını yormadan yalnızca hızlı-kesik veya ağır-temkinli konuşma ritmiyle kuklanın ses kimliğini belirle."
      },
      {
        "day": 5,
        "title": "Nesneyle etkileşim",
        "goal": "Kuklayı dünyaya bağla",
        "duration_minutes": 25,
        "activity": "Kuklanın önüne bir anahtar veya elma koy; koklama, itme ve şaşırma tepkilerinden oluşan sessiz bir sahne kur."
      },
      {
        "day": 6,
        "title": "1 dakikalık mini skeç",
        "goal": "Sen ve kukla arasında diyalog kur",
        "duration_minutes": 35,
        "activity": "Kuklanın bir şeyi aradığı ve senin ona yardım ettiğin 1 dakikalık başı-sonu belli mini oyunu oyna."
      },
      {
        "day": 7,
        "title": "Gösteri tekrarı",
        "goal": "İlk seyirciye sun",
        "duration_minutes": 20,
        "activity": "Mini skeci evden birine ya da ayna karşısında tek seferde duraksamadan baştan sona sergile."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: el kuklası oynatma teknikleri ağız senkronu",
        "url": "https://www.youtube.com/results?search_query=el+kuklas%C4%B1+oynatma+teknikleri+a%C4%9F%C4%B1z+senkronu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: basic hand puppetry eye focus lip sync",
        "url": "https://www.youtube.com/results?search_query=basic+hand+puppetry+eye+focus+lip+sync",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Konuşurken üst çeneyi geriye atıp kuklanın tavana bakmasına neden olmak",
      "Kuklanın baktığı yönü sürekli değiştirerek seyircinin odağını kaybetmek",
      "Kelime bittikten sonra kuklanın ağzını aralık unutmak"
    ],
    "quit_reasons": [
      {
        "reason": "Kolum ve bileğim birkaç dakikada ağrıyor.",
        "solution": "Çalışmayı 5 dakikalık kısa setlere böl ve oturarak dirseğini dizine veya masa kenarına yasla."
      },
      {
        "reason": "Kuklayı konuştururken kendi ağzım da oynuyor.",
        "solution": "Önce kuklanın sesini ayrı kaydetmeden, normal konuşma alışkanlığıyla yalnızca kuklanın hareketine odaklan."
      },
      {
        "reason": "Profesyonel kuklalar pahalı görünüyor.",
        "solution": "En iyi başlangıç teknikleri evde yaptığın basit bir çorap kuklayla da birebir öğrenilir."
      }
    ]
  },
  "pandomim": {
    "shortDescription": "Tek bir kelime etmeden sadece ellerinin, bakışlarının ve bedeninin dengesiyle görünmez duvarlar, ağır kutular ve bütün bir dünya yaratırsın. Sessizliğin içinde muazzam bir ifade gücü keşfedersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.85,
      "physical_movement": 0.9,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Hareketi belli eden sade koyu renk tişört ve pantolon",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Kendi dolabındaki düz siyah veya koyu tonlu kıyafetler el ve beden hatlarını net göstermek için yeterlidir."
        },
        {
          "item": "Boy aynası veya yansıma yüzeyi",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdeki aynanın önünde sabit nokta (fixed point) hizasını kontrol edebilirsin."
        },
        {
          "item": "Kaymaz tabanlı ince çorap veya patiği (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 160,
          "note": "Evde çıplak ayakla veya normal çorapla halı üzerinde çalışmak da tamamen uygundur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Görünmez cam duvar yanılsamasını kur",
      "duration_minutes": 15,
      "materials_needed": "Ekipman gerekmez; düz bir gerçek duvar ve boy aynası.",
      "home_alternative": "Evde boy aynan yoksa önce gerçek bir kapı camına dokunarak kas hafızası oluşturup sonra boşlukta tekrarla.",
      "steps": [
        "Gerçek bir duvara yaslanmadan, iki avucunu omuz hizasında duvara düz biçimde koy ve bilek açını hisset.",
        "Bir adım geri çekil; boşlukta sağ elini aynı hizada durdur ve elin görünmez cama çarpıyormuş gibi aniden dur.",
        "Sağ avucunu uzayda milim kıpırdatmadan tutarken gövdeni hafifçe sola eğ.",
        "Sol elini de aynı düzlemde, sağ elinle aynı derinlik hizasında 'duvara' yerleştir.",
        "İki elini sırayla kaydırıp görünmez camın kenarını veya köşesini bularak yan tarafa geç."
      ],
      "success_criterion": "Gövden hareket ederken ellerin boşlukta aynı düzlemde sabit kaldı ve görünmez bir yüzey varmış gibi göründü.",
      "expected_outcome": "Pandomimin temel taşı olan sabit nokta (fixed point) tekniğini uygulamalı olarak kavradın.",
      "safety_note": "Ağır nesne taşıma ve düşme taklitlerinde belini aniden bükme; ağırlık hissini bacak ve omuz kaslarını kontrollü sıkarak ver."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Görünmez duvar etüdü",
        "goal": "Sabit nokta disiplinini kur",
        "duration_minutes": 15,
        "activity": "İlk deneme rehberindeki gerçek duvar ve hayali cam duvar çalışmasını ayna önünde uygula."
      },
      {
        "day": 2,
        "title": "Beden izolasyonları",
        "goal": "Baş, göğüs ve kalçayı ayrı hareket ettir",
        "duration_minutes": 15,
        "activity": "Vücudunun alt kısmını sabit tutup sadece göğüs kafesini sağa-sola ve öne-arkaya kaydırma alıştırması yap."
      },
      {
        "day": 3,
        "title": "Ağırlık ve hacim",
        "goal": "Balon ile taş farkını göster",
        "duration_minutes": 20,
        "activity": "Yerden önce tüy gibi bir balon, ardından çok ağır bir bowling topu kaldırıyormuş gibi diz ve omuz açını ayarla."
      },
      {
        "day": 4,
        "title": "Görünmez ip çekme",
        "goal": "Gerilim ve karşı kuvvet yarat",
        "duration_minutes": 20,
        "activity": "İki elinle önündeki görünmez bir ipi el değiştirerek kendine çek; her çekişte gövdeni geriye yasla."
      },
      {
        "day": 5,
        "title": "Yerinde yürüyüş",
        "goal": "Akışkan ayak geçişi kazan",
        "duration_minutes": 15,
        "activity": "Olduğun yerde bir ayağın parmak ucundan diğerinin topuğuna geçerek rüzgara karşı yürüyormuş gibi pratik yap."
      },
      {
        "day": 6,
        "title": "Günlük rutin etüdü",
        "goal": "30 saniyelik sessiz sahne kur",
        "duration_minutes": 20,
        "activity": "Sabah uyanma, kahve yapma ve sıcak kupayı elinde hissetme adımlarını hiç eşya kullanmadan sırayla oyna."
      },
      {
        "day": 7,
        "title": "Tek nefeste performans",
        "goal": "Etüdü kesintisiz sergile",
        "duration_minutes": 15,
        "activity": "Dün kurduğun 30 saniyelik kahve etüdünü bakış ve nefes vurgularıyla baştan sona akıcı biçimde tekrarla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: pandomim temel hareketleri duvar ip yürüyüş",
        "url": "https://www.youtube.com/results?search_query=pandomim+temel+hareketleri+duvar+ip+y%C3%BCr%C3%BCy%C3%BC%C5%9F",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner mime exercises fixed point wall rope",
        "url": "https://www.youtube.com/results?search_query=beginner+mime+exercises+fixed+point+wall+rope",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ellerini tuttuğun görünmez nesnenin şeklini ve boyutunu sahne ortasında değiştirmek",
      "Aynı anda tüm bedeni oynatıp seyircinin nereye bakacağını dağıtmak",
      "Bakışınla nesneyi takip etmeyip boşluğa bakmak"
    ],
    "quit_reasons": [
      {
        "reason": "Aynada kendimi izlerken tuhaf ve yapay hissediyorum.",
        "solution": "Aynaya yalnızca el hizasını kontrol etmek için kısa anlarda bak; gerisinde yüz ifadesinden çok nesnenin ağırlığına odaklan."
      },
      {
        "reason": "Hareketler gerçekçi görünmüyor.",
        "solution": "Önce gerçek bir kapıyı veya bardağı eline alıp kaslarının nasıl kasıldığını hisset, hemen ardından nesnesiz tekrarla."
      },
      {
        "reason": "Ne oynayacağımı bulamıyorum.",
        "solution": "Büyük dramlar yerine diş fırçalamak ya da şemsiye açmak gibi 3 adımlık sıradan eylemleri seç."
      }
    ]
  },
  "masal-anlaticiligi": {
    "shortDescription": "Kadim masalları kitaptan okumadan, kendi sesinin rengiyle ve göz temasıyla yeniden canlandırıp dinleyenleri aynı hayalin etrafında toplarsın. Anlattıkça hafızan da hayal gücün de tazelenir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.7,
      "creativity": 0.9,
      "physical_movement": 0.35,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Anadolu veya dünya masalları derleme kitabı",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Kısa ve ritimli geleneksel masalları seçip yapısını incelemek için."
        },
        {
          "item": "Hikâye iskelet kartları (karton not kartı ve kalem)",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Masalı kelime kelime ezberlemek yerine 5–6 sahne imgesini çizerek hatırlamak için."
        },
        {
          "item": "Küçük el zili veya tahta ritim kaşığı (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Tekerlemeye girerken dinleyici dikkatini toplamak için keyifli bir ses eşlikçisidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Beş görsel iskeletiyle ilk masalını anlat",
      "duration_minutes": 20,
      "materials_needed": "Kısa bir masal metni, 1 sayfa boş kâğıt ve kalem.",
      "home_alternative": "Kitabın yoksa hafızandan bildiğin Keloğlan, Nasreddin Hoca veya Ezop fabllarından kısa birini seçerek hemen başlayabilirsin.",
      "steps": [
        "1–2 sayfalık kısa bir masal veya fabl oku ve kitabı bir kenara bırak.",
        "Kâğıda masalın 5 ana durağını (başlangıç, yolculuk, karşılaşma, düğüm, dönüş) tek kelimelik etiketler veya minik çöp adamlarla çiz.",
        "Masalın içine gireceğin 2 cümlelik bir giriş tekerlemesi seç.",
        "Kâğıda bakmadan, sadece aklındaki o 5 sahneyi gözünün önünde canlandırarak masalı sesli anlat.",
        "Karakter konuştuğunda ses tonunu değil, yalnızca başını hafifçe yana çevirip konuşma temposunu değiştir."
      ],
      "success_criterion": "Kitaba bakmadan, durup kalmadan masalın başından sonuna kadar kendi kelimelerinle 2–3 dakika akıcı biçimde anlatabildin.",
      "expected_outcome": "Ezbere dayanmayan, görsel hafıza temelli ilk sözlü anlatım deneyimin.",
      "safety_note": "Arka arkaya uzun süre anlatacaksan ılık su içip boğazını dinlendir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Görsel iskelet çıkar",
        "goal": "Metni 5 imgeye indirge",
        "duration_minutes": 20,
        "activity": "İlk deneme rehberini uygula; kısa bir masalı 5 sahne kartına döküp ilk kez yüksek sesle anlat."
      },
      {
        "day": 2,
        "title": "Tekerleme ve giriş ritmi",
        "goal": "Dinleyiciyi hikâyeye davet et",
        "duration_minutes": 15,
        "activity": "Üç geleneksel masal tekerlemesi derle; nefes ve duraklama noktalarını ayarlayarak akıcı söyle."
      },
      {
        "day": 3,
        "title": "Beş duyuyla betimleme",
        "goal": "Dinleyenin zihninde sahne kur",
        "duration_minutes": 20,
        "activity": "Masalındaki ormanı veya sarayı anlatırken sadece görsel değil bir ses, bir koku ve bir doku ayrıntısı ekle."
      },
      {
        "day": 4,
        "title": "Sessizliğin gücü",
        "goal": "Gerilim anlarında durmayı öğren",
        "duration_minutes": 15,
        "activity": "Masalın kritik düğüm noktasından hemen önce 2 saniye susup gözlerini odaklayarak devam et."
      },
      {
        "day": 5,
        "title": "Karakter ayrımı",
        "goal": "Diyalogları netleştir",
        "duration_minutes": 20,
        "activity": "İki karakterin konuştuğu bölümü yalnızca omuz açını hafifçe çevirerek ve cümle hızını değiştirerek çalış."
      },
      {
        "day": 6,
        "title": "İlk canlı anlatım",
        "goal": "Bir dinleyiciye anlat",
        "duration_minutes": 20,
        "activity": "Masalı bir arkadaşına, kardeşine veya aile büyüğüne akşam sohbetinde canlı olarak anlat."
      },
      {
        "day": 7,
        "title": "Yeni masal seçimi",
        "goal": "Repertuvarını genişlet",
        "duration_minutes": 15,
        "activity": "Anlatımda en keyif aldığın sahneyi not et ve önümüzdeki hafta için yeni bir kültür masalı seç."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: masal anlatıcılığı teknikleri sözlü anlatım",
        "url": "https://www.youtube.com/results?search_query=masal+anlat%C4%B1c%C4%B1l%C4%B1%C4%9F%C4%B1+teknikleri+s%C3%B6zl%C3%BC+anlat%C4%B1m",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: oral storytelling techniques visualization beginners",
        "url": "https://www.youtube.com/results?search_query=oral+storytelling+techniques+visualization+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kitaptaki cümleleri kelime kelime hatırlamaya çalışıp tökezlemek",
      "Anlatırken hiç nefes boşluğu bırakmadan hızlı konuşmak",
      "Dinleyicinin gözüne bakmak yerine tavana veya yere bakmak"
    ],
    "quit_reasons": [
      {
        "reason": "Ortasında olay sırasını unutuyorum.",
        "solution": "Aklında kelimeler değil fotoğraf kareleri tut; bir kareyi atlarsan 'meğer ondan önce...' diyerek doğalca bağla."
      },
      {
        "reason": "Yetişkinlere masal anlatmak garip geliyor.",
        "solution": "Anadolu masalları ve kısa bilgelik hikâyeleri yetişkin sohbetlerinde çok güçlü etki bırakır; kısa bir kıssayla başla."
      },
      {
        "reason": "Sesim tekdüze kalıyor.",
        "solution": "Büyük ses oyunları yerine yalnızca fısıltı ile normal konuşma tonu arasındaki geçişi kullan."
      }
    ]
  },
  "karaoke": {
    "shortDescription": "Mükemmel ses eğitimi aramadan en sevdiğin şarkıları mikrofona söyleyip günün yorgunluğunu ritimle atarsın. İster evde tek başına ister arkadaşlarınla bir akşamı sahneye çevirirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.35,
      "creativity": 0.55,
      "physical_movement": 0.45,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Hoparlörlü kablosuz bluetooth karaoke mikrofonu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Kendi sesini duyup mikrofon mesafesini ayarlamayı öğrenmek için pratik başlangıç aracı."
        },
        {
          "item": "Ilık su matarası ve şarkı listesi not defteri",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Sesini yormadan söylemek ve ses aralığına tam uyan şarkıları not etmek için."
        },
        {
          "item": "Karaoke mekânı veya kabin katılım payı (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 400,
          "note": "Evde arkadaşlarınla kendi ortamında ücretsiz olarak da karaoke gecesi düzenleyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ses aralığına uyan 2 imza şarkı seç",
      "duration_minutes": 15,
      "materials_needed": "Karaoke mikrofonu (veya evdeki ses sistemi/müzik çalar) ve bir bardak su.",
      "home_alternative": "Henüz mikrofonun yoksa eline tahta bir kaşık veya şişe alıp müzik çalar eşliğinde şarkı söyleyerek mikrofon tutuşunu ve nefes yerlerini çalış.",
      "steps": [
        "1 dakikalık dudak titretme ('brrr') sesiyle ses tellerini hafifçe ısıt.",
        "Sözlerini ezbere bildiğin, çok yüksek notalara çıkmayan 2 şarkı belirle.",
        "İlk şarkıyı açıp kıtaları konuşur gibi rahat, nakaratları ise omuzlarını dikleştirerek söyle.",
        "Yüksek notaya yaklaşırken mikrofonu dudaktan 2 cm daha geriye çekip ses dengesini koru.",
        "İkinci şarkının ardından boğazını yorup yormadığına bak ve ikisinden en rahat hissettireni 'imza şarkın' olarak not et."
      ],
      "success_criterion": "İki şarkıyı nefesin kesilmeden ve boğazın acımadan keyifle bitirdin; kendine en uyan tonu belirledin.",
      "expected_outcome": "Her karaoke gecesinde güvenle açılış yapabileceğin hazır ilk repertuvarın.",
      "safety_note": "Sesin kısık veya hastaysa zorlayıcı tiz şarkılardan kaçın; yüksek sesle bağırmak yerine mikrofon kazancını kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İmza şarkını bul",
        "goal": "Ses aralığını tanı",
        "duration_minutes": 15,
        "activity": "İlk deneme rehberindeki adımlarla sesine en rahat oturan 2 şarkıyı seçip söyle."
      },
      {
        "day": 2,
        "title": "Nefes yerlerini işaretle",
        "goal": "Cümle sonlarında nefesin yettir",
        "duration_minutes": 15,
        "activity": "Seçtiğin şarkının sözlerinde nefes alacağın 4–5 noktayı belirle ve şarkıyı buna uyarak söyle."
      },
      {
        "day": 3,
        "title": "Mikrofon hâkimiyeti",
        "goal": "Ses patlamalarını önle",
        "duration_minutes": 15,
        "activity": "Kısık bölümlerde mikrofonu yaklaştırıp güçlü nakaratlarda hafifçe uzaklaştırma pratiği yap."
      },
      {
        "day": 4,
        "title": "Ritimli ve enerjik parça",
        "goal": "Tempo ve sahne enerjisi kat",
        "duration_minutes": 20,
        "activity": "Repertuvarına ritmi yüksek ama kolay sözlü bir hareketli şarkı ekle, ayakta sallanarak eşlik et."
      },
      {
        "day": 5,
        "title": "Düet hazırlığı",
        "goal": "Sıra paylaşımını prova et",
        "duration_minutes": 15,
        "activity": "İki kişilik bir düet şarkısı seç; sadece kendi bölümlerini söyleyip karşı partinin boşluğunda ritmi takip et."
      },
      {
        "day": 6,
        "title": "Mini karaoke seansı",
        "goal": "Topluluk veya ev konseri",
        "duration_minutes": 25,
        "activity": "Arkadaşlarınla bir karaoke buluşması yap ya da evde seçtiğin 4 şarkılık mini konser listeni ardışık söyle."
      },
      {
        "day": 7,
        "title": "Liste güncellemesi",
        "goal": "5 şarkılık repertuvarı sabitle",
        "duration_minutes": 15,
        "activity": "Hafta boyunca en çok keyif aldığın 5 şarkıyı defterine yaz ve gelecek hafta denemek için 2 yeni parça ekle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: karaoke söylerken ses açma ve mikrofon tutuşu",
        "url": "https://www.youtube.com/results?search_query=karaoke+s%C3%B6ylerken+ses+a%C3%A7ma+ve+mikrofon+tutu%C5%9Fu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: karaoke singing tips microphone technique beginners",
        "url": "https://www.youtube.com/results?search_query=karaoke+singing+tips+microphone+technique+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sesini açmadan doğrudan en tiz ve zor şarkılarla başlamak",
      "Mikrofonun kafasını avuçla kapatıp ıslık (feedback) ve boğuk ses çıkarmak",
      "Şarkıyı söylerken tamamen kaskatı durup nefesi tutmak"
    ],
    "quit_reasons": [
      {
        "reason": "Topluluk içinde detone olmaktan utanıyorum.",
        "solution": "Herkesin eşlik edeceği çok bilinen hareketli bir nakarat parçası seç; kalabalıkla birlikte söylemek baskıyı sıfırlar."
      },
      {
        "reason": "Boğazım hemen kuruyup kısılıyor.",
        "solution": "Soğuk veya gazlı içecek yerine oda sıcaklığında su iç ve yüksek yerlerde bağırmak yerine hafif sesle söyle."
      },
      {
        "reason": "Hangi şarkının bana uyduğunu bilmiyorum.",
        "solution": "Normalde konuşma sesine en yakın tonda söyleyen sanatçılardan başlayarak listeni oluştur."
      }
    ]
  },
  "beatbox": {
    "shortDescription": "Hiçbir enstrümana ihtiyaç duymadan sadece dudakların, dilin ve nefesinle davul ritimleri, bas çizgileri ve perküsyon efektleri üretirsin. Her yürüyüşü veya boş dakikayı kişisel bir ritim stüdyosuna çevirebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.85,
      "physical_movement": 0.4,
      "discovery_curation": 0.3,
      "digital_making": 0.1,
      "relaxation": 0.4,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "İçme suyu şişesi",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Dudak ve boğaz sesleri çalışırken ağız kuruluğunu önlemek için evdeki şişe yeterlidir."
        },
        {
          "item": "Ritim kalıpları not defteri",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "B-t-K-t gibi ses dizilimlerini not etmek için evdeki herhangi bir defteri kullanabilirsin."
        },
        {
          "item": "Dinamik el mikrofonu (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 950,
          "note": "İlk aylarda tamamen akustik olarak ekipmansız çalışmak tekniği daha temiz oturtur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç temel davul sesiyle ilk 4/4 ritmini kur",
      "duration_minutes": 15,
      "materials_needed": "Ekipman gerekmez; yalnızca bir bardak su ve sessiz bir köşe.",
      "home_alternative": "Hiçbir araç olmadan koltukta veya yürürken ayak adımlarınla tempo tutarak hemen uygulayabilirsin.",
      "steps": [
        "Dudaklarını gevşekçe kapatıp içine hava sıkıştır ve 'P' veya 'B' harfini ses tellerin titremeden sertçe patlat (Kick - B).",
        "Dil ucunu üst dişlerinin arkasına dayayıp ince bir 'ts' sesi çıkararak zil vuruşu üret (Hi-hat - t).",
        "Nefesi dışarı iterek boğaz arkasından keskin ve kuru bir 'K' sesi çıkar (Snare - K).",
        "Şimdi yavaş tempoda 'B - t - K - t' sırasını eşit aralıklarla 4 kez peş peşe söyle.",
        "Ritim bozulmadan oturduğunda ikinci ölçüde iki kick ekleyerek 'B - t - K - t - B - B - K - t' kalıbına geç."
      ],
      "success_criterion": "'B - t - K - t' temel ritmini tempo kaçırmadan ve sesli harf katmadan 8 kez art arda döngüye sokabildin.",
      "expected_outcome": "Her an ve her yerde çalabileceğin temiz ilk beatbox davul döngüsü.",
      "safety_note": "Boğaz bası seslerinde boğazını aşırı zorlama; acı veya gıcık hissettiğinde su içip dudağa dayalı seslere dön."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üç temel davul sesi",
        "goal": "B-t-K seslerini izole et",
        "duration_minutes": 15,
        "activity": "İlk deneme rehberini uygula; kick, hi-hat ve snare seslerinin sesli harfsiz ve temiz çıktığından emin ol."
      },
      {
        "day": 2,
        "title": "İki vuruşlu kick varyasyonu",
        "goal": "Çift kick geçişini oturt",
        "duration_minutes": 15,
        "activity": "'B - t - K - t - B - B - K - t' ritmini yavaş tempoda ayakla tempo tutarak 5 dakika boyunca temizle."
      },
      {
        "day": 3,
        "title": "İçe çekilen snare (inward K)",
        "goal": "Ritim içinde nefes al",
        "duration_minutes": 20,
        "activity": "K sesini dışarı itmek yerine havayı ağzının yanından içeri çekerek K vuruşu yapmayı dene."
      },
      {
        "day": 4,
        "title": "Hız ve metronom disiplini",
        "goal": "Sabit tempoyu koru",
        "duration_minutes": 15,
        "activity": "Duvar saatinin saniye tıkına veya parmak şıklatmana uyarak aynı ritmi hiç hızlanmadan 2 dakika boyunca sürdür."
      },
      {
        "day": 5,
        "title": "Basit dudak bası (lip bass)",
        "goal": "Ritime kalın bas dokusu ekle",
        "duration_minutes": 15,
        "activity": "Dudaklarını gevşetip hafifçe titreştirerek bas vuruşu çıkar ve iki ritim arasına yerleştir."
      },
      {
        "day": 6,
        "title": "30 saniyelik serbest akış",
        "goal": "İki farklı ritmi birbirine bağla",
        "duration_minutes": 20,
        "activity": "Öğrendiğin temel kalıp ile çift kick kalıbını sırayla geçiş yaparak 30 saniyelik kesintisiz bir akış kur."
      },
      {
        "day": 7,
        "title": "Temizlik kontrolü",
        "goal": "Kayıtla veya elini ağzına yaklaştırarak test et",
        "duration_minutes": 15,
        "activity": "Avucunu ağzının önüne koyup hava basıncını kontrol ederek en sevdiğin ritmi 1 dakika çal."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beatbox nasıl yapılır başlangıç temel ritimler",
        "url": "https://www.youtube.com/results?search_query=beatbox+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7+temel+ritimler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beatbox tutorial for beginners boots and cats",
        "url": "https://www.youtube.com/results?search_query=beatbox+tutorial+for+beginners+boots+and+cats",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Davul seslerinin yanına farkında olmadan 'bu', 'kı' gibi sesli harfler eklemek",
      "İçe nefes tekniğini öğrenmeden hızlı ritme geçip nefessiz kalmak",
      "Bas ve tiz sesleri ayırmadan dudakları aşırı sıkmak"
    ],
    "quit_reasons": [
      {
        "reason": "Sesler istediğim gibi tok ve gerçekçi çıkmıyor.",
        "solution": "Hız yapmayı tamamen bırakıp tek bir 'B' sesini 20 kez farklı dudak gevşeklikleriyle dene."
      },
      {
        "reason": "Çalışırken çok çabuk yorulup tıkanıyorum.",
        "solution": "Sesi zorla itmek yerine ağzının içinde biriken küçük havayı kullan ve her ölçü sonunda nefes boşluğu bırak."
      },
      {
        "reason": "Hep aynı tek ritimde takılı kaldım.",
        "solution": "Dinlediğin bir şarkının davulunu dinleyip aynı vuruşları kendi 'B-t-K' seslerinle taklit etmeye çalış."
      }
    ]
  },
  "sahne-isik-tasarimi": {
    "shortDescription": "Işığın açısını, rengini ve gölge boyunu ayarlayarak boş bir sahneyi bir anda gerilim dolu bir sokağa ya da sıcak bir odaya dönüştürürsün. Görsel hikâye anlatımının görünmez yönetmeni olursun.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.4,
      "mental_focus": 0.85,
      "creativity": 0.9,
      "physical_movement": 0.45,
      "discovery_curation": 0.5,
      "digital_making": 0.35,
      "relaxation": 0.25,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Renkli ışık filtresi (jelatin/selofan seti ve ahşap mandal)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Işık kaynağının önüne sıcak ve soğuk renk filtreleri koyarak atmosfer farkını görmek için."
        },
        {
          "item": "Klipsli veya yönlendirilebilir mini LED spot lamba (2 adet)",
          "is_mandatory": true,
          "approx_cost": 680,
          "note": "Ön ışık, yan ışık ve arka (kontür) ışık açılarını masada test etmek için."
        },
        {
          "item": "Kareli teknik çizim defteri ve renkli kalemler",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Işık yerleşim planı (light plot) ve sahne geçiş tablosu (cue sheet) çizmek için."
        },
        {
          "item": "Mini sahne kutusu için siyah karton (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Evdeki bir ayakkabı kutusunu ya da masa köşesini küçük bir deneme sahnesi olarak kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç nokta ve tek figürle iki farklı duygu kur",
      "duration_minutes": 20,
      "materials_needed": "2 mini LED lamba (veya masa lambası + el feneri), mavi ve turuncu/sarı renk filtresi, küçük bir nesne veya oyuncak figür.",
      "home_alternative": "Renk filtren yoksa sıcak sarı ışıklı bir masa lambasını ve soğuk beyaz ışıklı telefon/el fenerini kullanarak sıcak-soğuk ayrımını hemen görebilirsin.",
      "steps": [
        "Odanın ışıklarını kapat ve masanın üzerine açık renkli küçük bir figür veya bardak yerleştir.",
        "İlk ışığı figürün tam önüne 45 derece yukarıdan tut; gölgenin nereye düştüğünü gözlemle.",
        "Şimdi ana ışığı kapatıp ikinci ışığı 90 derece yandan, mavi filtreyle yak; sahnenin nasıl soğuk ve gizemli bir hale geçtiğine bak.",
        "Ters taraftan (arkadan ve hafif yandan) sıcak sarı ışığı ekle; nesnenin kenarındaki parlak kontür çizgisini fark et.",
        "Defterine bu iki sahne durumunun ışık açılarını ve renklerini 'Sahne 1: Huzur / Sahne 2: Gerilim' şeklinde çiz."
      ],
      "success_criterion": "Aynı nesneyi yalnızca ışık açısını ve sıcak-soğuk renk dengesini değiştirerek iki tamamen farklı atmosferde göstermeyi başardın.",
      "expected_outcome": "Ön, yan ve arka (kontür) ışığın psikolojik etkisini gösteren ilk ışık çizelgen.",
      "safety_note": "Isınan ampullerin doğrudan üzerine plastik jelatin yapıştırma; LED ışık kullan ve filtre ile lamba arasında mutlaka hava boşluğu bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Açı ve gölge keşfi",
        "goal": "Ön, yan ve arka ışığı ayır",
        "duration_minutes": 25,
        "activity": "İlk deneme rehberindeki iki farklı atmosfer kurulumunu karanlık odada uygula ve çiz."
      },
      {
        "day": 2,
        "title": "Gölge şekillendirme (Gobo)",
        "goal": "Işıkla doku üret",
        "duration_minutes": 25,
        "activity": "Bir kartona pencere veya yaprak şekli kesip lamba önüne tutarak masa duvarına doğal desenler yansıt."
      },
      {
        "day": 3,
        "title": "Sıcak-soğuk kontrastı",
        "goal": "İki yönlü renk derinliği kur",
        "duration_minutes": 25,
        "activity": "Figürü sağdan turuncu, soldan mavi ışıkla aydınlat; iki rengin ortada nasıl nötrlendiğini gözlemle."
      },
      {
        "day": 4,
        "title": "Kısa sahne ışık senaryosu",
        "goal": "Metne göre ışık geçişi (cue) yaz",
        "duration_minutes": 30,
        "activity": "3 dakikalık kısa bir tiyatro metni seç ve karakterlerin duygusu değiştikçe ışığın nasıl değişeceğini satır yanlarına not et."
      },
      {
        "day": 5,
        "title": "Karton sahne maketi",
        "goal": "Işık test kutusu hazırla",
        "duration_minutes": 30,
        "activity": "Küçük bir karton kutunun içini koyulaştırıp üst ve yanlardan ışık tutabileceğin delikler aç."
      },
      {
        "day": 6,
        "title": "Canlı geçiş (fade) provası",
        "goal": "Zamanlamalı ışık değişimi yap",
        "duration_minutes": 25,
        "activity": "Yazdığın ışık geçiş tablosunu sesli okuma eşliğinde elindeki lambaları yavaşça kapatıp açarak zamanla."
      },
      {
        "day": 7,
        "title": "Işık planı portfolyosu",
        "goal": "İlk ışık haritanı tamamla",
        "duration_minutes": 20,
        "activity": "Kullandığın 3 temel açıyı kareli defterine üstten görünümle çiz ve yanına hangi duyguda kullanacağını ekle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tiyatro sahne ışık tasarımı temel açılar",
        "url": "https://www.youtube.com/results?search_query=tiyatro+sahne+%C4%B1%C5%9F%C4%B1k+tasar%C4%B1m%C4%B1+temel+a%C3%A7%C4%B1lar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: stage lighting design basics angles color theory",
        "url": "https://www.youtube.com/results?search_query=stage+lighting+design+basics+angles+color+theory",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sahneyi sadece düz ön ışıkla aydınlatıp karakterleri duvarın üstüne yapışmış gibi düzleştirmek",
      "Her sahneye aynı anda üç dört farklı parlak renk koyup görsel karmaşa yaratmak",
      "Işık geçişlerinin (fade) süresini oyunun temposuna göre ayarlamamak"
    ],
    "quit_reasons": [
      {
        "reason": "Gerçek sahne ve DMX ekipmanım yok.",
        "solution": "Tiyatro toplulukları masa başı çalışma ve minyatür test yapabilen tasarımcıları sever; temel ilkeleri masanda öğrenip yakınındaki bir sahneye gönüllü başvur."
      },
      {
        "reason": "Teknik elektrik terimleri gözümü korkutuyor.",
        "solution": "İlk aşamada elektrik bağlantısından çok gözünün gördüğü gölge, renk sıcaklığı ve zamana odaklan."
      },
      {
        "reason": "Yaptığım tasarımlar hep birbirine benziyor.",
        "solution": "İzlediğin filmlerin veya tiyatro fotoğraflarının bir karesini durdurup ışığın nereden geldiğini kopyalamayı dene."
      }
    ]
  },
  "vantrologluk": {
    "shortDescription": "Dudaklarını neredeyse hiç kıpırdatmadan başka bir ses çıkarıp kuklanla atışırken izleyenlerde iki farklı kişinin konuştuğu hissini uyandırırsın. Sabır ve ayna pratiğiyle şaşırtıcı bir sahne becerisi kazanırsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.15,
      "mental_focus": 0.9,
      "creativity": 0.9,
      "physical_movement": 0.35,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ağız mekanizmalı başlangıç el kuklası",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "Kendi sesin durduğunda seyircinin gözünü kuklanın konuşan çenesine çekmek için."
        },
        {
          "item": "Masa üstü makyaj / çalışma aynası",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Dudakların milim kıpırdayıp kıpırdamadığını çalışırken anlık görmek için."
        },
        {
          "item": "Diyalog ve harf ikame kartları (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Zorlu dudak sessizlerini alternatif seslerle söyleme alıştırmaları yazmak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dudak oynatmadan ilk kolay cümleleri söyle",
      "duration_minutes": 20,
      "materials_needed": "Masa üstü ayna, bir bardak su ve çeneli el kuklası (veya başlangıçta çorap kukla).",
      "home_alternative": "Kuklan henüz eline ulaşmadıysa bile ayna karşısında elini kukla gibi yapıp dudaksız cümle pratiğine hemen başlayabilirsin.",
      "steps": [
        "Aynanın karşısına otur ve dudaklarını hafif aralık, sanki gülümsemeye hazır nötr bir konumda sabitle.",
        "Hiç dudak harfi (B, P, M, F, V) içermeyen 'Ali eve gel, çay içelim' gibi kelimeleri sadece dilinle söyle.",
        "Dudaklarının kıpırdadığını gördüğün an dur, çeneni serbest bırakıp cümleyi daha yavaş tekrarla.",
        "Kuklayı eline geçir ve kukla konuşurken kendi gözlerini mutlaka kuklanın yüzüne dik.",
        "Kuklayla 'Merhaba!' (M yerine hafif N tınısıyla 'Nerhaba') diyerek kuklanın ağzını hecelerle eşleştir."
      ],
      "success_criterion": "Dudak sesleri içermeyen kısa bir cümleyi ayna karşısında dudakların kıpırdamadan anlaşılır biçimde söyleyebildin.",
      "expected_outcome": "Vantrologluğun temel nefes-dil ayrımı ve dikkat yönlendirme tekniğini deneyimlemiş oldun.",
      "safety_note": "Çeneni ve dişlerini birbirine kilitleyip kasma; alt ve üst dişler arasında 2–3 milimetre nefes boşluğu bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ünlü sesler ve sabit dudak",
        "goal": "Dudakları kilitlemeden sabitle",
        "duration_minutes": 20,
        "activity": "İlk deneme rehberini uygula; dudak sessizleri olmayan 5 kısa cümleyi ayna karşısında temiz çıkar."
      },
      {
        "day": 2,
        "title": "Kolay sessiz harfler",
        "goal": "D, T, N, L, K, G ile akıcılık kur",
        "duration_minutes": 25,
        "activity": "İçinde yalnız dil ve damak harfleri geçen cümleler kurup kuklanın ağzını bu hecelere uydur."
      },
      {
        "day": 3,
        "title": "Zorlu B-P-M ikameleri",
        "goal": "Dudak kapamadan benzer ses ver",
        "duration_minutes": 25,
        "activity": "'Baba' yerine dili öne vurarak 'Dada'ya yakın yumuşak geçişle 'Baba' algısı yaratmayı aynada test et."
      },
      {
        "day": 4,
        "title": "Karakter sesi ayrımı",
        "goal": "İki sesi birbirinden uzaklaştır",
        "duration_minutes": 25,
        "activity": "Kendi doğal sesinle kuklanın daha enerjik veya tiz karakter sesi arasında hızlı geçiş alıştırması yap."
      },
      {
        "day": 5,
        "title": "Dikkat yönlendirme (misdirection)",
        "goal": "Gözleri kuklaya çek",
        "duration_minutes": 25,
        "activity": "Kukla konuştuğu an ona bakıp başını hafifçe eğerek seyircinin odağını kendi ağzından kuklaya yönlendir."
      },
      {
        "day": 6,
        "title": "Kısa atışma diyaloğu",
        "goal": "6 replikli mini sahne yaz ve oyna",
        "duration_minutes": 35,
        "activity": "Kuklanın seni şaşırttığı 6 cümlelik esprili bir diyalog yazıp ayna önünde temposuyla prova et."
      },
      {
        "day": 7,
        "title": "İlk canlı gösteri denemesi",
        "goal": "Aynadan çıkıp gerçek göze sun",
        "duration_minutes": 20,
        "activity": "6 replikli diyaloğu bir arkadaşına veya aile üyesine sun ve hangi anlarda dudak hareketini fark etmediklerini sor."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: vantrologluk nasıl yapılır dudak oynatmadan konuşma",
        "url": "https://www.youtube.com/results?search_query=vantrologluk+nas%C4%B1l+yap%C4%B1l%C4%B1r+dudak+oynatmadan+konu%C5%9Fma",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to be a ventriloquist B P M substitution letters",
        "url": "https://www.youtube.com/results?search_query=how+to+be+a+ventriloquist+B+P+M+substitution+letters",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çeneyi sıkarak konuşup sesin tamamen boğuk ve anlaşılmaz çıkmasına yol açmak",
      "Kukla konuşurken seyirciye bakmaya devam edip dikkati kendi ağzında tutmak",
      "İlk günden B, P, M dolu zorlu cümlelerle başlayıp cesareti kırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Bazı harfleri dudak oynatmadan asla söyleyemiyorum.",
        "solution": "Gerçekte o harfleri dudakla söylemek yerine yerine koyma (ikame) harfleri kullan; kukla ağzı oynadığında beyin sesi doğru tamamlar."
      },
      {
        "reason": "Aynı anda hem kuklayı oynatıp hem sesi tutamıyorum.",
        "solution": "Önce yalnız sesi aynada oturt, ertesi gün aynı cümleyi kukla ağzıyla birleştir."
      },
      {
        "reason": "Sesim çok kısık ve cılız çıkıyor.",
        "solution": "Diyaframdan nefes desteği verip cümleleri fısıltı yerine net konuşma hacminde söylemeye alış."
      }
    ]
  },
  "radyo-tiyatrosu": {
    "shortDescription": "Görüntü olmadan sadece ses oyunculuğu, diyalog ritmi ve ev eşyalarından ürettiğin foley efektleriyle dinleyenin zihninde sinema gibi sahneler kurarsın. Kendi mikro ses dünyanı yaratmanın en keyifli yoludur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.25,
      "discovery_curation": 0.45,
      "digital_making": 0.25,
      "relaxation": 0.5,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yaka mikrofonu veya basit masa mikrofonu",
          "is_mandatory": true,
          "approx_cost": 520,
          "note": "Konuşma sesini ve foley ses efektlerini net biçimde yakalamak için."
        },
        {
          "item": "Senaryo çıktısı ve foley ses malzemeleri (defter, kalem, kâğıt)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Sahne seslerini ve diyalog vurgularını işaretlemek için."
        },
        {
          "item": "Pop filtre ve kapalı kulaklık (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Başlangıçta kalın perde önünde veya gardırop kapağı arasında kayıt almak yankıyı doğalca azaltır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki foley efektli 1 dakikalık sahne kaydet",
      "duration_minutes": 25,
      "materials_needed": "Mikrofon (veya ses kaydedici), yarım sayfa kısa diyalog metni, bir adet kuru kâğıt ve metal anahtarlık.",
      "home_alternative": "Harici mikrofonun yoksa ses kaydedicini kalın bir kitabın veya yastığın önüne koyup yankısız ortamda ilk kaydını alabilirsin.",
      "steps": [
        "Yağmurlu bir gecede eve giren bir karakterin 5 satırlık kısa monoloğunu yaz.",
        "Efekt masanı hazırla: Yağmur/ateş sesi için elindeki kâğıdı yavaşça buruştur, kapı kilidi için anahtarlığı şakırdat.",
        "Önce anahtar şakırtısıyla sahneyi aç, 1 saniye sonra mikrofona yaklaşarak ilk cümleni nefesli biçimde oku.",
        "Okurken metne bakmaktan çok gerçekten üşümüş gibi bedenini hafifçe titreterek sesine duygu ver.",
        "Kaydı gözlerin kapalı biçimde dinle; efektlerin konuşmanı bastırıp bastırmadığını kontrol et."
      ],
      "success_criterion": "Gözlerin kapalı dinlediğinde mekânı ve karakterin hareketini yalnız seslerden hayal edebildiğin 1 dakikalık kayıt çıktı.",
      "expected_outcome": "Ses oyunculuğu ve ev eşyalarıyla foley efektini birleştiren ilk mini radyo tiyatrosu sahnen.",
      "safety_note": "Kulaklıkla dinleme yaparken ani yüksek ses patlamalarına karşı ses seviyesini orta düzeyde tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk foley sahnesi",
        "goal": "Ses ve efekti birleştir",
        "duration_minutes": 25,
        "activity": "İlk deneme rehberindeki yağmurlu gece sahnesini ev eşyalarından ses üreterek kaydet ve dinle."
      },
      {
        "day": 2,
        "title": "Ev içi foley kütüphanesi",
        "goal": "5 farklı ses efekti keşfet",
        "duration_minutes": 25,
        "activity": "Mutfak ve salondaki nesnelerle (tuzluk, tahta kaşık, su kabı, deri ceket) ayak sesi, rüzgâr ve kapı efekti bul."
      },
      {
        "day": 3,
        "title": "Mikrofon perspektifi",
        "goal": "Yakınlık ve uzaklık hissi yarat",
        "duration_minutes": 25,
        "activity": "Aynı cümleyi mikrofona 10 cm'den fısıldayarak ve 1 metre geriden seslenerek iki ayrı mekân derinliği kaydet."
      },
      {
        "day": 4,
        "title": "Radyo senaryosu yazımı",
        "goal": "Görsel betimlemesiz hikâye kur",
        "duration_minutes": 30,
        "activity": "Anlatıcıya yaslanmadan yalnız diyalog ve ses efektleriyle anlaşılan 2 dakikalık kısa bir gizem sahnesi yaz."
      },
      {
        "day": 5,
        "title": "Karakter seslendirme provası",
        "goal": "İki karakteri birbirinden ayır",
        "duration_minutes": 25,
        "activity": "Yazdığın sahnedeki iki karakterin konuşma hızını, nefes aralıklarını ve vurgularını ayrı ayrı çalış."
      },
      {
        "day": 6,
        "title": "Tam bölüm kaydı",
        "goal": "Bölümü baştan sona kaydet",
        "duration_minutes": 30,
        "activity": "İster tek başına iki rolü okuyarak ister bir arkadaşını konuk alarak 2 dakikalık bölümü efektleriyle kaydet."
      },
      {
        "day": 7,
        "title": "Karanlıkta dinleme gecesi",
        "goal": "Eseri eleştirel kulakla test et",
        "duration_minutes": 20,
        "activity": "Işıkları kapatıp kaydı dinle; hangi sesin net anlaşıldığını ve nerede nefes boşluğu gerektiğini not et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: radyo tiyatrosu foley ses efektleri yapımı",
        "url": "https://www.youtube.com/results?search_query=radyo+tiyatrosu+foley+ses+efektleri+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: audio drama foley sound effects at home",
        "url": "https://www.youtube.com/results?search_query=audio+drama+foley+sound+effects+at+home",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her şeyi dış ses anlatıcıya anlattırıp ses efektlerinin büyüsünü kullanmamak",
      "Kâğıt hışırtısı çıkaracak metin sayfalarını mikrofonun tam dibinde çevirmek",
      "Konuşurken hiç duraklama koymayıp dinleyicinin sahneyi hayal etmesine fırsat vermemek"
    ],
    "quit_reasons": [
      {
        "reason": "Kendi sesimi kayıtta duyunca garipsiyorum.",
        "solution": "Bu herkesin yaşadığı akustik bir alışma sürecidir; 4–5 kısa kayıttan sonra sesini bir enstrüman gibi dinlemeye başlarsın."
      },
      {
        "reason": "Tek başıma diyalog kaydetmek zor geliyor.",
        "solution": "Başlangıçta günlük mektup, seyir defteri veya telsiz kaydı formatında tek kişilik hikâyeler yaz."
      },
      {
        "reason": "Odamda dışarıdan çok gürültü geliyor.",
        "solution": "Kayıtlarını gece geç veya sabah erken saatte, mikrofona daha yakın durup ses kazancını kısarak al."
      }
    ]
  },
  "dublaj": {
    "shortDescription": "Bir film veya animasyon karakterinin nefesini, dudak hareketini ve duygusal kırılmalarını kendi sesinle Türkçeye taşırsın. Her replikte diksiyon, zamanlama ve oyunculuğu tek nefeste birleştirirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.2,
      "discovery_curation": 0.4,
      "digital_making": 0.2,
      "relaxation": 0.35,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kapalı tip kulak üstü monitör kulaklık",
          "is_mandatory": true,
          "approx_cost": 850,
          "note": "Kendi okumanı yaparken referans sesin mikrofona sızmasını önlemek için."
        },
        {
          "item": "Giriş seviyesi USB veya kondenser masa mikrofonu",
          "is_mandatory": true,
          "approx_cost": 1250,
          "note": "Nefes, vurgu ve dudak senkronu detaylarını temiz yakalamak için."
        },
        {
          "item": "Diksiyon ve tekerleme çalışma defteri",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Zorlu sessiz harf kümelerini ve duygu geçiş notlarını kaydetmek için."
        },
        {
          "item": "Mikrofon pop filtresi (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "P ve B seslerindeki hava patlamalarını keser; mikrofona hafif yandan konuşmak da başlangıçta çok işe yarar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç nefesli kısa bir diyalog sahnesini senkronla",
      "duration_minutes": 25,
      "materials_needed": "Kulaklık, mikrofon (veya sessiz odada ses kayıt cihazı) ve kâğıda yazdığın 4 cümlelik kısa bir diyalog.",
      "home_alternative": "Henüz masa mikrofonun yoksa elindeki defterle diksiyon ve nefes senkronu çalışıp basit bir kulaklık mikrofonuyla deneme alabilirsin.",
      "steps": [
        "3 dakika boyunca 'Bırak, kırk küp...' gibi sessiz harf ağırlıklı tekerlemelerle dilini ısıt.",
        "4 cümlelik kısa bir sahneyi önce normal konuşma hızında oku; her cümlede nerede nefes alacağını eğik çizgiyle (/) işaretle.",
        "İlk cümleyi 4 saniyelik sabit bir zaman aralığına sığdıracak şekilde tempoyu ayarlayarak tekrar oku.",
        "Aynı cümleyi karakter öfkeliymiş gibi yüksek enerjiyle ama aynı 4 saniyede bitirerek kaydet.",
        "Kulaklıkla kaydını dinle; özellikle son hecelerin yutulup yutulmadığını kontrol et."
      ],
      "success_criterion": "Her kelimenin son hecesini yutmadan, belirlediğin 4 saniyelik zaman penceresine duyguyla tam oturan bir kayıt aldın.",
      "expected_outcome": "Hem diksiyon netliğini hem zamanlama disiplinini ölçtüğün ilk dublaj demosu.",
      "safety_note": "Çığlık veya öfke sahnelerini peş peşe deneme; ses tellerini dinlendirip ılık su iç."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Diksiyon ve son hece disiplini",
        "goal": "Kelimeleri temiz bitir",
        "duration_minutes": 25,
        "activity": "İlk deneme rehberini uygula; son hecelerin düşmemesine dikkat ederek 4 cümlelik metni kaydet."
      },
      {
        "day": 2,
        "title": "Nefes ve duygu efekti (walla)",
        "goal": "Sözsüz tepkileri seslendir",
        "duration_minutes": 25,
        "activity": "Şaşırma, iç çekme, koşma sonrası nefes nefese kalma ve gülümseyerek konuşma tepkilerini ayrı ayrı kaydet."
      },
      {
        "day": 3,
        "title": "Zaman penceresi (ritmo)",
        "goal": "Metni sabit süreye oturt",
        "duration_minutes": 25,
        "activity": "10 saniyelik bir tiradı ne hızlı ne yavaş kalmadan tam 10. saniyede bitecek biçimde 5 kez prova et."
      },
      {
        "day": 4,
        "title": "Okuma tonundan kurtul",
        "goal": "Doğal konuşma ritmini yakala",
        "duration_minutes": 25,
        "activity": "Metni kâğıttan gözünle hızlıca alıp mikrofona bakmadan el-kol eşliğiyle gerçek bir sohbetmiş gibi oku."
      },
      {
        "day": 5,
        "title": "Animasyon ve gerçekçi ton",
        "goal": "İki farklı türde karakter kur",
        "duration_minutes": 25,
        "activity": "Aynı kısa metni önce abartılı ve enerjik bir çizgi karakter gibi, ardından sakin bir belgesel/film karakteri gibi oku."
      },
      {
        "day": 6,
        "title": "Çoklu replik sahne denemesi",
        "goal": "Senkron ve duygu geçişini birleştir",
        "duration_minutes": 35,
        "activity": "6–8 replikli kısa bir sahneyi nefes işaretleriyle baştan sona duraksamadan tek seferde kaydet."
      },
      {
        "day": 7,
        "title": "Eleştirel kulak kontrolü",
        "goal": "Gelişim alanlarını belirle",
        "duration_minutes": 20,
        "activity": "Aldığın kayıtları sırayla dinleyip 'R', 'S', 'Ş' seslerinin temizliğini ve vurgu doğallığını defterine not et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: dublaj ve seslendirme teknikleri diksiyon senkron",
        "url": "https://www.youtube.com/results?search_query=dublaj+ve+seslendirme+teknikleri+diksiyon+senkron",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: voice acting lip sync dubbing techniques beginners",
        "url": "https://www.youtube.com/results?search_query=voice+acting+lip+sync+dubbing+techniques+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Dudak senkronunu yakalamaya çalışırken tüm duyguyu kaybedip mekanik hızda okumak",
      "Mikrofona tam dik açıyla üfleyip 'P' ve 'B' harflerinde patlama sesi çıkarmak",
      "Karakter nefes alırken veya yutkunurken araya girmeyi unutmak"
    ],
    "quit_reasons": [
      {
        "reason": "Okurken spiker gibi yapay duyuluyorum.",
        "solution": "Mikrofon başında sabit durma; ellerini kullanarak gerçekten bir arkadaşına anlatırmış gibi konuş."
      },
      {
        "reason": "Ağız kapanışına cümleyi yetiştiremiyorum.",
        "solution": "Önce metni yüksek sesle iki kez okuyup dili çözdükten sonra süreye uymayı dene."
      },
      {
        "reason": "Evde stüdyo akustiği yok.",
        "solution": "Mikrofonun arkasına kalın bir yastık veya açık bir gardırop kapağı koymak yankıyı büyük ölçüde çözer."
      }
    ]
  },
  "jonglorluk": {
    "shortDescription": "Üç topu ritmik yaylar çizerek havada döndürürken dikkatin yalnızca o anki uçuşa odaklanır ve zihindeki tüm gürültü susar. Her yeni yakalama refleksini ve koordinasyonunu gözle görülür biçimde keskinleştirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.55,
      "physical_movement": 0.9,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "3’lü başlangıç jonglör topu seti (yumuşak beanbag)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Yere düştüğünde uzağa yuvarlanmayan, ele rahat oturan yumuşak dolgulu toplar."
        },
        {
          "item": "Kırılacak eşyadan uzak oda alanı",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Tavan lambasından uzak, önünde yatak veya koltuk bulunan bir yer topları eğilip almayı kolaylaştırır."
        },
        {
          "item": "Başlangıç jonglör eşarp seti (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Havada yavaş süzülen hafif tüller özellikle çocuklarla veya ilk el-göz alışkanlığında kolaylık sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek toptan iki topa çapraz geçişi oturt",
      "duration_minutes": 15,
      "materials_needed": "3 adet yumuşak jonglör topu (yoksa 3 adet sıkıca toplanmış rulo çorap veya küçük mandalina).",
      "home_alternative": "Topların gelmesini beklemeden 3 çift kalın çorabı sıkı top haline getirip hemen aynı gün başlayabilirsin.",
      "steps": [
        "Yatağının veya koltuğunun kenarına yüzün yatağa dönük biçimde ayakta dur.",
        "Tek topu sağ elinden sol eline, tepe noktası gözlerinin biraz üstünde olacak şekilde 10 kez atıp yakala.",
        "Şimdi iki eline birer top al; sağ elindeki topu sola at ve o top tepe noktasına ulaştığı an sol elindeki topu sağa at.",
        "Aralarda 'at - at - yakala - yakala' ritmini sessizce sayarak iki topun havada çarpışmamasını sağla.",
        "Sol elle başlamayı da 10 kez tekrar edip her iki elinin atış yüksekliğini eşitle."
      ],
      "success_criterion": "İki topla 'at-at-yakala-yakala' çapraz değişimini iki elden de başlatıp toplar çarpışmadan 5 kez üst üste yapabildin.",
      "expected_outcome": "Üç toplu kaskad (cascade) akışının %80'ini oluşturan çapraz zamanlamayı çözdün.",
      "safety_note": "Çalışırken avize, cam vazo ve televizyona en az 2 metre mesafe bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tek ve iki top temeli",
        "goal": "Çapraz yay ve zamanlamayı kur",
        "duration_minutes": 15,
        "activity": "İlk deneme rehberindeki tek top ve iki top 'at-at-yakala-yakala' çalışmasını yatak önünde uygula."
      },
      {
        "day": 2,
        "title": "Üçüncü topa ilk giriş (flash)",
        "goal": "3 atış 3 yakalama yap",
        "duration_minutes": 20,
        "activity": "Bir eline iki, diğerine bir top al; iki top tutan elden başlayıp 3 topu art arda at ve üçünü de yakalayıp dur."
      },
      {
        "day": 3,
        "title": "Zayıf elle başlangıç",
        "goal": "İki eli de eşitle",
        "duration_minutes": 15,
        "activity": "Üç toplu flash çalışmasını bu kez zayıf elinde iki top tutarak başlat ve atış yüksekliğini koru."
      },
      {
        "day": 4,
        "title": "Dört atışa uzat",
        "goal": "Döngünün dördüncü halkasını ekle",
        "duration_minutes": 20,
        "activity": "3 atışı yakaladıktan sonra durmak yerine 4. topu da fırlatıp yakalamaya odaklan; ritmi bozmadan say."
      },
      {
        "day": 5,
        "title": "Altı yakalamalık seri",
        "goal": "İlk gerçek kaskad akışı",
        "duration_minutes": 20,
        "activity": "Gözlerini ellerine değil topların en yüksek tepe noktasına sabitleyerek 6–8 yakalamalık seri kovala."
      },
      {
        "day": 6,
        "title": "Öne kaçmayı düzelt",
        "goal": "Duruş ve omuz sabitleme",
        "duration_minutes": 15,
        "activity": "Dirseklerini gövdenin yanında tutup ellerini ileri uzatmadan 10 yakalamalık temiz seriler dene."
      },
      {
        "day": 7,
        "title": "İlk 15 saniyelik akış",
        "goal": "Ritmi kesintisiz sürdür",
        "duration_minutes": 15,
        "activity": "Hafta boyunca edindiğin tüm alışkanlıklarla üç toplu kaskadı durmadan 15–20 yakalama boyunca döndür."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: 3 topla jonglörlük nasıl öğrenilir başlangıç",
        "url": "https://www.youtube.com/results?search_query=3+topla+jongl%C3%B6rl%C3%BCk+nas%C4%B1l+%C3%B6%C4%9Frenilir+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to juggle 3 balls step by step beginners",
        "url": "https://www.youtube.com/results?search_query=how+to+juggle+3+balls+step+by+step+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İki topta ikinci topu atmak yerine alttan yan eline hızlıca kaydırmak",
      "Atış sırasında ellerini gövdenden öne doğru itip topların peşinden yürümek",
      "Toplar eline düşene kadar gözle takip edip sıradaki atışı kaçırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Üçüncü topu elime alınca her şey karışıyor.",
        "solution": "3 topta sürekli dönmeye çalışma; sadece 3 atıp yakalayıp durduğun 'flash' alıştırmasını birkaç gün pekiştir."
      },
      {
        "reason": "Sürekli yere düşen topları toplamaktan yoruluyorum.",
        "solution": "Mutlaka yatağının veya koltuğunun önünde durarak çalış; toplar bel hizanda kalır."
      },
      {
        "reason": "Sol elim çok dengesiz atıyor.",
        "solution": "Her seansın ilk 5 dakikasını yalnızca sol elinle tek top atıp sağla yakalamaya ayır."
      }
    ]
  },
  "sahne-dekoru-tasarimi": {
    "shortDescription": "Bir oyunun geçtiği dünyayı önce ölçekli bir kutu maketinin içinde üç boyutlu olarak inşa edip oyuncuların yürüyeceği kapıları, merdivenleri ve atmosferi tasarlarsın. Mimarlık ile tiyatronun büyülü kesişimidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.8,
      "creativity": 0.95,
      "physical_movement": 0.45,
      "discovery_curation": 0.5,
      "digital_making": 0.1,
      "relaxation": 0.4,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "5 mm fotoblok (maket kartonu) ve gri mukavva paketi",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Ölçekli sahne kutusu (black box) ve dekor duvarlarını inşa etmek için."
        },
        {
          "item": "Kesim matı (A3), metal cetvel ve maket bıçağı",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Masaya zarar vermeden gönyeli duvarlar ve pencere boşlukları kesmek için."
        },
        {
          "item": "Hızlı maket tutkalı ve temel akrilik boya seti",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Parçaları sağlam birleştirmek ve duvarlara eskitme ya da renk dokusu vermek için."
        },
        {
          "item": "1:25 ölçekli karton insan silüeti (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 110,
          "note": "Kendin de ince kartondan 7 cm boyunda bir insan figürü kesip ölçek referansı yapabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "1:25 ölçekli ilk sahne kutusu ve tek duvarı kur",
      "duration_minutes": 25,
      "materials_needed": "Kalın karton veya fotoblok, metal cetvel, maket bıçağı, yapıştırıcı ve kurşun kalem.",
      "home_alternative": "Maket kartonun henüz yoksa evdeki sağlam bir kargo kutusundan yan ve taban duvarları kesip bantlayarak ilk siyah kutu (black box) modelini yapabilirsin.",
      "steps": [
        "1:25 ölçekli zemin için kartondan 32x24 cm'lik (gerçekte 8x6 metrelik bir sahne) bir taban kes.",
        "Ölçek referansı olması için ayrı bir kartondan 7 cm boyunda (1.75 m insan boyu) dik duran bir insan silüeti kes.",
        "Sahnenin arka fonu için 32 cm genişliğinde, 16 cm yüksekliğinde bir ana duvar kes ve ortasına insan figüründen biraz yüksek bir kapı açıklığı çizip çıkar.",
        "Taban ile arka duvarı dik açıyla birbirine tutkal veya kâğıt bantla sabitle.",
        "İnsan silüetini kapının önüne koyup mekânın oyuncu üzerindeki büyüklük hissini göz hizasına inerek incele."
      ],
      "success_criterion": "Ölçekli insan silüetinle orantılı, kapı boşluğu açılmış ve ayakta dik duran ilk mini sahne maketini kurdun.",
      "expected_outcome": "Bir tiyatro sahnesinin ölçek, giriş-çıkış aksı ve hacim mantığını gösteren ilk fiziksel maket kutusu.",
      "safety_note": "Maket bıçağıyla keserken sol elini kesinlikle metal cetvelin kesim hattından uzak tut ve hep gövdeden dışa doğru çek."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ölçekli sahne kutusu",
        "goal": "1:25 zemin ve arka duvar kur",
        "duration_minutes": 30,
        "activity": "İlk deneme rehberindeki adımlarla sahne tabanını, arka kapılı duvarını ve 7 cm'lik oyuncu figürünü oluştur."
      },
      {
        "day": 2,
        "title": "Oyun metni ve ihtiyaç listesi",
        "goal": "Mekânın işlevlerini çıkar",
        "duration_minutes": 30,
        "activity": "Sevdiğin tek perdelik bir oyundan sahneyi oku; '2 giriş, 1 masa, 1 yükselti' gibi zorunlu dekor ihtiyaçlarını listele."
      },
      {
        "day": 3,
        "title": "Üstten yerleşim krokisi",
        "goal": "Oyuncu yürüyüş yollarını aç",
        "duration_minutes": 30,
        "activity": "Maket tabanının içine kâğıt koyup dekor parçalarının nereye geleceğini eskizle; giriş-çıkış koridorlarının açık kaldığını kontrol et."
      },
      {
        "day": 4,
        "title": "Yükselti ve mobilya kesimi",
        "goal": "Sahneye katman ve derinlik ekle",
        "duration_minutes": 40,
        "activity": "Karton veya fotobloktan 2–3 cm yüksekliğinde bir sahne platformu, merdiven basamakları ve temel bir masa-sandalye kes."
      },
      {
        "day": 5,
        "title": "Renk ve doku uygulaması",
        "goal": "Mekânın ruhunu boya",
        "duration_minutes": 40,
        "activity": "Duvar ve zemini hikâyenin atmosferine uygun akrilik tonlarla boyayıp sünger dokusuyla eskitme yap."
      },
      {
        "day": 6,
        "title": "Birleştirme ve cephe detayı",
        "goal": "Tüm parçaları sahneye yerleştir",
        "duration_minutes": 40,
        "activity": "Yan duvarları, pencere çerçevesini veya perde kanatlarını yapıştırıp mobilyaları sahneye konumlandır."
      },
      {
        "day": 7,
        "title": "Seyirci gözüyle kontrol",
        "goal": "Görüş açılarını test et",
        "duration_minutes": 25,
        "activity": "Gözünü maketin ön ortasına, sağ ve sol yan koltuk hizalarına indirip her açıdan kapının ve oyuncunun göründüğünü doğrula."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tiyatro sahne dekor tasarımı maket yapımı",
        "url": "https://www.youtube.com/results?search_query=tiyatro+sahne+dekor+tasar%C4%B1m%C4%B1+maket+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: theater set design scale model box tutorial",
        "url": "https://www.youtube.com/results?search_query=theater+set+design+scale+model+box+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ölçek figürü kullanmadan mobilyaları çok büyük veya çok küçük kesmek",
      "Sahnede en ön kenara yüksek dekor koyup yan koltuklardaki seyircinin görüşünü kapatmak",
      "Oyuncuların sahneye hızlı giriş çıkış yapacağı kulis boşluklarını planlamamak"
    ],
    "quit_reasons": [
      {
        "reason": "Kartondan düzgün dik açılı duvar kesemiyorum.",
        "solution": "Kartonu tek hamlede kesmeye çalışma; hafifçe 3 kez geçip cetveli sıkı bastır."
      },
      {
        "reason": "Çok detaylı mobilya yapamadığım için hevesim kaçıyor.",
        "solution": "Tiyatro dekor maketinde amaç ince biblo yapmak değil, kütle ve oran göstermektir; beyaz ya da gri yalın formlar çok profesyonel durur."
      },
      {
        "reason": "Bu maketi gerçek sahneye nasıl taşırım bilmiyorum.",
        "solution": "Yaptığın maketi yakınındaki amatör tiyatro veya okul kulübü yönetmenine göster; fikirlerin somutlaşması hemen iş birliği kapısı açar."
      }
    ]
  },
  "turk-halk-oyunlari": {
    "shortDescription": "Davul zurnanın ya da bağlamanın ritmine omuz omuza katılıp yüzyıllardır yaşayan bir coğrafyanın enerjisini adımlarınla taşırsın. Tek bir temel figürü kavradığın an kendini topluluğun kalbinde bulursun.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.55,
      "physical_movement": 1,
      "discovery_curation": 0.7,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Esnek ve kaymaz tabanlı antrenman/folklor ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 900,
          "note": "Diz ve ayak bileği darbelerini emen, zeminde güvenli dönüş sağlayan rahat tabanlı ayakkabı."
        },
        {
          "item": "İnce pamuklu halay / oyun mendili",
          "is_mandatory": true,
          "approx_cost": 70,
          "note": "Halay başında veya kol figürlerinde ritmi ve el çizgisini belirginleştirmek için."
        },
        {
          "item": "Halk eğitim veya belediye topluluğu kaydı (opsiyonel)",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Halk eğitim merkezleri ve belediye ekiplerinin büyük bölümü yıl boyu ücretsiz eğitim sunar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dört sayımlı temel düz halay adımını oturt",
      "duration_minutes": 20,
      "materials_needed": "Kaymaz rahat ayakkabı, orta tempolu bir halk müziği kaydı ve 2 metrelik boş zemin.",
      "home_alternative": "Salonda halıyı kenara çekip evdeki temiz tabanlı spor ayakkabınla müziğin ritmine göre hemen deneyebilirsin.",
      "steps": [
        "3 dakika ayak bileklerini çevirip dizlerini hafifçe büküp açarak eklemlerini ısıt.",
        "Kollarını yanlardan hafifçe bükülü tut; avuçların hayali bir halka arkadaşına tutunuyormuş gibi dursun.",
        "Müziği açıp vuruşları '1 - 2 - 3 - 4' diye say: 1'de sağ ayağını yana aç, 2'de sol ayağını yanına kapat, 3'te tekrar sağa bas, 4'te sol ayağını basmadan öne hafifçe çek.",
        "Aynı adımı bu kez dizlerini her vuruşta hafifçe yaylandırarak (esneyerek) 1 dakika boyunca kesintisiz tekrarla.",
        "Adımlar oturduğunda kollarını dirsekten hafifçe öne-arkaya ritmik sallayarak bütünlüğü kur."
      ],
      "success_criterion": "Ayaklarına bakmadan ve ritimden düşmeden 4 sayımlı temel halay adımını 1 dakika boyunca diz esnemesiyle uyumlu yapabildin.",
      "expected_outcome": "Herhangi bir halk oyunları topluluğunda veya düğün halkasında güvenle sıraya girebileceğin ilk temel adım.",
      "safety_note": "Sert beton zeminde çıplak ayakla veya ince terlikle zıplama; diz kapağı ve aşil tendonunu korumak için mutlaka yumuşak tabanlı ayakkabı giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Temel 4 sayımlı adım",
        "goal": "Ayak ritmini müziğe kilitle",
        "duration_minutes": 20,
        "activity": "İlk deneme rehberindeki ısınmayı ve 4 sayımlı temel halay adımını ayakkabıyla uygula."
      },
      {
        "day": 2,
        "title": "Diz esnemesi ve omuz duruşu",
        "goal": "Oyuna yöre tavrı kat",
        "duration_minutes": 20,
        "activity": "Adımları atarken gövdeni kaskatı tutmak yerine her vuruşta hafifçe esneyip omuzlarını dik ve rahat tut."
      },
      {
        "day": 3,
        "title": "Geriye ve yana dönüş geçişi",
        "goal": "Yön değiştirmeyi öğren",
        "duration_minutes": 20,
        "activity": "Temel adıma 4. vuruştan sonra sol ayakla geriye küçük bir çapraz basış ekleyerek ileri-geri hareketlen."
      },
      {
        "day": 4,
        "title": "Kol tutuşu ve senkron",
        "goal": "El ve ayak eşzamanlılığı kur",
        "duration_minutes": 20,
        "activity": "Eline bir mendil alıp adımların güçlü vuruşlarında elleri omuz hizasına kaldırıp indirme çalışması yap."
      },
      {
        "day": 5,
        "title": "Yöre araştırması ve seçim",
        "goal": "Sana en yakın yöre ritmini bul",
        "duration_minutes": 25,
        "activity": "Halay, zeybek, bar ve horon gibi farklı yörelerin temel yürüyüş hızlarını dinle; yakınındaki bir halk eğitim/belediye ekibini araştır."
      },
      {
        "day": 6,
        "title": "Topluluk provası veya uzun set",
        "goal": "Kesintisiz kondisyon kur",
        "duration_minutes": 55,
        "activity": "Bir halk oyunları ekibinin deneme dersine katıl ya da evde ısınma ve soğumayla birlikte 3 farklı parçada tempolu pratik yap."
      },
      {
        "day": 7,
        "title": "Haftalık tekrar ve esneme",
        "goal": "Kasları rahatlat, adımı pekiştir",
        "duration_minutes": 20,
        "activity": "Sevdiğin tek bir türkü boyunca öğrendiğin temel figürü hiç durmadan oyna, ardından baldır ve bel esnetmesiyle kapat."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için temel halay ve halk oyunları adımları",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+temel+halay+ve+halk+oyunlar%C4%B1+ad%C4%B1mlar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Turkish folk dance halay basic steps tutorial",
        "url": "https://www.youtube.com/results?search_query=Turkish+folk+dance+halay+basic+steps+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Oynarken sürekli yere kendi ayaklarına bakıp duruşu ve uyumu bozmak",
      "Dizleri tamamen kilitleyip adımları sert ve robotsu biçimde atmak",
      "Yanındaki dansçının kolunu gereğinden sert çekip omuzları yormak"
    ],
    "quit_reasons": [
      {
        "reason": "Herkes senkronize oynarken ben ayakları şaşırıyorum.",
        "solution": "Kalabalıkta sıranın ortasına değil, deneyimli bir kişinin hemen yanına geçip onun diz hareketini göz ucuyla takip et."
      },
      {
        "reason": "Kondisyonum çabuk düşüyor.",
        "solution": "Hızlı oyunlar yerine önce zeybek veya ağır halay gibi temposu daha oturaklı yörelerle nefesini alıştır."
      },
      {
        "reason": "Grup ortamına girmekte çekingenim.",
        "solution": "Belediye ve halk eğitim kursları her dönem sıfırdan başlayan sınıflar açar; herkesin aynı seviyede olduğu başlangıç grubuna katıl."
      }
    ]
  },
  "arjantin-tangosu": {
    "shortDescription": "Arjantin tangosunda müziğin akışına göre yürüyüşünü partnerinle aynı nefeste buluşturursun. İlk günden tek başına bile eksenini ve ağırlık aktarımını hissederek zarif bir başlangıç yapabilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.6,
      "physical_movement": 0.85,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 1600,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi Arjantin tangosu deneme dersi",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "İlk derste eşli yürüyüşün temel mantığını eğitmenle güvenli biçimde kavrarsın."
        },
        {
          "item": "Kaygan tabanlı düz ayakkabı veya kalın pamuklu çorap",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evde pratik yaparken parkede dönmeyi kolaylaştırmak için kalın çorap yeterlidir."
        },
        {
          "item": "Süet tabanlı tango çalışma ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 2200,
          "note": "Düzenli milonga ve pratik gecelerine katılmaya karar verdiğinde düşünebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tango yürüyüşü ve eksen dengesini kur",
      "duration_minutes": 15,
      "materials_needed": "Kaygan bir parke zemin, kalın çorap ve yavaş tempolu bir tango parçası.",
      "home_alternative": "Salona gitmeden evdeki koridor boyunca çıplak ayakla veya çorapla ağırlık aktarımı ve pivot çalışabilirsin.",
      "steps": [
        "Ayaklarını kalça genişliğinden biraz dar tutup dizlerini kilitlemeden dik dur.",
        "Gövdeni hafifçe öne doğru merkezleyip ağırlığını tamamen sol ayağına ver.",
        "Sağ ayağını yerden kesmeden öne uzat ve topuğun değil parmak ucun üzerinden zemini hissederek adım at.",
        "Adım tamamlandığında gövdeni iki ayağın arasına bırakmadan doğrudan yeni destek ayağına taşı.",
        "Tek ayak üzerinde dengede kalarak gövdeni sağa ve sola çeyrek tur döndürüp pivot hissini dene."
      ],
      "success_criterion": "Bir parça boyunca sendelemeden öne ve geriye beşer kontrollü tango adımı attın.",
      "expected_outcome": "Partnerle tutuşa geçmeden önce kendi eksenini koruyabildiğin akıcı bir yürüyüş hissi.",
      "safety_note": "Dönerken dizini burkmamak için tabanın zemine yapışmadığından emin ol; belini geriye kırma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve eksen",
        "goal": "Ağırlık merkezini hisset",
        "duration_minutes": 25,
        "activity": "Ayna karşısında dik duruşu bul, bir ayaktan diğerine sessizce ağırlık aktarmayı dene."
      },
      {
        "day": 2,
        "title": "Müzikle yürüyüş",
        "goal": "Vuruşları adımla yakala",
        "duration_minutes": 25,
        "activity": "İki klasik tango parçası dinleyip odada ritme uyarak yavaş ve akıcı yürüyüş yap."
      },
      {
        "day": 3,
        "title": "Pivot ve ocho temeli",
        "goal": "Dönüş eksenini koru",
        "duration_minutes": 20,
        "activity": "Sandalye sırtından hafif destek alarak tek ayak üstünde kalça ve gövde dönüşünü çalış."
      },
      {
        "day": 4,
        "title": "Kare adım akışı",
        "goal": "Yan ve arka adımı bağla",
        "duration_minutes": 25,
        "activity": "Yerde hayali bir dikdörtgen çizerek yan, ileri, yan ve geri adımları duraksamadan birleştir."
      },
      {
        "day": 5,
        "title": "Deneme dersi",
        "goal": "Eşli iletişimi tat",
        "duration_minutes": 50,
        "activity": "Yakınındaki bir stüdyoda başlangıç deneme dersine katıl veya evde müzikte duraklamaları çalış."
      },
      {
        "day": 6,
        "title": "Müzik dinleme",
        "goal": "Orkestra farklarını tanı",
        "duration_minutes": 20,
        "activity": "Di Sarli ve D'Arienzo parçalarını dinleyip hızlı ve yavaş bölümlerde nasıl adım atacağını hayal et."
      },
      {
        "day": 7,
        "title": "Haftalık toparlama",
        "goal": "Akışı keyifle pekiştir",
        "duration_minutes": 25,
        "activity": "Sevdiğin bir tango parçasında öğrendiğin yürüyüş, duruş ve dönüşleri serbestçe birleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: arjantin tangosu temel yürüyüş başlangıç",
        "url": "https://www.youtube.com/results?search_query=arjantin+tangosu+temel+y%C3%BCr%C3%BCy%C3%BC%C5%9F+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: argentine tango basic walk posture beginners",
        "url": "https://www.youtube.com/results?search_query=argentine+tango+basic+walk+posture+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Adım atarken gövdeyi geride bırakıp bacağı savurmak",
      "Sürekli aşağıya, ayaklara bakarak omuzları düşürmek",
      "Partneri yönlendirirken veya takip ederken kollarla çekişmek"
    ],
    "quit_reasons": [
      {
        "reason": "Karmaşık figürleri aklımda tutamıyorum.",
        "solution": "İlk ay figür sayısını üçle sınırla ve tüm dikkatini yürüyüş kalitesine ver."
      },
      {
        "reason": "Pratik gecelerinde kendimi yetersiz hissediyorum.",
        "solution": "Milonga yerine önce ders sonrası yapılan rahat pratik saatlerine katıl."
      },
      {
        "reason": "Partnerim yok, yalnız başlamak zor geliyor.",
        "solution": "Başlangıç sınıflarının neredeyse tamamı eş değişimli ilerler; tek gitmek en doğal başlangıçtır."
      }
    ]
  },
  "lindy-hop": {
    "shortDescription": "1930'ların neşeli swing caz ritimlerine eşlik eden Lindy Hop'ta yaylanarak zıplar, doğaçlama yapar ve yüzünde kocaman bir gülümsemeyle dans edersin. Tek başına temel ritim adımlarını öğrenmek bile enerjini anında yükseltir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.55,
      "creativity": 0.7,
      "physical_movement": 0.9,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 1400,
      "starter_kit": [
        {
          "item": "Lindy Hop başlangıç deneme dersi veya sosyal dans girişi",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Sosyal dans kültürünü ve temel 6'lı ritmi grup içinde hızla yakalamanı sağlar."
        },
        {
          "item": "Düz tabanlı rahat bez veya deri sneaker",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Zıplama ve kayma hareketleri için dolabındaki düz tabanlı bir ayakkabıyı kullanabilirsin."
        },
        {
          "item": "Yedek pamuklu tişört ve su matarası",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Tempolu swing şarkılarında terlemek çok doğal; yedek tişört sosyal dansta hayat kurtarır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Swing bounce ve 6 sayılık temel adımı kur",
      "duration_minutes": 15,
      "materials_needed": "Düz tabanlı ayakkabı veya çorap, telefon hoparlörü ve orta tempolu bir swing parçası.",
      "home_alternative": "Tamamen evde, 2 metrekarelik bir alanda müziği açıp solonun temel adım kalıplarını çalışabilirsin.",
      "steps": [
        "Ayaklarını omuz genişliğinde aç, dizlerini hafif bük ve yerle bağını koparmadan aşağı doğru yumuşakça yaylan.",
        "1-2 sayılarında sol ayağınla geriye küçük bir rock step atıp ağırlığını hemen sağ ayağına geri getir.",
        "3 ve 4 sayılarında sol-sağ-sol şeklinde yerinde hızlı bir üçlü adım (triple step) yap.",
        "5 ve 6 sayılarında sağ-sol-sağ şeklinde ikinci üçlü adımı tamamla.",
        "Müziği açıp bu 6 sayılık döngüyü kollarını serbest bırakarak 3 dakika boyunca tekrarla."
      ],
      "success_criterion": "Bir swing şarkısı boyunca bounce ritmini kaybetmeden 6 sayılık rock-step ve triple-step döngüsünü sürdürdün.",
      "expected_outcome": "Partnerle tutuşa geçmeye hazır, ritmik ve neşeli bir temel hareket akışı.",
      "safety_note": "Zemin kaygansa çorap yerine temiz tabanlı spor ayakkabı giy ve dizlerini kilitlemeden yaylan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bounce hissi",
        "goal": "Swing ritmini bedene al",
        "duration_minutes": 20,
        "activity": "İki swing parçası boyunca sadece dizlerden yaylanmayı ve vuruşlara el çırpmayı dene."
      },
      {
        "day": 2,
        "title": "Rock step ve üçlü adım",
        "goal": "6 sayılık kalıbı oturt",
        "duration_minutes": 25,
        "activity": "Sayarak ve ardından müzikle 6 sayılık temel Lindy Hop adımını çalış."
      },
      {
        "day": 3,
        "title": "Charleston adımı",
        "goal": "Tekme ve dokunuşları ekle",
        "duration_minutes": 25,
        "activity": "8 sayılık temel solo Charleston adımını yavaş tempoda aynada tekrarla."
      },
      {
        "day": 4,
        "title": "Caz kökleri",
        "goal": "Solo caz figürü öğren",
        "duration_minutes": 20,
        "activity": "Suzie Q veya Shorty George gibi eğlenceli bir solo caz adımını temel ritmin arasına ekle."
      },
      {
        "day": 5,
        "title": "Grup dersi",
        "goal": "Partnerle bağlantıyı dene",
        "duration_minutes": 50,
        "activity": "Yerel bir swing dans topluluğunun başlangıç dersine katıl; evdeysen iki kalıbı 8 sayılık geçişle birleştir."
      },
      {
        "day": 6,
        "title": "Müzik keşfi",
        "goal": "Farklı tempolara uyum sağla",
        "duration_minutes": 20,
        "activity": "Count Basie ve Ella Fitzgerald dinleyerek yavaş ve orta tempo farkını adımla test et."
      },
      {
        "day": 7,
        "title": "Serbest dans partisi",
        "goal": "Haftayı eğlenerek kapat",
        "duration_minutes": 25,
        "activity": "En sevdiğin üç swing parçasını arka arkaya açıp hiç durmadan doğaçlama dans et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: lindy hop temel adımlar başlangıç",
        "url": "https://www.youtube.com/results?search_query=lindy+hop+temel+ad%C4%B1mlar+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: lindy hop 6 count basic triple step tutorial",
        "url": "https://www.youtube.com/results?search_query=lindy+hop+6+count+basic+triple+step+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yukarı doğru zıplayıp kafayı hoplatmak yerine yere doğru esnememek",
      "Rock step atarken gövdeyi aşırı geriye yaslayıp dengeyi bozmak",
      "Üçlü adımları çok büyük atıp ritmin gerisinde kalmak"
    ],
    "quit_reasons": [
      {
        "reason": "8 sayılık swing-out figürü çok karışık geliyor.",
        "solution": "İlk birkaç hafta sadece 6 sayılık temel adımlarla sosyal dansta eğlenmeye odaklan."
      },
      {
        "reason": "Çok çabuk yorulup terliyorum.",
        "solution": "Adımlarını küçült; küçük adımlar hem daha hızlı hem daha az yorucudur."
      },
      {
        "reason": "Yeni insanlarla dans etmeye utanıyorum.",
        "solution": "Ders öncesi veya hemen sonrasında aynı yeni başlayan arkadaşlarınla bir şarkı dans ederek başla."
      }
    ]
  },
  "hip-hop-dansi": {
    "shortDescription": "Hip hop dansında bas vuruşlarını göğsün, omuzların ve dizlerinle yakalayıp sokağın enerjisini kendi stiline dönüştürürsün. Evde tek bir aynaya veya cama bakarak bile ilk groove hissini hemen yakalayabilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.6,
      "creativity": 0.85,
      "physical_movement": 0.9,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Temiz tabanlı spor ayakkabı ve bol eşofman",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Dolabındaki rahat kıyafetlerle sıfır masrafla hemen çalışmaya başlayabilirsin."
        },
        {
          "item": "Telefon sabitleyici mini tripod",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Kendini kayda alıp kol ve diz açılarını görmek gelişimini ciddi şekilde hızlandırır."
        },
        {
          "item": "Stüdyo başlangıç açık sınıf (drop-in) dersi",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Evdeki temeli oturttuktan sonra grup enerjisiyle koreografi denemek istersen tercih edebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Temel bounce ve two-step groove yakala",
      "duration_minutes": 15,
      "materials_needed": "Rahat kıyafet, kaymayan zemin ve orta tempolu bir hip hop beat'i.",
      "home_alternative": "Oturma odasında iki adımlık boşluk açman çalışmaya başlaman için fazlasıyla yeterli.",
      "steps": [
        "Ayaklarını omuz genişliğinden biraz fazla aç, dizlerini yumuşat ve omuzlarını serbest bırak.",
        "Beat'in her vuruşunda dizlerini hafifçe kırarak aşağı doğru ritmik bir bounce hareketi başlat.",
        "Sağ ayağınla sağa bir adım atıp sol ayağını yanına dokundur, ardından sola doğru aynısını yap (two-step).",
        "Her adımda göğsünü hafifçe öne veya yana düşürerek üst bedenini adıma dahil et.",
        "Son 3 dakikada tempoyu bozmadan başını ve kollarını doğal şekilde groove'a bırak."
      ],
      "success_criterion": "Bir şarkı boyunca diz bounce'unu kesmeden sağa ve sola akıcı two-step yaptın.",
      "expected_outcome": "Üstüne başka figürler ekleyebileceğin rahat ve özgüvenli bir hip hop groove temeli.",
      "safety_note": "Zıplama ve sert duruşlardan önce ayak bileklerini ve dizlerini 2 dakika dairesel hareketlerle ısıt."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bounce ve rock",
        "goal": "Temel ritim hissini kur",
        "duration_minutes": 25,
        "activity": "Sadece aşağı bounce, yukarı bounce ve göğüs rock hareketini farklı beat'lerde çalış."
      },
      {
        "day": 2,
        "title": "Two-step ve step-touch",
        "goal": "Ayak geçişlerini rahatlat",
        "duration_minutes": 25,
        "activity": "Two-step'in içine diz açma ve hafif vücut eğimi ekleyerek akışı yumuşat."
      },
      {
        "day": 3,
        "title": "Old school parti adımları",
        "goal": "Klasik iki figür öğren",
        "duration_minutes": 30,
        "activity": "Running Man ve Bart Simpson adımlarını yavaşça bölerek 8 sayılık döngüde birleştir."
      },
      {
        "day": 4,
        "title": "İzolasyon kontrolü",
        "goal": "Göğüs ve omuzu ayır",
        "duration_minutes": 20,
        "activity": "Alt bedeni sabit tutup sadece göğüs kafesini ve omuzları ritme göre hareket ettir."
      },
      {
        "day": 5,
        "title": "Kısa kombinasyon",
        "goal": "Adımları birbirine bağla",
        "duration_minutes": 30,
        "activity": "Öğrendiğin parti adımlarını sevdiğin bir şarkının 16 sayılık nakaratına yerleştir."
      },
      {
        "day": 6,
        "title": "Video ile kontrol",
        "goal": "Kendi stilini gözlemle",
        "duration_minutes": 25,
        "activity": "Kısa kombinasyonunu telefona kaydet, izleyip en beğendiğin hareketi daha belirgin hale getir."
      },
      {
        "day": 7,
        "title": "Serbest cypher",
        "goal": "Doğaçlama cesareti kazan",
        "duration_minutes": 25,
        "activity": "Rastgele iki hip hop parçası açıp hiç durmadan sadece bildiğin groove ile freestyle yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hip hop dans başlangıç temel adımlar",
        "url": "https://www.youtube.com/results?search_query=hip+hop+dans+ba%C5%9Flang%C4%B1%C3%A7+temel+ad%C4%B1mlar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hip hop dance groove foundation beginners tutorial",
        "url": "https://www.youtube.com/results?search_query=hip+hop+dance+groove+foundation+beginners+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bounce yapmadan dümdüz bacaklarla sadece el kol sallamak",
      "Aynaya bakarken omuzları kulaklara doğru kasıp boynu germek",
      "Her hareketi yarım bırakıp bir sonraki adıma aceleyle geçmek"
    ],
    "quit_reasons": [
      {
        "reason": "Videodaki dansçılar gibi havalı görünemiyorum.",
        "solution": "Hızlı koreografiler yerine tek bir temel groove'u iki gün sindirerek çalış."
      },
      {
        "reason": "Koreografiler çok hızlı ilerliyor.",
        "solution": "Pratikte yavaş tempoda boom-bap beat'ler seçip vuruşları net duy."
      },
      {
        "reason": "Evde yerim çok dar.",
        "solution": "Hip hop'un büyük bölümü bir adım sağa bir adım sola alanda bile rahatça yapılır."
      }
    ]
  },
  "flamenko": {
    "shortDescription": "Flamenko, avuç içi alkışları (palmas), güçlü ayak vuruşları ve bilekten kıvrılan zarif kol hareketleriyle duygunu doğrudan ritme döktüğün tutkulu bir sanattır. İlk dersten itibaren göğüs duruşun ve el bileği dönüşlerinle o köklü havayı soluyabilirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.75,
      "physical_movement": 0.85,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.35,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 1800,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi flamenko grup veya deneme dersi",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "Ayak vuruş tekniğini ve compás ritmini eklem sağlığını koruyarak öğrenmek için gereklidir."
        },
        {
          "item": "Evde pratik için taşınabilir ahşap tahta veya koruyucu mat",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Parke zemini çizmeden ve komşuları rahatsız etmeden hafif vuruşlar çalışmanı sağlar."
        },
        {
          "item": "Kalın topuklu flamenko çalışma ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 2400,
          "note": "İlk haftalarda sağlam, alçak ve kalın topuklu günlük bir ayakkabıyla başlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Floreo bilek dönüşü ve 4 vuruşlu palmas çalış",
      "duration_minutes": 15,
      "materials_needed": "Ayna, rahat bir etek veya pantolon ve 4/4'lük tangos de flamenco ritmi.",
      "home_alternative": "Evde hiç ses çıkarmadan göğüs duruşu, kol açıları, bilek floreo'su ve yumuşak palmas çalışabilirsin.",
      "steps": [
        "Ayaklarını birbirine yakın tutup göğüs kafesini hafifçe yukarı kaldır, omuzlarını kulaklarından uzaklaştır.",
        "Kollarını dirseklerden hafif yuvarlaklaştırarak göğüs hizasında öne getir.",
        "Sağ ve sol el bileğini sırayla içten dışa çevirirken parmaklarını yelpaze gibi tek tek açıp kapa (floreo).",
        "Sol avuç içini hafif çukur yapıp sağ elinin üç parmağıyla ortasına vurarak net bir tok alkış sesi (palmas sordas) çıkar.",
        "1-2-3-4 sayarak ilk vuruşu hafifçe vurgulayacak şekilde palmas ritmini iki dakika sürdür."
      ],
      "success_criterion": "Omuzlarını kaldırmadan akıcı bilek dönüşü yaptın ve 4 vuruşlu boğuk palmas ritmini bozmadan çaldın.",
      "expected_outcome": "Gürültü çıkarmadan evde de sürdürebileceğin duruş, kol formu ve ritim disiplini.",
      "safety_note": "Ayak vuruşlarını asla sert beton üzerinde veya dizlerin tam gerginken yapma; dizleri daima hafif yumuşak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Flamenko duruşu",
        "goal": "Gövde ve kol çerçevesini kur",
        "duration_minutes": 20,
        "activity": "Ayna önünde sırtı uzun tutup kolları bel, göğüs ve baş üstü pozisyonlarına taşı."
      },
      {
        "day": 2,
        "title": "Floreo ve parmaklar",
        "goal": "Bilek esnekliğini artır",
        "duration_minutes": 20,
        "activity": "İki el bileğini ters yönlere çevirerek yavaşça floreo yap ve parmak akışını yumuşat."
      },
      {
        "day": 3,
        "title": "Palmas ritmi",
        "goal": "4 vuruşlu compás'ı duy",
        "duration_minutes": 25,
        "activity": "Tangos de flamenco kaydı eşliğinde boğuk (sorda) ve parlak (fuerte) alkışları sırayla dene."
      },
      {
        "day": 4,
        "title": "Sessiz ayak temel vuruşları",
        "goal": "Golpe, planta ve tacon'u tanı",
        "duration_minutes": 25,
        "activity": "Çorapla düz zeminde tam taban (golpe), ön taban (planta) ve topuk (tacon) vuruşlarını sırayla say."
      },
      {
        "day": 5,
        "title": "Stüdyo deneme dersi",
        "goal": "Gerçek zemin ve müzikle buluş",
        "duration_minutes": 50,
        "activity": "Başlangıç flamenko dersine katıl; evdeysen kolları ve sessiz ayak vuruşlarını müzikle birleştir."
      },
      {
        "day": 6,
        "title": "Marcaje adımı",
        "goal": "Şarkı söylerken yerini tut",
        "duration_minutes": 20,
        "activity": "Sağa ve sola ağırlık aktararak basit marcaje adımını bilek floreo'su ile eşle."
      },
      {
        "day": 7,
        "title": "Kısa sekans",
        "goal": "Haftalık birikimi bağla",
        "duration_minutes": 25,
        "activity": "4 sayılık palmas girişinden sonra 8 sayılık marcaje ve bitiş pozu (remate) çalış."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: flamenko dans başlangıç kollar ve ritim",
        "url": "https://www.youtube.com/results?search_query=flamenko+dans+ba%C5%9Flang%C4%B1%C3%A7+kollar+ve+ritim",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: flamenco dance beginners floreo palmas footwork",
        "url": "https://www.youtube.com/results?search_query=flamenco+dance+beginners+floreo+palmas+footwork",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kolları yukarı kaldırırken omuzları sıkıp dirsekleri düşürmek",
      "Ayak vuruşlarında topuğu yere vururken dizleri tamamen kilitlemek",
      "Ritmi ayakla zorlayıp el ve yüz ifadesini tamamen dondurmak"
    ],
    "quit_reasons": [
      {
        "reason": "Ayak vuruşlarım hiç net ve hızlı çıkmıyor.",
        "solution": "Hız yerine ağırlığın destek ayağında kalmasına odaklan; net ses kuvvetten değil dengeden gelir."
      },
      {
        "reason": "Kollarla ayakları aynı anda çalıştıramıyorum.",
        "solution": "Önce üç gün sadece ayak veya sadece kol çalış, ikisini birleştirirken tempoyu yarıya düşür."
      },
      {
        "reason": "Flamenko ayakkabısı bütçemi zorluyor.",
        "solution": "Başlangıçta ince topuklu olmayan, ayağı saran sağlam günlük bir ayakkabıyla rahatça devam edebilirsin."
      }
    ]
  },
  "cagdas-dans": {
    "shortDescription": "Çağdaş dansta katı kalıpları geride bırakır, yerçekimi, nefes ve zeminle kurduğun ilişki üzerinden bedeninin özgün hareket dilini keşfedersin. Çoraplarınla odanın ortasında nefes alıp vererek yapacağın beş dakikalık bir doğaçlama bile zihnini tazeler.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.95,
      "physical_movement": 0.85,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Uzun kollu rahat tişört, esnek pantolon ve çorap",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Zemin çalışmalarında kol ve omuzlarının kaymasını kolaylaştırmak için uzun kollu kıyafet idealdir."
        },
        {
          "item": "Yumuşak dans dizliği çifti",
          "is_mandatory": false,
          "approx_cost": 380,
          "note": "İleride zemine iniş ve kayma hareketlerini çoğalttığında dizlerini korumak için alabilirsin."
        },
        {
          "item": "Stüdyo açık çağdaş dans atölyesi katılımı",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Farklı koreografların yer çalışması ve doğaçlama yöntemlerini deneyimlemek istersen harikadır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Omurga yuvarlama ve ağırlık bırakma akışı",
      "duration_minutes": 15,
      "materials_needed": "Rahat uzun kollu kıyafet, çorap ve enstrümantal sakin bir parça.",
      "home_alternative": "Evdeki halı veya temiz bir parke alanı tüm başlangıç çalışmaları için tamamen yeterlidir.",
      "steps": [
        "Ayakların kalça genişliğinde açık dur, gözlerini kapatıp üç derin nefes al.",
        "Nefes verirken çeneni göğsüne yaklaştır ve omurganı yukarıdan aşağı doğru ağır ağır yuvarla.",
        "Dizlerini hafifçe büküp ellerini zemine değdir, başının ve boynunun yerçekimine tamamen bırakılmasını hisset.",
        "Ağırlığını yavaşça sağ ayağına, sonra sol ayağına aktararak gövdenle yumuşak sekizler çiz.",
        "Nefes alırken karnını hafifçe toplayıp omurları tek tek üst üste dizerek başın en son kalkacak şekilde doğrul."
      ],
      "success_criterion": "Boynunu sıkmadan omurganı üç kez yumuşakça aşağı yuvarlayıp nefesle yukarı topladın.",
      "expected_outcome": "Günün gerginliğini atan ve bedenin kendi ağırlığını fark etmesini sağlayan akışkan bir başlangıç.",
      "safety_note": "Aşağı eğilirken dizlerini kilitleme; baş dönmesi olursa daha yavaş yüksel ve gözlerini açık tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nefes ve omurga",
        "goal": "Gövdeyi serbest bırak",
        "duration_minutes": 25,
        "activity": "Omurga yuvarlama, göğüs açma-kapama (contraction-release) ve nefes eşleştirmesi çalış."
      },
      {
        "day": 2,
        "title": "Salınım ve momentum",
        "goal": "Yerçekiminden güç al",
        "duration_minutes": 25,
        "activity": "Kol ve bacak salınımlarını kas kuvvetiyle itmek yerine sarkıtıp ivmeyle savurmayı dene."
      },
      {
        "day": 3,
        "title": "Zeminle tanışma",
        "goal": "Yere yumuşakça in",
        "duration_minutes": 25,
        "activity": "Ayaktan diz üstüne ve oturma pozisyonuna tek seferde çarpmadan spiral çizerek inmeyi çalış."
      },
      {
        "day": 4,
        "title": "Mekânda seviyeler",
        "goal": "Alçak, orta, yüksek geçişler",
        "duration_minutes": 25,
        "activity": "Bir parça boyunca odanın farklı köşelerine üç farklı yükseklik seviyesinden yürüyerek geç."
      },
      {
        "day": 5,
        "title": "Bedenin bir parçası yönlendirsin",
        "goal": "Doğaçlama odak bul",
        "duration_minutes": 30,
        "activity": "Önce sadece sağ dirseğinin, sonra göğüs kemiğinin tüm bedeni mekânda yönlendirmesini dene."
      },
      {
        "day": 6,
        "title": "Kısa akış sekansı",
        "goal": "Beş hareketi bağla",
        "duration_minutes": 25,
        "activity": "Salınım, spiral, yere iniş, dönüş ve kalkışı duraksamadan tek cümle gibi akıt."
      },
      {
        "day": 7,
        "title": "Sessiz veya müzikli akış",
        "goal": "Özgün dansını hisset",
        "duration_minutes": 25,
        "activity": "Sevdiğin bir enstrümantal parçada 10 dakika kesintisiz serbest akış yap ve ardından dinlen."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: çağdaş dans başlangıç zemin çalışması",
        "url": "https://www.youtube.com/results?search_query=%C3%A7a%C4%9Fda%C5%9F+dans+ba%C5%9Flang%C4%B1%C3%A7+zemin+%C3%A7al%C4%B1%C5%9Fmas%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: contemporary dance beginners floorwork flow",
        "url": "https://www.youtube.com/results?search_query=contemporary+dance+beginners+floorwork+flow",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hareketleri nefes tutarak kas gücüyle zorlamak",
      "Yere inerken ağırlığı dağıtmak yerine doğrudan diz kapağına düşmek",
      "Geçiş anlarını aceleye getirip hareketin bitişini yaşamamak"
    ],
    "quit_reasons": [
      {
        "reason": "Bale geçmişim yok, esnek değilim.",
        "solution": "Çağdaş dans esneklik yarışından çok ağırlık aktarımı ve nefes akışıdır; mevcut hareket aralığınla başla."
      },
      {
        "reason": "Doğaçlama yaparken ne yapacağımı bilemiyorum.",
        "solution": "Kendine tek bir kısıt ver; örneğin sadece yavaş hızda veya sadece daireler çizerek hareket et."
      },
      {
        "reason": "Yerde dönerken başım dönüyor veya dizim acıyor.",
        "solution": "Yumuşak bir mat kullan ve başlangıçta sadece oturma ve kalkma geçişlerine odaklan."
      }
    ]
  },
  "yetiskin-balesi": {
    "shortDescription": "Yetişkin balesi, sıfırdan başlayanlar için tasarlanmış tempolu bir duruş, denge ve zarafet pratiğidir. Bir sandalye sırtını bar olarak kullanıp ilk plié ve relevé hareketlerini yaptığında omurganın nasıl uzadığını hemen fark edersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.5,
      "physical_movement": 0.85,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 1900,
      "starter_kit": [
        {
          "item": "Yetişkin başlangıç seviyesi bale deneme dersi",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "Eğitmenin diz ve kalça hizanı düzeltmesi başlangıçta sakatlığı önlemek için çok değerlidir."
        },
        {
          "item": "Yumuşak tabanlı kanvas bale patiği",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Ayak parmaklarının zemini kavramasını ve kaymadan dönmeni sağlar."
        },
        {
          "item": "Esneme bandı (direnç lastiği)",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Ayak bileği kuvveti ve bacak esnekliği için evde ekstra destek olarak kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sandalye barında plié ve relevé dengesi kur",
      "duration_minutes": 15,
      "materials_needed": "Sabit sırtlı bir sandalye, çorap veya bale patiği, tayt ve klasik piyano müziği.",
      "home_alternative": "Mutfak tezgâhı veya sabit bir sandalye evde bar çalışması yapmak için mükemmeldir.",
      "steps": [
        "Sandalyenin yanına geçip bir elinin parmak uçlarını sandalyeye yasla; kolu sıkıca tutma.",
        "Topuklarını birleştir ve ayak uçlarını dizlerinle aynı hizada kalacak şekilde rahatça dışa aç (1. pozisyon).",
        "Sırtını duvara yaslıymış gibi düz tutarak dizlerini ayak parmak uçlarının yönünde yavaşça bük (demi-plié) ve dikleş.",
        "Dizlerini düz tutarak topuklarını yerden kaldırıp parmak köklerinin üstünde yüksel (relevé) ve iki saniye bekle.",
        "Yere yumuşakça inerken topuklarını kontrolle indir ve hareketi 6 kez tekrarla."
      ],
      "success_criterion": "Belini çukurlaştırmadan ve dizlerini içe düşürmeden 6 plié ve 6 relevé tekrarı yaptın.",
      "expected_outcome": "Ayak bileklerini güçlendiren ve omurgayı uzatan temel bale barı hissi.",
      "safety_note": "Dizlerinde ağrı hissedersen ayaklarının dışa açıklık açısını biraz azalt ve barı destek için değil denge için kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve 1. pozisyon",
        "goal": "Kalça ve diz hizasını bul",
        "duration_minutes": 25,
        "activity": "Sandalye desteğiyle doğal turnout açını keşfet ve yavaş demi-plié çalış."
      },
      {
        "day": 2,
        "title": "Battement tendu",
        "goal": "Ayağı yerden kesmeden uzat",
        "duration_minutes": 25,
        "activity": "Ayağını yeri süpürerek öne, yana ve arkaya uzatıp kontrollü biçimde geri kapat."
      },
      {
        "day": 3,
        "title": "Port de bras kolları",
        "goal": "Üst bedene akış kat",
        "duration_minutes": 20,
        "activity": "Bacaklar sabitken kolları nefesle yuvarlak formlarda yukarı ve yanlara açıp kapat."
      },
      {
        "day": 4,
        "title": "Relevé ve denge",
        "goal": "Ayak bileği gücünü artır",
        "duration_minutes": 25,
        "activity": "Yükselme ve bir elini sandalyeden bırakıp 3 saniye dengede kalma denemeleri yap."
      },
      {
        "day": 5,
        "title": "Stüdyo deneme dersi",
        "goal": "Eğitmen geri bildirimi al",
        "duration_minutes": 55,
        "activity": "Yetişkin başlangıç bale dersine katıl; evde kalırsan piyano müziğiyle 15 dakikalık bar kombinasyonu yap."
      },
      {
        "day": 6,
        "title": "Nazik esneme",
        "goal": "Kasları rahatlat",
        "duration_minutes": 20,
        "activity": "Baldır, arka bacak ve kalça açıcı esnemeleri nefes vererek acı sınırına girmeden uygula."
      },
      {
        "day": 7,
        "title": "Küçük adagio akışı",
        "goal": "Haftayı zarafetle bitir",
        "duration_minutes": 25,
        "activity": "Plié, tendu ve kol akışını yavaş bir klasik bale piyano parçasında birleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yetişkinler için bale başlangıç dersi",
        "url": "https://www.youtube.com/results?search_query=yeti%C5%9Fkinler+i%C3%A7in+bale+ba%C5%9Flang%C4%B1%C3%A7+dersi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: adult beginner ballet barre basic plie tendu",
        "url": "https://www.youtube.com/results?search_query=adult+beginner+ballet+barre+basic+plie+tendu",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ayakları fazla dışa açmak için dizleri içe doğru bükmek",
      "Relevé yaparken ağırlığı küçük parmaklara doğru devirmek (sickling)",
      "Kolları yukarı kaldırırken omuzları sıkıp sırtı kasmak"
    ],
    "quit_reasons": [
      {
        "reason": "Bacaklarım hiç yüksek kalkmıyor ve yeterince esnek değilim.",
        "solution": "Yetişkin balesinde amaç bacak yüksekliği değil doğru hizalanma ve duruştur; 30 derece bile teknikle harika görünür."
      },
      {
        "reason": "Diğer öğrenciler benden daha deneyimli görünüyor.",
        "solution": "Mutlaka 'absolute beginner' (sıfırdan başlangıç) etiketli bir gruba kaydol ve sadece kendi aynana odaklan."
      },
      {
        "reason": "Bale sonrası baldırlarım çok ağrıyor.",
        "solution": "Çalışma sonrası 5 dakika baldır esnetmesi yap ve haftada iki günden fazla yüklenmeden artır."
      }
    ]
  },
  "tap-dansi": {
    "shortDescription": "Tap dansında ayakların bir perküsyon enstrümanına dönüşür; topuk ve burun vuruşlarıyla kendi ritmini bizzat üretirsin. İlk günden çorapla bile temel vuruşların ritmik farkını duyup müziğin içine girebilirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.8,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 1600,
      "starter_kit": [
        {
          "item": "Tap dansı başlangıç seviyesi deneme dersi",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "İlk derste genelde stüdyonun kiralık tap ayakkabılarını veya düz tabanını test etme şansı bulursun."
        },
        {
          "item": "Metal plakalı başlangıç tap dansı ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 2200,
          "note": "Net ses çıkarmak ve metal burun/topuk kontrolünü öğrenmek için temel ekipmandır."
        },
        {
          "item": "Evde çalışma için taşınabilir kontrplak tap tahtası",
          "is_mandatory": false,
          "approx_cost": 750,
          "note": "Evdeki parkeyi metal vidalardan korumak için altına ince köpük konmuş küçük bir tahta çok işe yarar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Brush, step ve temel shuffle vuruşunu dene",
      "duration_minutes": 15,
      "materials_needed": "Düz zemin, kalın çorap veya sert tabanlı düz günlük ayakkabı ve 100 BPM metronom.",
      "home_alternative": "Tap ayakkabın olmadan evde kalın çorapla sadece adım kalıbını ve ritim zamanlamasını öğrenebilirsin.",
      "steps": [
        "Ayaklarını kalça genişliğinde aç, dizlerini hafifçe büküp ağırlığını sol ayağına aktar.",
        "Sağ ayağının ön tabanıyla (parmak kökleriyle) yeri ileri doğru süpürerek tek bir net 'brush' sesi çıkar.",
        "Aynı ayağı yere koymadan geriye doğru süpürerek ikinci bir ses çıkar; bu iki sesin birleşimi bir 'shuffle'dır.",
        "Sağ shuffle bittikten hemen sonra sağ ayağının ön kısmını yere bas (step) ve ağırlığı aktar.",
        "Aynı shuffle-step kalıbını sol ayakla tekrarlayıp yavaşça sağ-sol döngüsüne gir."
      ],
      "success_criterion": "Her iki ayağınla da duraksamadan dörder kez net çift sesli shuffle ve ardından adım geçişi yaptın.",
      "expected_outcome": "Bir enstrüman çalar gibi iki ayrı ritim sesi üretebildiğin ilk tap kalıbı.",
      "safety_note": "Zemin mermer veya taş gibi çok sertse dizlerini mutlaka yumuşak tut ve eklem ağrısı olmaması için kısa setler yap."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört temel ses",
        "goal": "Step, heel, brush, spank",
        "duration_minutes": 25,
        "activity": "Ön taban basışı, topuk vuruşu, ileri süpürme ve geri süpürmeyi yavaşça ayırt et."
      },
      {
        "day": 2,
        "title": "Shuffle ritmi",
        "goal": "Çift vuruşu eşitle",
        "duration_minutes": 25,
        "activity": "İki vuruş arası mesafeyi eşit tutarak sağ ve sol ayakta yavaş shuffle serileri çalış."
      },
      {
        "day": 3,
        "title": "Flap yürüyüşü",
        "goal": "İleri yürürken çift ses çıkar",
        "duration_minutes": 25,
        "activity": "İleri süpürme ve hemen ardından basıştan oluşan flap adımını oda boyunca yürü."
      },
      {
        "day": 4,
        "title": "Metronomla zamanlama",
        "goal": "Hızı kontrol altında tut",
        "duration_minutes": 20,
        "activity": "Metronomu 90 BPM'e kurup shuffle-step kalıbını her vuruşa tam oturt."
      },
      {
        "day": 5,
        "title": "Tap dersi veya stüdyo",
        "goal": "Metal plakalarla sesi duy",
        "duration_minutes": 50,
        "activity": "Stüdyoda tap dansı deneme dersine katıl; evdeysen orta tempo caz müziğiyle kombinasyon kur."
      },
      {
        "day": 6,
        "title": "Cramp roll temeli",
        "goal": "Dört vuruşlu davul efekti",
        "duration_minutes": 20,
        "activity": "Sağ burun, sol burun, sağ topuk, sol topuk sırasıyla dörtlü cramp roll ritmini yavaşça çöz."
      },
      {
        "day": 7,
        "title": "Mini tap cümlesi",
        "goal": "Öğrendiklerini müzikle bağla",
        "duration_minutes": 25,
        "activity": "Shuffle-step, flap ve cramp roll'u 8 sayılık bir caz ölçüsüne yerleştirip tekrarla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tap dansı temel adımlar başlangıç",
        "url": "https://www.youtube.com/results?search_query=tap+dans%C4%B1+temel+ad%C4%B1mlar+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tap dance beginners basic steps shuffle flap",
        "url": "https://www.youtube.com/results?search_query=tap+dance+beginners+basic+steps+shuffle+flap",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topuğu yere çarptıktan sonra yerde bırakıp ikinci sesi boğmak",
      "Ağırlığı vuruş yapan ayağın üstünde unutup hareketi kilitlemek",
      "Yavaşta oturtmadan hızlı şarkılarda çalmayı denemek"
    ],
    "quit_reasons": [
      {
        "reason": "Tap ayakkabısı bulmak ve evde çalışmak zor.",
        "solution": "İlk iki hafta sessizce evde çorapla zamanlamayı oturt, ayakkabıyı kesin devam kararı verince al."
      },
      {
        "reason": "Sesler birbirine karışıyor, ritim duyamıyorum.",
        "solution": "Müziği kapatıp sadece metronomda veya sessizlikte her vuruşu tek tek dinleyerek yavaş çalış."
      },
      {
        "reason": "Bacaklarım çok hızlı yoruluyor.",
        "solution": "Hareketleri dizden aşağı küçük bir alanda yap; büyük savurmalar yerine bileği serbest bırak."
      }
    ]
  },
  "vals": {
    "shortDescription": "Valsin 3/4'lük akıcı ritminde adım atarken kendini bir su dalgasının üstünde yükselip alçalıyor gibi hissedersin. Tek başına bile temel kutu adımını (box step) öğrendiğinde tüm salonda dönebilecek özgüvene kavuşursun.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.6,
      "creativity": 0.45,
      "physical_movement": 0.75,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kaygan tabanlı düz kapalı ayakkabı veya kalın çorap",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Parke zeminde rahat dönmek için evde çorapla bile kolayca başlayabilirsin."
        },
        {
          "item": "Yavaş vals (Slow Waltz) çalma listesi",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Viyana valsine göre daha yavaş olduğu için ilk hafta temel adımları oturtmayı çok kolaylaştırır."
        },
        {
          "item": "Çiftli başlangıç grup dersi",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Eşli tutuş ve salon içinde çarpışmadan dönüş kurallarını öğrenmek istersen katılabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Vals kutu adımı (Box Step) ve yükselme-alçalma",
      "duration_minutes": 15,
      "materials_needed": "Boş bir salon köşesi, çorap ve yavaş tempolu 3/4'lük bir vals şarkısı.",
      "home_alternative": "İki metrekarelik boş bir alan kutu adımını ve çeyrek dönüşleri çalışmak için tamamen yeterlidir.",
      "steps": [
        "Ayakların bitişik ve sırtın dik dur; 1-2-3 ritmini yüksek sesle say.",
        "1. sayıda sol ayağınla öne düz bir adım at ve dizini hafifçe yumuşat.",
        "2. sayıda sağ ayağını sağ tarafa doğru açarken parmak ucuna hafifçe yüksel.",
        "3. sayıda sol ayağını sağ ayağının yanına çekip kapat ve hemen ardından topuklarına alçal.",
        "Şimdi 1'de sağ ayağınla geriye, 2'de sola yana aç, 3'te sağ ayağını yanına kapatarak kareyi tamamla."
      ],
      "success_criterion": "Bir vals parçası boyunca 1-2-3 ritmini kaçırmadan dört tam kutu adımı döngüsü tamamladın.",
      "expected_outcome": "Partnerle tutuşa geçmeye hazır, akıcı yükselme ve alçalma hissine sahip kutu adımı.",
      "safety_note": "Dönüşlere başladığında tek bir noktaya odaklanıp başını hızlı çevirmekten kaçın."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "3/4 ritmi sayma",
        "goal": "Vals ölçüsünü yakala",
        "duration_minutes": 15,
        "activity": "Üç farklı vals parçası dinleyip '1-2-3' vurgusunda güçlü 1. vuruşa el çırp."
      },
      {
        "day": 2,
        "title": "Kareyi kur",
        "goal": "Ayak sıralamasını ezberle",
        "duration_minutes": 20,
        "activity": "Öne ve geriye kutu adımını önce sayarak sonra yavaş müzikle çalış."
      },
      {
        "day": 3,
        "title": "Yükselme ve alçalma",
        "goal": "Dalga akışını ekle",
        "duration_minutes": 20,
        "activity": "Kutu adımının 1. adımında alçalıp 2 ve 3'te yükselerek sert yürüyüşü akıcı valse dönüştür."
      },
      {
        "day": 4,
        "title": "Çeyrek dönüşlü kutu",
        "goal": "Olduğun yerde dönmeye başla",
        "duration_minutes": 20,
        "activity": "Her yarım kutuda 90 derece sola dönerek odanın dört duvarına sırayla bak."
      },
      {
        "day": 5,
        "title": "Hayali tutuş çerçevesi",
        "goal": "Kollarını ve omuzlarını sabitle",
        "duration_minutes": 15,
        "activity": "Kollarını sanki geniş bir ağaç gövdesini sarıyormuş gibi yuvarlak kaldırıp dönüşleri kollarla yap."
      },
      {
        "day": 6,
        "title": "İleri yürüyüş adımı",
        "goal": "Oda boyunca ilerle",
        "duration_minutes": 20,
        "activity": "Sadece yerinde kalmak yerine odanın bir ucundan diğerine düz ilerleme adımları dene."
      },
      {
        "day": 7,
        "title": "Tam parça dansı",
        "goal": "Keyifli bir final yap",
        "duration_minutes": 20,
        "activity": "Sevdiğin bir yavaş vals şarkısını baştan sona kutu ve dönüşlerle tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: vals temel kutu adımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=vals+temel+kutu+ad%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: slow waltz basic box step beginners",
        "url": "https://www.youtube.com/results?search_query=slow+waltz+basic+box+step+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "3. adımda iki ayağı tamamen yan yana getirmeden yeni adıma geçmek",
      "Yükselme hareketini omuzları yukarı çekerek yapmaya çalışmak",
      "Dönerken adımları ayaklarınla değil sadece üst bedeninle bükerek atmak"
    ],
    "quit_reasons": [
      {
        "reason": "Sadece tek bir kare çizmek sıkıcı geliyor.",
        "solution": "Çeyrek dönüş eklediğin anda aynı kutu adımı odanın etrafında dolaşmanı sağlayan dinamik bir dönüşe dönüşür."
      },
      {
        "reason": "Partnerim adımlarıma basıyor veya senkron tutmuyor.",
        "solution": "İlk hafta ayrı ayrı aynı yöne bakarak kutu adımını oturtup sonra yüz yüze tutuşa geçin."
      },
      {
        "reason": "Dönünce hemen başım dönüyor.",
        "solution": "Yavaş vals parçaları seç ve birkaç turdan sonra düz ileri adımlarla dengeyi sıfırla."
      }
    ]
  },
  "oryantal-dans": {
    "shortDescription": "Oryantal dansta kalça, karın ve göğüs bölgesini birbirinden bağımsız hareket ettirerek darbukaların en ince ritimlerini bedeninde görünür kılarsın. Evde tek başına beş dakikalık temel kalça düşürme çalışması bile bel çevrendeki gerginliği eritir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.75,
      "physical_movement": 0.85,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Rahat tayt veya bileğe inen dökümlü etek",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Diz ve kalça hareketlerini net görebilmek için vücuda oturan rahat bir alt giysi yeterlidir."
        },
        {
          "item": "Pullu veya paralı kalça şalı (hip scarf)",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Kalçanın yaptığı vurgu ve titremeleri (shimmy) hem sesle hem görselle belirginleştirir; başlangıçta ince bir şal da bağlayabilirsin."
        },
        {
          "item": "Pirinç parmak zili (sagat) çifti",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "İlerleyen aşamalarda el ve parmak ritimlerini dansa katmak istersen deneyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Temel duruş, kalça itişi ve yatay sekiz çiz",
      "duration_minutes": 15,
      "materials_needed": "Ayna, rahat kıyafet, beline bağlayabileceğin ince bir eşarp ve orta tempolu darbuka ritmi.",
      "home_alternative": "Doğrudan evde ayna karşısında çıplak ayakla veya çorapla çalışabilirsin.",
      "steps": [
        "Ayaklarını kalça genişliğinde paralel tut, dizlerini hafifçe bük ve kuyruk sokumunu nazikçe aşağı doğru topla.",
        "Kollarını dirseklerden hafif yuvarlaklaştırarak yanlara aç ve üst gövdeni tamamen sakinleştir.",
        "Sağ dizini hafifçe düzleştirirken sağ kalçanı yana ve yukarı doğru it, sonra gevşet; aynısını sola uygula.",
        "Şimdi sağ kalçanı önden yan dışa doğru süpürüp arkaya taşı, ardından sol kalçayla aynısını yaparak yatay sonsuzluk işareti (figure 8) çiz.",
        "Ritmi açıp bu iki hareketi dörder tekrarlı setler halinde 3 dakika boyunca dene."
      ],
      "success_criterion": "Omuzların ve başın sabit kalırken kalçanla akıcı bir sağ-sol itişi ve yatay sekiz çizdin.",
      "expected_outcome": "Bel ve kalça bölgesini ısıtan, koordinasyonu başlatan temel oryantal izolasyonu.",
      "safety_note": "Dizlerini asla arkaya kilitleme ve bel çukurunu aşırı derinleştirmeden karın kaslarından hafif destek al."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nötr duruş ve kalça itişi",
        "goal": "Üst ve alt bedeni ayır",
        "duration_minutes": 15,
        "activity": "Ayna karşısında nötr duruşu bul, kalçayı sağa ve sola net vurmayı dene."
      },
      {
        "day": 2,
        "title": "Kalça düşürme (Hip drop)",
        "goal": "Tek taraf vurgusu yap",
        "duration_minutes": 20,
        "activity": "Bir ayağını parmak ucuna alıp o taraf kalçayı yukarı kaldır ve keskin bir ritimle aşağı bırak."
      },
      {
        "day": 3,
        "title": "Yatay ve dikey sekizler",
        "goal": "Akıcı kıvrımlar ekle",
        "duration_minutes": 20,
        "activity": "Yatay sonsuzluk çizimini yavaşça yumuşat, müzikle kesintisiz bağla."
      },
      {
        "day": 4,
        "title": "Yılan kollar ve eller",
        "goal": "Üst bedene zarafet kat",
        "duration_minutes": 15,
        "activity": "Omuz, dirsek, bilek ve parmak sırasıyla dalgalanan yılan kol (snake arms) akışını çalış."
      },
      {
        "day": 5,
        "title": "Temel diz shimmy",
        "goal": "Hafif titreme ritmi bul",
        "duration_minutes": 20,
        "activity": "Dizlerini sırayla gevşekçe büküp açarak kalçada doğal bir titreşim yaratmaya odaklan."
      },
      {
        "day": 6,
        "title": "Göğüs dairesi ve deve yürüyüşü",
        "goal": "Gövde izolasyonu ekle",
        "duration_minutes": 20,
        "activity": "Göğüs kafesini yana, öne, yana ve geriye taşıyarak yumuşak daireler çiz."
      },
      {
        "day": 7,
        "title": "Darbuka solo akışı",
        "goal": "Öğrendiklerini müzikte birleştir",
        "duration_minutes": 25,
        "activity": "3 dakikalık bir darbuka solosunda duruş, hip drop, sekizler ve yılan kolları birleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: oryantal dans başlangıç kalça hareketleri",
        "url": "https://www.youtube.com/results?search_query=oryantal+dans+ba%C5%9Flang%C4%B1%C3%A7+kal%C3%A7a+hareketleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: belly dance beginners basic moves hip drop figure 8",
        "url": "https://www.youtube.com/results?search_query=belly+dance+beginners+basic+moves+hip+drop+figure+8",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hareketi büyütmek için omuzları sağa sola eğip kamburlaşmak",
      "Shimmy yaparken kalça kaslarını sıktığı için titremenin durması",
      "Parmakları pençe gibi gergin tutup bilekleri bükmemek"
    ],
    "quit_reasons": [
      {
        "reason": "Shimmy yaparken bacaklarım hemen kilitleniyor.",
        "solution": "Hızlanmaya çalışmayı bırakıp çok yavaş sırayla diz bükmeyi beş gün tekrarla; hız gevşeklikten gelir."
      },
      {
        "reason": "Evde kendimi izlerken tuhaf hissediyorum.",
        "solution": "Beline şık bir eşarp bağla ve ışığı hafifçe loşlaştırıp tamamen ritme odaklan."
      },
      {
        "reason": "Ritimleri takip etmekte zorlanıyorum.",
        "solution": "Karmaşık şarkılar yerine net 'dum-tek' vuruşlu yavaş Mısır maksoum ritimleriyle başla."
      }
    ]
  },
  "k-pop-koreografisi": {
    "shortDescription": "K-pop koreografisinde sevdiğin şarkıların ikonik nakarat adımlarını parça parça çözerek müzik videosundaki enerjinin tam ortasına atlarsın. Videoyu yüzde 75 hıza alıp sadece ilk 15 saniyelik nakaratı çıkardığında bile harika bir başarı hissi yaşarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.55,
      "physical_movement": 0.9,
      "discovery_curation": 0.6,
      "digital_making": 0.1,
      "relaxation": 0.2,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Temiz tabanlı spor ayakkabı ve rahat tişört",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Dolabındaki günlük spor kıyafetleriyle ekstra harcama yapmadan hemen başlayabilirsin."
        },
        {
          "item": "Telefon tutuculu tripod",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Cover videosu çekmek veya kendi formunu izlemek istediğinde büyük kolaylık sağlar."
        },
        {
          "item": "Dans stüdyosu K-pop workshop katılımı",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Sevdiğin bir şarkının koreografisini kalabalık bir grupla birlikte çalışmak motivasyonunu katlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mirrored videoyla ilk 2 sekizliği çıkar",
      "duration_minutes": 20,
      "materials_needed": "Telefon veya bilgisayar ekranı, rahat spor kıyafet ve su.",
      "home_alternative": "Doğrudan odanda ekranı göz hizana koyup aynalı pratik videosuyla çalışabilirsin.",
      "steps": [
        "Orta tempolu, net nakarat hareketleri olan bir K-pop şarkısının 'mirrored dance practice' videosunu seç.",
        "Videonun nakarat başlangıcını işaretle ve oynatma hızını 0.5x veya 0.75x seviyesine indir.",
        "İlk 8 sayıyı önce sadece ayak adımlarına odaklanarak 5 kez tekrarla.",
        "Ayakların düşünmeden gider hale geldiğinde aynı 8 sayıya kol ve el hareketlerini ekle.",
        "İkinci 8 sayıyı da ekleyip hızı 1.0x yaparak iki sekizliği arka arkaya dene."
      ],
      "success_criterion": "Seçtiğin K-pop nakaratının ilk 16 sayısını müziğin normal hızında akıcı biçimde yaptın.",
      "expected_outcome": "Göz korkutan uzun koreografileri parça parça çözme pratiği ve ilk nakarat bölümü.",
      "safety_note": "Zıplama ve ani yön değiştirme içeren koreografilerden önce diz ve bileklerini 3 dakika ısıt."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nakarat ilk yarısı",
        "goal": "İlk 16 sayıyı öğren",
        "duration_minutes": 25,
        "activity": "Isınma sonrası mirrored videoda 0.75x hızla nakaratın ilk 2 sekizliğini çıkar."
      },
      {
        "day": 2,
        "title": "Nakarat ikinci yarısı",
        "goal": "Bütün nakaratı tamamla",
        "duration_minutes": 25,
        "activity": "Sonraki 2 sekizliği çalış ve ilk yarıyla birleştirip normal hızda iki kez dene."
      },
      {
        "day": 3,
        "title": "Temizlik ve açılar",
        "goal": "Hareketleri keskinleştir",
        "duration_minutes": 25,
        "activity": "Kendini kameraya çekip orijinal videoyla kol yüksekliklerini ve duraklamaları karşılaştır."
      },
      {
        "day": 4,
        "title": "Giriş veya köprü bölümü",
        "goal": "Şarkıyı uzat",
        "duration_minutes": 30,
        "activity": "Nakarattan hemen önceki 16 sayılık bölümü ekleyip geçişi pürüzsüzleştir."
      },
      {
        "day": 5,
        "title": "İfade ve baş açıları",
        "goal": "Sahne enerjisi kat",
        "duration_minutes": 20,
        "activity": "Bakış yönlerini, baş dönüşlerini ve kameraya olan enerjiyi çalış."
      },
      {
        "day": 6,
        "title": "Tekrar ve dayanıklılık",
        "goal": "Nefesi kontrol et",
        "duration_minutes": 25,
        "activity": "Öğrendiğin 45 saniyelik bölümü kısa molalarla beş kez arka arkaya tam enerjide dans et."
      },
      {
        "day": 7,
        "title": "İlk cover çekimi",
        "goal": "Haftalık hatıra kaydet",
        "duration_minutes": 30,
        "activity": "Güzel bir ışıkta iki üç deneme çekip en iyi performansını kendine kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kpop dans koreografi başlangıç ders",
        "url": "https://www.youtube.com/results?search_query=kpop+dans+koreografi+ba%C5%9Flang%C4%B1%C3%A7+ders",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: easy kpop choreography mirrored tutorial beginners",
        "url": "https://www.youtube.com/results?search_query=easy+kpop+choreography+mirrored+tutorial+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Aynalanmamış videoya bakarak sürekli sağ-sol yönünü ters yapmak",
      "Hareketlerin geçiş anlarını bitirmeden bir sonraki poza zıplamak",
      "Zor şarkılardan başlayıp ilk günde hevesini kırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Tüm şarkıyı öğrenmek haftalar sürüyor ve sıkılıyorum.",
        "solution": "Koreografinin tamamı yerine sadece sevdiğin 30 saniyelik nakaratları öğrenip biriktir."
      },
      {
        "reason": "Videoda kendimi izlediğimde enerji düşük görünüyor.",
        "solution": "Hareketleri biraz daha büyük yap ve kolların durduğu yerlerde net fren (hit) ver."
      },
      {
        "reason": "Hızlı adımlarda nefesim kesiliyor.",
        "solution": "Pratiği 0.75x hızda temizleyip sonra normal hıza çık; gereksiz omuz gerginliğini bırak."
      }
    ]
  },
  "irlanda-step-dansi": {
    "shortDescription": "İrlanda step dansında üst gövdeni zarif bir heykel gibi sakin tutarken ayakların Kelt kemanlarının hızıyla zemin üzerinde adeta uçar. Çapraz ayak dizilimi ve temel sıçrama adımlarıyla bacak koordinasyonunun sınırlarını eğlenceli biçimde zorlarsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.35,
      "physical_movement": 0.95,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.15,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yumuşak tabanlı dans patiği veya ince pamuklu çorap",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Yumuşak ayakkabı (ghillie) kategorisindeki temel sıçramalar için esnek bir patik çok rahattır."
        },
        {
          "item": "Kaymaz ince çalışma matı",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Sert zeminde küçük sıçramalarda eklemlerini korumak için ince esnek bir mat kullanabilirsin."
        },
        {
          "item": "Sert step (hard shoe) ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 2800,
          "note": "Yumuşak ayakkabı temelini oturttuktan sonraki ileri dönemler için düşünebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çapraz duruş ve temel 1-2-3's (Threes) adımını çalış",
      "duration_minutes": 15,
      "materials_needed": "Yumuşak patik veya çorap, esnek bir zemin ve yavaş Kelt reel ritmi.",
      "home_alternative": "Evde kalın bir halı veya yoga matı üzerinde tamamen sessiz biçimde çalışabilirsin.",
      "steps": [
        "Ayak uçlarını hafif dışa çevir, sağ ayağını sol ayağının tam önüne çapraz olarak yerleştir ve kollarını yanlarında serbest bırak.",
        "Yavaşça parmak uçlarına yükselerek (releve) gövdeni dik tutma hissini 15 saniye koru.",
        "Yerinde sağ-sol-sağ şeklinde üç hızlı ve küçük adım atarak temel '1-2-3' kalıbını say.",
        "Ardından sol-sağ-sol şeklinde ters yönde aynı üçlü adımı tekrar et.",
        "Her 1-2-3 sonunda öndeki ayağını arkaya değil, diğerinin önüne getirip küçük bir sekiş (hop) ekle."
      ],
      "success_criterion": "Kollarını savurmadan dört set boyunca sağ ve sol 1-2-3 adımlarını net çapraz pozisyonda yaptın.",
      "expected_outcome": "İrlanda step dansının karakteristik çapraz ayak ve hızlı ritim dengesi.",
      "safety_note": "Sıçramalardan asla topukların üstüne sertçe düşme; daima ayak ön tabanıyla yumuşakça yaylan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üst beden kontrolü ve çapraz duruş",
        "goal": "Temel hizayı kur",
        "duration_minutes": 20,
        "activity": "Ayna önünde omuzları düşürmeden ayakları çaprazlayıp parmak ucuna yükselme pratiği yap."
      },
      {
        "day": 2,
        "title": "Temel 1-2-3 adımı",
        "goal": "Üçlü ritmi oturt",
        "duration_minutes": 25,
        "activity": "Yavaş tempoda sağ ve sol 1-2-3 kalıplarını yerinde ve yana doğru çalış."
      },
      {
        "day": 3,
        "title": "Hop ve skip geçişi",
        "goal": "Hafif sekişleri ekle",
        "duration_minutes": 25,
        "activity": "Kısa adımlar arasına tek ayak üstünde hafifçe zıplayıp diğer ayağı öne getirme (skip) hareketini ekle."
      },
      {
        "day": 4,
        "title": "İleri Reel adımı (Reel 7's)",
        "goal": "Yana doğru akış kur",
        "duration_minutes": 25,
        "activity": "Sağa doğru yedi hızlı çapraz yana adım (sevens) atıp 1-2-3 ile durmayı dene."
      },
      {
        "day": 5,
        "title": "Baldır güçlendirme ve esneme",
        "goal": "Eklemleri koru",
        "duration_minutes": 20,
        "activity": "Çalışma yerine odaklanmış ayak bileği, baldır güçlendirme ve esnetme seansı uygula."
      },
      {
        "day": 6,
        "title": "Hızlı Kelt ritmine uyum",
        "goal": "Tempoyu hafifçe artır",
        "duration_minutes": 25,
        "activity": "Yavaş reel kaydından orta tempo bir reel parçasına geçip sevens ve threes kalıbını uygula."
      },
      {
        "day": 7,
        "title": "8 ölçülük ilk sekans",
        "goal": "Haftayı minik bir dansla bitir",
        "duration_minutes": 25,
        "activity": "Sağa sevens + threes, sola sevens + threes sekansını müzikle art arda tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: irlanda dansı temel adımlar başlangıç",
        "url": "https://www.youtube.com/results?search_query=irlanda+dans%C4%B1+temel+ad%C4%B1mlar+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: irish step dance beginners basic reel threes sevens",
        "url": "https://www.youtube.com/results?search_query=irish+step+dance+beginners+basic+reel+threes+sevens",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topukların üzerine sertçe basıp sıçrama yayını kaybetmek",
      "Adımlar hızlandıkça omuzları öne eğip aşağı bakmak",
      "Baldırları ısıtmadan doğrudan tempolu sıçramalara geçmek"
    ],
    "quit_reasons": [
      {
        "reason": "Zıplamaktan baldırlarım çok ağrıyor.",
        "solution": "İlk hafta yüksek zıplamak yerine sadece 1-2 cm yerden kesilen minik sekişler yap ve bolca esne."
      },
      {
        "reason": "Ayaklarımı çapraz tutarken dengemi kaybediyorum.",
        "solution": "İlk iki gün sırtını hafifçe duvara veya sandalye arkasına yakın tutarak çapraz pozisyonu kas hafızana al."
      },
      {
        "reason": "Kelt müzikleri çok hızlı geliyor.",
        "solution": "YouTube ayarlarından videoyu 0.75x hıza düşürerek veya 'slow reel' aratarak pratik yap."
      }
    ]
  },
  "beden-perkusyonu": {
    "shortDescription": "Beden perküsyonunda hiçbir enstrümana ihtiyaç duymadan ellerin, göğsün, bacakların ve ayaklarınla kendi müziğini üretirsin. Oturduğun yerden bile dört temel vuruşu sırayla birleştirdiğinde zihnindeki dağınıklığın yerini pürüzsüz bir ritim alır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.85,
      "physical_movement": 0.65,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Rahat günlük kıyafet ve iki metrekarelik alan",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Bedeninin kendisi enstrüman olduğu için sıfır ekipmanla her yerde başlayabilirsin."
        },
        {
          "item": "Ücretsiz telefon metronom uygulaması",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Temponu hızlandırmadan sabit kalmayı öğrenmek için mükemmel bir yardımcıdır."
        },
        {
          "item": "Ritim kalıplarını yazmak için küçük defter",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Kendi bulduğun vuruş dizilerini çizgi notasyonuyla saklamak eğlenceli olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dört sesli temel ritim kalıbını kur",
      "duration_minutes": 15,
      "materials_needed": "Hiçbir şey gerekmiyor; isteğe bağlı telefon metronomu.",
      "home_alternative": "İster salonda ayakta ister çalışma masanda otururken hiç hazırlık yapmadan uygulayabilirsin.",
      "steps": [
        "Dört farklı tınıyı sırayla test et: ayak basışı (bas ses), göğüs vuruşu, bacak vuruşu ve el çırpma (tiz ses).",
        "Metronomu 75-80 BPM aralığına ayarla veya içinden yavaşça 1-2-3-4 say.",
        "1'de sağ ayağını yere bas, 2'de iki elinle uyluklarına vur, 3'te el çırp, 4'te göğsüne hafifçe vur.",
        "Bu 4 vuruşluk kalıbı duraksamadan 8 kez tekrarla.",
        "İkinci turda 3 ve 4'ü hızlandırıp arasına bir el çırpma daha ekleyerek basit bir groove oluştur."
      ],
      "success_criterion": "Tempoyu bozmadan ve acıtmadan dört farklı ses tınısıyla 8 ölçülük ritim döngüsü çaldın.",
      "expected_outcome": "Her ortamda sıfır ekipmanla müzik üretebildiğin eğlenceli bir koordinasyon pratiği.",
      "safety_note": "Göğüs ve bacak vuruşlarını asla sert tokat gibi değil, çukur avuç içi ve gevşek bilekle yap."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört temel tını",
        "goal": "Temiz ses çıkarmayı öğren",
        "duration_minutes": 15,
        "activity": "Ayak, uyluk, göğüs ve el çırpma seslerinin en net ve ağrısız çıktığı noktaları bul."
      },
      {
        "day": 2,
        "title": "İlk groove döngüsü",
        "goal": "4/4'lük ritmi oturt",
        "duration_minutes": 15,
        "activity": "Bas-tiz dengesi kurarak 4/4'lük iki farklı beden perküsyonu kalıbını metronomla çal."
      },
      {
        "day": 3,
        "title": "Çapraz vuruşlar",
        "goal": "Sağ-sol koordinasyonunu aç",
        "duration_minutes": 20,
        "activity": "Sağ elle sol göğse, sol elle sağ uyluğa vurulan çapraz kalıpları yavaşça dene."
      },
      {
        "day": 4,
        "title": "Şarkıya eşlik",
        "goal": "Müzikle senkron ol",
        "duration_minutes": 20,
        "activity": "Sevdiğin orta tempolu bir pop veya funk şarkısını açıp davul yerine kendi bedenini çal."
      },
      {
        "day": 5,
        "title": "Senkoplu geçişler",
        "goal": "Araya yarım vuruş ekle",
        "duration_minutes": 20,
        "activity": "Düzenli vuruşların arasına 've' sayıları ekleyerek daha eğlenceli bir aksan oluştur."
      },
      {
        "day": 6,
        "title": "Kendi 8 sayılık ritmin",
        "goal": "Kısa bir cümle bestele",
        "duration_minutes": 20,
        "activity": "Tamamen kendine ait 8 vuruşluk bir ritim dizisi tasarla ve kağıda sembollerle not et."
      },
      {
        "day": 7,
        "title": "Kayıt ve tekrarla",
        "goal": "Haftalık ritmini dinle",
        "duration_minutes": 20,
        "activity": "Bestelendiğin ritmi bir dakika boyunca telefona ses kaydı al ve dinleyip ne kadar net olduğunu gör."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beden perküsyonu başlangıç temel ritimler",
        "url": "https://www.youtube.com/results?search_query=beden+perk%C3%BCsyonu+ba%C5%9Flang%C4%B1%C3%A7+temel+ritimler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: body percussion beginners easy rhythm tutorial",
        "url": "https://www.youtube.com/results?search_query=body+percussion+beginners+easy+rhythm+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ses çıkarmak için göğse veya bacağa aşırı sert vurmak",
      "Ayağı yere vururken tüm ağırlığı kilitleyip ritmin geri kalanını geciktirmek",
      "Nefesini tutup vuruşları hızlıca bitirmeye çalışmak"
    ],
    "quit_reasons": [
      {
        "reason": "Karmaşık videolardaki gibi hızlı yapamıyorum.",
        "solution": "Hız yerine temiz tınıya odaklan; yavaş ve net çalınan basit bir groove her zaman daha etkileyicidir."
      },
      {
        "reason": "Tek başıma yaparken bir süre sonra tekrar ediyor.",
        "solution": "Farklı müzik türlerinin (funk, rock, halk müziği) üzerine eşlik et veya 9/8 gibi aksak ritimleri dene."
      },
      {
        "reason": "Parmaklarımı şıklatamıyorum.",
        "solution": "Şıklatma yerine elin arkasıyla diğer avuca vurma veya parmak uçlarıyla göğse dokunma gibi alternatif sesler kullan."
      }
    ]
  },
  "poi-cevirme": {
    "shortDescription": "Poi çevirmede iki ip ucundaki ağırlıkları bedeninin etrafında daireler çizdirerek hipnotik bir akış yaratırsın. Evde bir çift uzun çorabın içine tenis topu koyarak bile beş dakikada ilk paralel dönüşlerini yapabilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.75,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yumuşak antrenman çorap poi (sock poi) çifti",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Yumuşak yapısı sayesinde ilk haftalarda kendine çarpsan bile hiç acıtmaz."
        },
        {
          "item": "Ev yapımı alternatif: iki uzun çorap ve tenis topları",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "Hobiye ısınıp ısınmayacağını test etmek için aynı gün beş dakikada kendi pratik poi'ni yapabilirsin."
        },
        {
          "item": "LED ışıklı gösteri poi çifti",
          "is_mandatory": false,
          "approx_cost": 1350,
          "note": "Temel örgü (weave) hareketlerini çözdükten sonra akşam parkta büyüleyici izler çizmek istersen alabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Paralel daireler ve 2 vuruşlu örgü (2-Beat Weave)",
      "duration_minutes": 15,
      "materials_needed": "Yumuşak antrenman poi çifti (veya tenis toplu uzun çoraplar) ve açık bir alan.",
      "home_alternative": "İki uzun çorabın içine birer tenis topu veya pirinç dolu küçük kese koyup uçlarını bağlayarak hemen çalışabilirsin.",
      "steps": [
        "Poi ipini kolunun uzanabildiği ölçüden kısa tut; ağırlık aşağı sarkarken yere değmemeli.",
        "İki yanından aynı anda öne doğru paralel dikey daireler çizerek kollarının düzlemini (wall plane veya wheel plane) koru.",
        "Sağ ve sol elini senkronize ettikten sonra aralarına yarım tur zaman farkı (split-time) koyarak sırayla döndür.",
        "Önce sadece sağ elinle sol yanına ve tekrar sağ yanına geçerek yana yatık bir sekiz (weave) çiz.",
        "Aynı çapraz geçişi önce bir elle sonra iki elle sırayla birleştirip ilk 2 vuruşlu örgünü dene."
      ],
      "success_criterion": "Poi'leri birbirine dolamadan 20 saniye boyunca paralel ve sırayla dönüşleri sürdürdün.",
      "expected_outcome": "Hem beyin-el koordinasyonunu açan hem de flow arts dünyasına kapı açan ilk akış hareketi.",
      "safety_note": "Çalışmaya başlamadan önce çevrende kırılacak eşya veya başka biri olmadığından emin ol ve sert ağırlıklar kullanma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düzlem kontrolü",
        "goal": "Paralel daireleri sabitle",
        "duration_minutes": 15,
        "activity": "Öne ve geriye doğru paralel daireleri kollarını savurmadan bilekten çevirerek çalış."
      },
      {
        "day": 2,
        "title": "Split-time ritmi",
        "goal": "İki eli sıraya sok",
        "duration_minutes": 20,
        "activity": "Sağ tepeye çıkarken sol aşağıda kalacak şekilde aralı dönüş zamanlamasını oturt."
      },
      {
        "day": 3,
        "title": "Tek elle weave",
        "goal": "Gövde önüne geçmeyi öğren",
        "duration_minutes": 20,
        "activity": "Önce sağ elle, sonra sol elle gövdenin bir yanından diğer yanına çapraz sekiz çiz."
      },
      {
        "day": 4,
        "title": "2-Beat Weave",
        "goal": "İki elle örgüyü birleştir",
        "duration_minutes": 25,
        "activity": "Split-time dönüşten çıkıp iki eli sırayla gövde önünde kesiştirerek 2 vuruşlu örgü kur."
      },
      {
        "day": 5,
        "title": "Geriye doğru weave",
        "goal": "Ters yönü keşfet",
        "duration_minutes": 20,
        "activity": "Aynı örgüyü bu kez daireleri arkaya doğru çevirerek yavaşça dene."
      },
      {
        "day": 6,
        "title": "Yön değiştirme (Turn)",
        "goal": "Bedeninle birlikte dön",
        "duration_minutes": 20,
        "activity": "Öne çevirirken kendi ekseninde 180 derece dönüp geriye çevirmeye geçiş yap."
      },
      {
        "day": 7,
        "title": "Müzikli ilk akış",
        "goal": "Düzlemleri eğlenceyle birleştir",
        "duration_minutes": 20,
        "activity": "Parkta veya açık alanda sevdiğin bir elektronik/chill müzik açıp öğrendiklerini akıt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: poi çevirme başlangıç dersleri",
        "url": "https://www.youtube.com/results?search_query=poi+%C3%A7evirme+ba%C5%9Flang%C4%B1%C3%A7+dersleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: poi spinning beginners 2 beat weave planes",
        "url": "https://www.youtube.com/results?search_query=poi+spinning+beginners+2+beat+weave+planes",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Omuzları gerip tüm kolu savurarak bileği kilitlemek",
      "İpi çok uzun bırakıp ağırlığın sık sık yere veya bacağa çarpmasına yol açmak",
      "Çevirirken düzlemi kaybedip poi'lerin elips şeklinde dağılmasına izin vermek"
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli kendime çarpıyorum ve sinirim bozuluyor.",
        "solution": "Ağır ve sert toplar yerine mutlaka yumuşak çorap poi kullan; çarpmalar öğrenmenin doğal geri bildirimidir."
      },
      {
        "reason": "Sol elim sağ elim kadar koordineli değil.",
        "solution": "Her seansta önce 3 dakika sadece zayıf elinle çevirme yaparak aradaki farkı hızla kapat."
      },
      {
        "reason": "Hareketleri nasıl bağlayacağımı bilemiyorum.",
        "solution": "Bir ay boyunca sadece ileri daire, geri daire ve 2-beat weave üçlüsünü akıcı bağlamaya odaklan."
      }
    ]
  },
  "cizgi-dansi-line-dance": {
    "shortDescription": "Çizgi dansında partnere ihtiyaç duymadan bir grup ya da tek başına aynı tekrarlı adım dizisini müziğin dört yönüne dönerek uygularsın. Hafif adımları ve çabuk öğrenilen ritimleriyle hem zihni dinç tutar hem de ilk günden bütün bir şarkıyı baştan sona dans etmeni sağlar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.65,
      "creativity": 0.25,
      "physical_movement": 0.8,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Düz ve hafif kaygan tabanlı kapalı ayakkabı veya çorap",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Yön dönüşlerinde (quarter turn) dizleri zorlamamak için zemine aşırı yapışmayan düz bir taban yeterlidir."
        },
        {
          "item": "Rahat günlük pantolon veya tişört",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Özel bir kostüm gerekmeden günlük rahat kıyafetinle hemen katılabilirsin."
        },
        {
          "item": "Topluluk line dance akşamı girişi",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Öğrendiğin klasik dansları kalabalık bir çizgi halinde yapmak için sonradan değerlendirebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Grapevine ve 16 sayılık 4 duvar dansını öğren",
      "duration_minutes": 15,
      "materials_needed": "Kaygan tabanlı ayakkabı veya çorap, iki metrekarelik boş alan ve orta tempo bir müzik.",
      "home_alternative": "Evde dört duvarlı bir odanın ortasında tek başına tüm adımları sırayla deneyebilirsin.",
      "steps": [
        "1-4 sayılarında sağa doğru grapevine yap: sağ adım sağa, sol adım sağın arkasına, sağ adım sağa, sol ayak ucu yanına dokun (touch).",
        "5-8 sayılarında aynısını sola doğru yap: sol adım sola, sağ adım solun arkasına, sol adım sola, sağ ayak ucu dokun.",
        "9-12 sayılarında öne üç adım yürü (sağ-sol-sağ) ve 12'de sol topuğu yere dokundur.",
        "13-16 sayılarında geriye üç adım yürü (sol-sağ-sol) ve son adımda gövdeni çeyrek tur sağa çevir.",
        "Şimdi yüzün yeni duvara dönükken bu 16 sayılık döngüyü müzik bitene kadar tekrarla."
      ],
      "success_criterion": "Odanın dört duvarına sırayla dönerek 16 sayılık çizgi dansı kalıbını iki tam tur aksatmadan yaptın.",
      "expected_outcome": "İlk günden bir şarkının tamamını baştan sona akıcı biçimde dans edebilmenin keyfi.",
      "safety_note": "Çeyrek dönüşlerde topuk-parmak ucu geçişini yumuşak yap, yapışkan tabanlı ayakkabıyla dizini bükerek dönmeye çalışma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Grapevine ve dokunuş",
        "goal": "Yan adım geçişini öğren",
        "duration_minutes": 15,
        "activity": "Sağa ve sola grapevine ile topuk-parmak dokunuşlarını sayarak tekrar et."
      },
      {
        "day": 2,
        "title": "İlk 16 sayılık dans",
        "goal": "4 duvar mantığını çöz",
        "duration_minutes": 20,
        "activity": "Bir başlangıç line dance şarkısında 16 sayılık kalıbı dört duvara dönerek uygula."
      },
      {
        "day": 3,
        "title": "Jazz Box figürü",
        "goal": "Çapraz kare adımı tanı",
        "duration_minutes": 20,
        "activity": "Sağı solun önüne çaprazla, sola geri bas, sağa aç ve yanına kapat (jazz box) figürünü çalış."
      },
      {
        "day": 4,
        "title": "Lock step ve shuffle",
        "goal": "İleri akışı hızlandır",
        "duration_minutes": 20,
        "activity": "Öne doğru küçük üçlü adım (shuffle) ve ayak kilitleme adımlarını yavaşça dene."
      },
      {
        "day": 5,
        "title": "32 sayılık klasik dans",
        "goal": "Hafıza süresini uzat",
        "duration_minutes": 25,
        "activity": "Bilinen kolay bir 32 sayılık çizgi dansı (ör. Electric Slide) videosuyla baştan sona çalış."
      },
      {
        "day": 6,
        "title": "Farklı müzik türleri",
        "goal": "Pop ve Latin ritim dene",
        "duration_minutes": 20,
        "activity": "Sadece country değil, güncel pop veya cha-cha ritimli bir line dance koreografisi dene."
      },
      {
        "day": 7,
        "title": "Bağımsız tam tur",
        "goal": "Videoya bakmadan dans et",
        "duration_minutes": 20,
        "activity": "Öğrendiğin 32 sayılık dansı sadece müziği dinleyerek kendi başına baştan sona yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: line dance çizgi dansı başlangıç adımları",
        "url": "https://www.youtube.com/results?search_query=line+dance+%C3%A7izgi+dans%C4%B1+ba%C5%9Flang%C4%B1%C3%A7+ad%C4%B1mlar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner line dance step sheet tutorial grapevine",
        "url": "https://www.youtube.com/results?search_query=beginner+line+dance+step+sheet+tutorial+grapevine",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Dokunuş (touch) adımına tüm ağırlığı verip bir sonraki adımı ters ayakla başlatmak",
      "Sadece ayaklara bakıp bir sonraki duvar dönüşünü kaçırmak",
      "Büyük adımlar atıp müzik hızlandığında geride kalmak"
    ],
    "quit_reasons": [
      {
        "reason": "Adım sıralamasını bir türlü aklımda tutamıyorum.",
        "solution": "Sayıları değil hareketin hikayesini 'yan-arka-yan-dokun' diye içinden seslendirerek öğren."
      },
      {
        "reason": "Country müzik bana hitap etmiyor.",
        "solution": "Modern line dance pop, funk, disco ve Latin şarkılarla da yapılıyor; sevdiğin türden seç."
      },
      {
        "reason": "Yönüm karışınca gruptan kopuyorum.",
        "solution": "Yanlış duvara dönsen bile gülümse ve sonraki 8 sayının başında grubun baktığı yöne katıl."
      }
    ]
  },
  "voleybol": {
    "shortDescription": "Voleybolda top yere düşmeden önceki o son saniye kurtarışları ve paslaşmalar seni hem zihnen hem bedenen oyunun tam ortasında tutar. Tek başına bile duvara karşı yapacağın manşet ve parmak pası çalışmalarıyla ilk maçına hazır hale gelebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.35,
      "physical_movement": 0.95,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.2,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 800,
      "starter_kit": [
        {
          "item": "Yumuşak dokulu giriş seviyesi voleybol topu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "İlk haftalarda kollarının acımaması için sert plastik yerine yumuşak sentetik deri bir top seçmelisin."
        },
        {
          "item": "Sünger dolgulu voleybol dizliği çifti",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Alçak toplara uzanırken dizlerini salon zemininden korumak için temel güvenlik parçasıdır."
        },
        {
          "item": "Açık voleybol grubu saha/salon katılım payı",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Haftalık amatör karma maçlara katılmak için saha kirasına ortak olursun."
        },
        {
          "item": "Parmak koruyucu elastik spor bandı",
          "is_mandatory": false,
          "approx_cost": 140,
          "note": "Parmak pası ve blok çalışmalarında parmak eklemlerini desteklemek için pratiktir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Manşet platformunu kur ve duvarda 10 pas yap",
      "duration_minutes": 15,
      "materials_needed": "Voleybol topu, rahat spor kıyafet ve düz bir dış duvar (veya boş bahçe alanı).",
      "home_alternative": "Top yoksa elinle dikey olarak yumuşak bir minderi itip manşet duruşunu ve kol platformunu ayna önünde 5 dakika çalıştırabilirsin.",
      "steps": [
        "Ayaklarını omuz genişliğinden biraz fazla aç, bir ayağını yarım adım öne koy ve dizlerini bük.",
        "Bir elinin avuç içini diğer elinin avuç içine yerleştirip iki başparmağı yan yana paralel birleştir.",
        "Dirseklerini tamamen düz tutup omuzlarını hafifçe öne yuvarlayarak düz bir ön kol platformu oluştur.",
        "Topu duvara göz hizasının biraz üstüne at, top düşerken bacaklarınla hafifçe yükselip ön kollarınla duvara geri gönder.",
        "Kolları savurmadan bacak gücüyle art arda en az 5-10 kontrollü manşet pası yapmayı dene."
      ],
      "success_criterion": "Dirseklerini bükmeden ve topu yana kaçırmadan duvara karşı 10 kontrollü manşet pası tamamladın.",
      "expected_outcome": "Amatör bir maçta ilk servisi karşılayabilecek sağlam bir manşet temeli.",
      "safety_note": "Parmaklarını asla birbirine kenetleme; parmakların sıkışıp burkulmasını önlemek için elleri üst üste koy. Başlamadan omuz ve bilekleri ısıt."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Manşet platformu",
        "goal": "Doğru temas noktasını bul",
        "duration_minutes": 30,
        "activity": "Isınma sonrası havaya kendin atıp tutarak ve duvara tekli pas atarak doğru ön kol temasını çalış."
      },
      {
        "day": 2,
        "title": "Parmak pası penceresi",
        "goal": "Baş üstü pas formunu kur",
        "duration_minutes": 30,
        "activity": "Alnının önünde ellerle üçgen pencere aç, topu yumuşak parmak uçlarıyla yakalayıp dikey ve duvara pasla."
      },
      {
        "day": 3,
        "title": "Hareketli pas ve duruş",
        "goal": "Topun altına erken gir",
        "duration_minutes": 30,
        "activity": "Topu sağa ve sola at, yana adım alıp durduktan sonra sabit gövdeyle manşet veya parmak pası ver."
      },
      {
        "day": 4,
        "title": "Alttan servis",
        "goal": "Güvenli başlangıç atışı öğren",
        "duration_minutes": 30,
        "activity": "Açık bir alanda file mesafesini hayal edip topu elinden hafifçe bırakarak alttan servis vuruşu çalış."
      },
      {
        "day": 5,
        "title": "Pas kombinasyonu",
        "goal": "Manşet ve parmak pasını bağla",
        "duration_minutes": 30,
        "activity": "Duvarda bir manşet, bir parmak pası şeklinde art arda 15 paslık seriler yakalamaya çalış."
      },
      {
        "day": 6,
        "title": "Açık grup veya saha oyunu",
        "goal": "Takım iletişimini yaşa",
        "duration_minutes": 60,
        "activity": "Amatör bir voleybol grubuna veya park sahasındaki dostluk oyununa katıl; her topa giderken sesli iletişim kur."
      },
      {
        "day": 7,
        "title": "Omuz esnetme ve değerlendirme",
        "goal": "Haftayı dinlenerek kapat",
        "duration_minutes": 25,
        "activity": "Omuz, bilek ve bacak esnetmeleri yapıp ilk maçında geliştirmek istediğin tek beceriyi belirle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: voleybol manşet ve parmak pası nasıl atılır",
        "url": "https://www.youtube.com/results?search_query=voleybol+man%C5%9Fet+ve+parmak+pas%C4%B1+nas%C4%B1l+at%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: volleyball beginners forearm pass setting serve",
        "url": "https://www.youtube.com/results?search_query=volleyball+beginners+forearm+pass+setting+serve",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Manşet atarken parmakları iç içe kilitleyip kolları yukarı savurmak",
      "Parmak pasında topu avuç içiyle yakalayıp itmek (taşıma hatası)",
      "Servis beklerken dizleri düz tutup topa geç tepki vermek"
    ],
    "quit_reasons": [
      {
        "reason": "İlk maçta kollarım çok ağrıdı ve morardı.",
        "solution": "Sert dış mekan topları yerine yumuşak salon topu kullan ve ilk hafta seansları 25 dakikayla sınırla."
      },
      {
        "reason": "Oynayacak 12 kişilik grup bulamıyorum.",
        "solution": "Parklardaki çim/kum sahalarda ikişerli üçerli paslaşmayla başla veya belediyelerin açık voleybol gruplarına yazıl."
      },
      {
        "reason": "Topun yönünü bir türlü ayarlayamıyorum.",
        "solution": "Topa vurmak yerine omuzlarını ve göbeğini topu göndermek istediğin hedefe çevir."
      }
    ]
  },
  "basketbol": {
    "shortDescription": "Açık bir potanın altında topu yere vurmaya başladığın anda ritmin hızlanır ve zihnin tamamen oyuna odaklanır. Tek başına şut çalışsan da mahalle maçına katılsan da ilk isabetin keyfi bambaşkadır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.45,
      "physical_movement": 0.95,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "7 numara dış mekan kauçuk/kompozit basketbol topu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Asfalt ve beton sahalarda aşınmaya dayanıklı dış mekan modeli seç."
        },
        {
          "item": "Bilek destekli veya yastıklamalı spor ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1800,
          "note": "Başlangıçta elindeki rahat bir koşu veya günlük spor ayakkabısı da iş görür."
        },
        {
          "item": "Su matarası ve küçük el havlusu",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Açık sahada terlediğinde ellerini kuru tutmak top hakimiyetini artırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Panya köşesinden ilk 5 yakın mesafe isabetini bul",
      "duration_minutes": 15,
      "materials_needed": "Basketbol topu, spor ayakkabısı ve halka açık bir basketbol potası.",
      "home_alternative": "Evde yumuşak bir top veya çorap topuyla koltuk yanındaki bir hedefe tek elle bilek kırarak yumuşak atış formu çalış.",
      "steps": [
        "Sahaya çıkıp 3 dakika omuz, el bileği ve ayak bileği ısınması yap.",
        "Sağ ve sol elinle yerinde 20'şer kez göğüs hizasında top sektir.",
        "Pota altının sağ çaprazında, çembere bir adım uzaklıkta dur.",
        "Topu avuç içine değil parmak uçlarına oturtup panya dikdörtgeninin sağ üst köşesine doğru bırak.",
        "Aynı noktadan arka arkaya 5 isabet yakaladıktan sonra sol çapraza geçip tekrarla."
      ],
      "success_criterion": "Hem sağ hem sol çaprazdan panyayı kullanarak toplam 10 yakın mesafe atışını çemberden geçirdin.",
      "expected_outcome": "Şut mekaniğinin temel bilek kırışını ve panya açısını ilk günden kavramış olursun.",
      "safety_note": "Islak veya kumlu beton sahada ani yön değişimi yapma; bilek burkulmasını önlemek için bağcıklarını sıkı bağla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Pota altı tanışması",
        "goal": "Top tutuşunu ve panya açısını hisset",
        "duration_minutes": 25,
        "activity": "Kısa ısınmanın ardından pota altının iki yanından yakın mesafe panya atışları çalış."
      },
      {
        "day": 2,
        "title": "İki elle top sürme",
        "goal": "Kafanı kaldırmadan topu kontrol et",
        "duration_minutes": 20,
        "activity": "Saha çizgisi boyunca yürürken sağ ve sol elinle topu bel hizasında sektir; topa bakmamaya çalış."
      },
      {
        "day": 3,
        "title": "Serbest atış ritmi",
        "goal": "Dengeli duruş ve bilek takibi kur",
        "duration_minutes": 30,
        "activity": "Serbest atış çizgisinden önce dizlerini büküp nefes vererek 20 şut dene ve isabet sayını not al."
      },
      {
        "day": 4,
        "title": "Hafif yenilenme ve ayak oyunu",
        "goal": "Savunma kayması ve denge geliştir",
        "duration_minutes": 15,
        "activity": "Evde veya düz alanda 3 set boyunca 30 saniyelik alçak savunma adımlaması ve esneme yap."
      },
      {
        "day": 5,
        "title": "Turnike adımlaması",
        "goal": "Sağ-sol iki adım ritmini oturt",
        "duration_minutes": 30,
        "activity": "Üç sayı çizgisinden potaya doğru yavaş tempoda koşup iki adımlı turnike bırakmayı çalış."
      },
      {
        "day": 6,
        "title": "3'e 3 açık saha oyunu",
        "goal": "Öğrendiklerini gerçek tempoda dene",
        "duration_minutes": 40,
        "activity": "Mahalle sahasında bir arkadaş grubuna katılıp kısa maçlarda pas ve şut pozisyonu ara."
      },
      {
        "day": 7,
        "title": "Haftalık şut karnesi",
        "goal": "Gelişimini ölç ve keyifle bitir",
        "duration_minutes": 20,
        "activity": "İlk gün yaptığın yakın mesafe ve serbest atış serisini tekrarlayıp isabet farkını gör."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için basketbol şut ve top sürme",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+basketbol+%C5%9Fut+ve+top+s%C3%BCrme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: basketball beginner shooting form and dribbling",
        "url": "https://www.youtube.com/results?search_query=basketball+beginner+shooting+form+and+dribbling",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu parmak uçları yerine avuç içiyle kavrayarak şut atmak",
      "Top sürerken sürekli yere bakıp saha görüşünü kaybetmek",
      "Yalnızca baskın elle çalışıp zayıf eli tamamen ihmal etmek"
    ],
    "quit_reasons": [
      {
        "reason": "Şutlarım bir türlü girmiyor.",
        "solution": "Üçlük çizgisinden uzaklaş; bir hafta boyunca sadece pota altı ve yakın orta mesafeden form oturt."
      },
      {
        "reason": "Birlikte oynayacak kimsem yok.",
        "solution": "Hafta sonu sabahları yakındaki açık sahalara uğra; tek pota maçlarda dördüncü ya da altıncı oyuncu her zaman aranır."
      },
      {
        "reason": "Kondisyonum maçta hemen bitiyor.",
        "solution": "Tam saha yerine yarım saha 3'e 3 oyunlarla başla ve set aralarında mutlaka su molası ver."
      }
    ]
  },
  "futbol": {
    "shortDescription": "Ayağının içiyle temiz bir pas çıkardığında hem takım arkadaşınla sessiz bir anlaşma kurarsın hem de sahanın temposuna ortak olursun. İster duvara karşı çalış ister halı sahada ter at, hareketin akışı seni hemen yakalar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.5,
      "physical_movement": 1,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "Halı saha veya çim zemine uygun krampon",
          "is_mandatory": true,
          "approx_cost": 1400,
          "note": "Halı sahada oynayacaksan çok dişli taban (TF) seçmek diz ve bilek sağlığını korur."
        },
        {
          "item": "Hafif tekmelik ve uzun futbol çorabı",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "İkili mücadelelerde kaval kemiğini basit darbelerden korur."
        },
        {
          "item": "5 numara antrenman futbol topu",
          "is_mandatory": false,
          "approx_cost": 550,
          "note": "Maçlarda saha veya ekip arkadaşları top getirse de kendi topunla duvar pası çalışmak büyük avantaj sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Duvardan dönen topu iki ayakla tek dokunuşta kontrol et",
      "duration_minutes": 15,
      "materials_needed": "Futbol topu, rahat spor ayakkabı ve düz bir duvar.",
      "home_alternative": "Evde yumuşak bir sünger topla koridorda iki ayak içiyle birbirine kısa yerden paslar gönder.",
      "steps": [
        "Baldır, arka bacak ve kalça kaslarını 4 dakika dinamik hareketlerle ısıt.",
        "Duvarın 3-4 metre karşısına geç ve destek ayağını topun yanına paralel yerleştir.",
        "Sağ ayak içinle duvara yerden orta şiddette pas at, dönen topu ayak içinle yumuşatıp durdur.",
        "Aynı çalışmayı 10 kez sağ, 10 kez sol ayakla tekrarla.",
        "Son 3 dakikada topu durdurmadan, her iki ayakla sırayla 10 kez kesintisiz duvar pası yap."
      ],
      "success_criterion": "Topu kontrol ederken ayağından yarım metreden fazla sektirmeden art arda 10 temiz duvar pası tamamladın.",
      "expected_outcome": "Maç içinde pas alıp verirken panik yaşamayacağın temel ilk dokunuş dengesini kazanırsın.",
      "safety_note": "Sert asfaltta krampon giyme; zemin kaygansa taban tutuşunu kontrol edip ani dönüşlerden kaçın."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk dokunuş ve duvar pası",
        "goal": "Yerden gelen topu yumuşatmayı öğren",
        "duration_minutes": 20,
        "activity": "Duvar karşısında iki ayakla yerden pas ve top durdurma alıştırmaları yap."
      },
      {
        "day": 2,
        "title": "Ayak içi ve üstü top sürme",
        "goal": "Topu ayağına yakın tutarak hızlan",
        "duration_minutes": 25,
        "activity": "Parkta veya boş alanda 20 metrelik hatta slalom yürüyüşü ve hafif koşuyla top sür."
      },
      {
        "day": 3,
        "title": "Çeviklik ve koşu adımlaması",
        "goal": "Ani yön değişimine hazırlan",
        "duration_minutes": 20,
        "activity": "Topsuz kısa sprintler, yan adımlar ve bacak esnetme hareketleri uygula."
      },
      {
        "day": 4,
        "title": "Hedefe yerden şut",
        "goal": "Vuruş açısını ve dengeyi kur",
        "duration_minutes": 25,
        "activity": "Boş kalede veya duvardaki hedef işaretine ayak içi ve ayak üstüyle isabetli vuruşlar dene."
      },
      {
        "day": 5,
        "title": "Dinlenme ve maç okuma",
        "goal": "Pozisyon alma bilincini artır",
        "duration_minutes": 15,
        "activity": "Kısa bir esneme sonrasında sevdiğin bir oyuncunun topsuz koşularını 10 dakika gözlemle."
      },
      {
        "day": 6,
        "title": "İlk halı saha veya park maçı",
        "goal": "Basit pas oyununu sahaya taşı",
        "duration_minutes": 55,
        "activity": "Maç boyunca ilk hedefini 'topu al, en yakın boş arkadaşına ver' kuralıyla tut ve oyunun tadını çıkar."
      },
      {
        "day": 7,
        "title": "Hafif yürüyüş ve soğuma",
        "goal": "Kas yorgunluğunu at",
        "duration_minutes": 20,
        "activity": "Maç sonrası bacaklarını rahatlatan yürüyüş ve 10 dakikalık esneme rutini yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: futbol temel pas ve top kontrolü antrenmanı",
        "url": "https://www.youtube.com/results?search_query=futbol+temel+pas+ve+top+kontrol%C3%BC+antrenman%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: football first touch and passing drills beginners",
        "url": "https://www.youtube.com/results?search_query=football+first+touch+and+passing+drills+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topa burunla kontrolsüz vurup pas yönünü kaçırmak",
      "Isınmadan maçın ilk dakikasında tam güç şut denemek",
      "Topu ayağında gereğinden fazla tutup pas opsiyonlarını kapatmak"
    ],
    "quit_reasons": [
      {
        "reason": "Maçın temposuna yetişemiyorum.",
        "solution": "İlk maçlarda kanat veya defansta daha dar bir bölgede kalıp kısa koşularla nefesini ekonomik kullan."
      },
      {
        "reason": "Ayağıma gelen topları kaybediyorum.",
        "solution": "Top gelmeden önce etrafına bir kez bakıp ilk pas vereceğin kişiyi önceden seç."
      },
      {
        "reason": "Halı saha ücreti her hafta bütçemi zorluyor.",
        "solution": "İki haftada bir halı sahaya çıkıp ara haftalarda ücretsiz park veya belediye sahalarında arkadaşlarınla çalış."
      }
    ]
  },
  "hentbol": {
    "shortDescription": "Elinde kavradığın topla üç adım atıp havalanarak kaleye şut çıkardığında oyunun hızı damarlarında hissedilir. Hem üst gövde gücünü hem de takım içi hızlı pas refleksini aynı anda geliştirirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.45,
      "physical_movement": 0.95,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.2,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 500,
      "starter_kit": [
        {
          "item": "2 veya 3 numara kavranabilir hentbol topu",
          "is_mandatory": true,
          "approx_cost": 600,
          "note": "Reçine kullanmayan salonlar için yüzeyi tırtıklı ve yumuşak kavranan modelleri tercih et."
        },
        {
          "item": "İz bırakmayan kauçuk tabanlı salon ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 1500,
          "note": "Yanal kaymalarda tabanı zemine tutunan voleybol veya hentbol ayakkabısı burkulmayı önler."
        },
        {
          "item": "El bileği desteği veya sporcu bandajı",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Üst üste sert pas ve şut çalışırken bileği destekler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç adımlı temel omuz üstü pas ve atış mekaniğini kur",
      "duration_minutes": 15,
      "materials_needed": "Hentbol topu, salon ayakkabısı ve düz bir duvar.",
      "home_alternative": "Evde eline sığan yumuşak bir top veya tenis topuyla ayna karşısında dirsek yüksekliğini koruyarak atış adımlaması çalış.",
      "steps": [
        "Omuz, dirsek ve el bileğini 4 dakika dairesel hareketlerle ısıt.",
        "Duvarın 4 metre karşısında ters ayağın önde olacak şekilde duruş al.",
        "Atış kolunu geriye aç, dirseğini omuz seviyesinin üstünde tut ve gövdeni çevirerek duvara pas gönder.",
        "Sonraki aşamada üç adım atarak ('sol-sağ-sol' ya da 'sağ-sol-sağ') son adımda atışını tamamla.",
        "Dönen topu iki elle göğsüne yumuşakça alıp 10 temiz tekrar yap."
      ],
      "success_criterion": "Dirseğini düşürmeden ve adımlamayı şaşırmadan duvara 10 dengeli üç adımlı pas gönderdin.",
      "expected_outcome": "Hentbolun imza hareketi olan güçlü omuz üstü atışın temel gövde rotasyonunu öğrenirsin.",
      "safety_note": "Soğuk omuzla asla maksimum güçte şut deneme; dirsek ve omuzda keskin ağrı hissedersen atışı hemen durdur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Omuz ısıtma ve temel pas",
        "goal": "Dirsek yüksekliğini ve doğru tutuşu oturt",
        "duration_minutes": 20,
        "activity": "Duvarda omuz üstü ve yerden sektirmeli pasları sağ ve sol ayak önde olacak şekilde çalış."
      },
      {
        "day": 2,
        "title": "Üç adım kuralı pratiği",
        "goal": "Topu elinde tutarak üç adımı say",
        "duration_minutes": 25,
        "activity": "Salonda veya düz alanda bir kez top sektirip ardından net üç adımla biten pas serileri yap."
      },
      {
        "day": 3,
        "title": "Çeviklik ve savunma adımı",
        "goal": "Kalça ve ayak hızını artır",
        "duration_minutes": 20,
        "activity": "Kısa yan kaymalar, geri koşular ve omuz esnetme hareketleriyle kondisyonunu besle."
      },
      {
        "day": 4,
        "title": "Sıçrayarak şut adımı",
        "goal": "Son adımda yukarı yüksel",
        "duration_minutes": 25,
        "activity": "Kale veya duvar hedefi önünde üçüncü adımda yukarı sıçrayıp havada atış yapmayı dene."
      },
      {
        "day": 5,
        "title": "Kural ve pozisyon tanıma",
        "goal": "6 metre çizgisi ve hücum düzenini çöz",
        "duration_minutes": 15,
        "activity": "Kısa bir esneme sonrası hentbol maçında kanat ve oyun kurucu pozisyonlarının nasıl yer değiştirdiğini incele."
      },
      {
        "day": 6,
        "title": "Amatör salon antrenmanı",
        "goal": "Takım içi pas trafiğine katıl",
        "duration_minutes": 55,
        "activity": "Yerel bir amatör hentbol grubunun veya kulübün deneme seansına katılıp pas ve yarım saha maç oyna."
      },
      {
        "day": 7,
        "title": "Üst gövde rahatlatma",
        "goal": "Omuz ve sırt kaslarını gevşet",
        "duration_minutes": 20,
        "activity": "Hafif yürüyüş ardından göğüs, omuz ve ön kol kaslarına esneme uygula."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hentbol temel kurallar ve üç adım atış tekniği",
        "url": "https://www.youtube.com/results?search_query=hentbol+temel+kurallar+ve+%C3%BC%C3%A7+ad%C4%B1m+at%C4%B1%C5%9F+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: handball beginner shooting and 3 step rule",
        "url": "https://www.youtube.com/results?search_query=handball+beginner+shooting+and+3+step+rule",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Şut atarken dirseği omuz hizasının altına düşürmek",
      "Atış koluyla aynı taraftaki ayağı öne basıp dengeyi kaybetmek",
      "6 metre kale sahası çizgisine basarak kural ihlali yapmak"
    ],
    "quit_reasons": [
      {
        "reason": "İlk maçlarda omzum ve kolum çok ağrıyor.",
        "solution": "İlk iki hafta tam güç şut yerine pas kalitesine ve omuz ısıtma süresini uzatmaya odaklan."
      },
      {
        "reason": "Şehrimde amatör grup bulamıyorum.",
        "solution": "Üniversite spor kulüplerinin açık antrenmanlarını veya belediye spor merkezlerini ara; bulamazsan arkadaşlarınla mini kale/park versiyonunu oyna."
      },
      {
        "reason": "Top tek elimden kayıyor.",
        "solution": "Bir numara küçük (2 numara) veya tırtıklı grip yüzeyli toplarla çalışarak avuç kavrayışını kolaylaştır."
      }
    ]
  },
  "ultimate-frizbi": {
    "shortDescription": "Hakemsiz, tamamen centilmenlik ruhuyla oynanan bu oyunda diski süzülerek takım arkadaşının koşu yoluna bırakmanın tadı benzersizdir. Çimlerin üstünde koşarken hem yüksek kardiyo yapar hem de sıcak bir topluluğa girersin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.7,
      "creativity": 0.55,
      "physical_movement": 0.9,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "175 gram standart ultimate frizbi diski",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "Hafif plaj frizbileri rüzgarda sapar; 175 gramlık standart disk havada düz süzülür."
        },
        {
          "item": "Çim zemine uygun krampon veya dişli koşu ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1300,
          "note": "Parkta antrenman için normal spor ayakkabı yeter, ıslak çim maçlarında dişli taban kaymayı önler."
        },
        {
          "item": "Açık ve koyu renk iki spor tişörtü",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Pick-up maçlarda takımları hızlıca ayırmak için çantanda bir beyaz bir koyu tişört taşı."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Diski sarsmadan 10 düz backhand pas ve iki elle sandviç yakalama",
      "duration_minutes": 15,
      "materials_needed": "175 gram frizbi diski ve bir arkadaş (veya parkta hedef ağaç/koni).",
      "home_alternative": "Evde yumuşak bir bez veya köpük diskle kısa mesafede sadece bilek dönüşü ve iki elle sandviç yakalama hareketini çalış.",
      "steps": [
        "Parkta rüzgarı yandan değil arkandan veya karşından hissedecek şekilde 8-10 metre mesafe aç.",
        "Diski backhand tutuşuyla (başparmak üstte, işaret parmağı kenar çizgisinde, diğer parmaklar altta) kavra.",
        "Ters ayağınla hedefe adım atıp diski yere paralel tutarak yalnızca bilek hareketiyle pası çıkar.",
        "Sana gelen diski tek elle yakalamaya çalışmak yerine bir elin üstten diğer elin alttan kapatacağı 'sandviç' tekniğiyle tut.",
        "Aynı şekilde 10 başarılı karşılıklı pas tamamla."
      ],
      "success_criterion": "Diskin yalpalamadan havada düz süzüldüğü 10 backhand pas attın ve gelenleri sandviç yakalamayla düşürmeden tuttun.",
      "expected_outcome": "Frizbinin sadece kol gücüyle değil bilek dönüşüyle uçtuğunu ilk 15 dakikada keşfedersin.",
      "safety_note": "Açık parkta çevredeki yürüyüşçülerin koşu yoluna doğru atış yapma; göz temasını kurmadan pas çıkarma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düz backhand ve sandviç yakalama",
        "goal": "Diski sarsmadan uçurmayı öğren",
        "duration_minutes": 25,
        "activity": "Yakın mesafeden backhand tutuşu, düz bırakış açısı ve iki elle sandviç yakalama çalış."
      },
      {
        "day": 2,
        "title": "Forehand (flick) ile tanışma",
        "goal": "İki yönlü pas tehdidi kazan",
        "duration_minutes": 25,
        "activity": "İşaret ve orta parmağı diskin iç kenarına yaslayıp sadece bilek patlamasıyla kısa forehand paslar dene."
      },
      {
        "day": 3,
        "title": "Koşu sırasında yakalama",
        "goal": "Hareket halinde disk takibi yap",
        "duration_minutes": 20,
        "activity": "Arkadaşının önüne attığı paslara çapraz koşu (cut) yaparak yetiş ve yakaladığında hemen dur."
      },
      {
        "day": 4,
        "title": "Pivot ayağı ve alan açma",
        "goal": "Yerinden oynamadan açı değiştir",
        "duration_minutes": 20,
        "activity": "Tek ayağını yere sabitleyip gövdeni sağa sola uzatarak savunma yanından pas çıkarma alıştırması yap."
      },
      {
        "day": 5,
        "title": "Oyun ruhu ve kurallar",
        "goal": "Sayılı 10 saniye ve gol bölgesi mantığını kavra",
        "duration_minutes": 15,
        "activity": "Kısa esneme sonrası 'Spirit of the Game' (Oyun Ruhu) ilkelerini ve temel saha kurallarını gözden geçir."
      },
      {
        "day": 6,
        "title": "Açık pick-up maç",
        "goal": "İlk 5'e 5 veya 7'ye 7 maçını oyna",
        "duration_minutes": 55,
        "activity": "Yerel bir topluluğun açık buluşmasına gidip kısa paslarla gol bölgesine ulaşmaya çalış."
      },
      {
        "day": 7,
        "title": "Rahat paslaşma ve esneme",
        "goal": "Haftayı keyifli kapat",
        "duration_minutes": 20,
        "activity": "Parkta sohbet eşliğinde rahat tempoda atışlar yapıp bacaklarını esnet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ultimate frizbi nasıl oynanır atış teknikleri",
        "url": "https://www.youtube.com/results?search_query=ultimate+frizbi+nas%C4%B1l+oynan%C4%B1r+at%C4%B1%C5%9F+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ultimate frisbee beginner throws backhand forehand",
        "url": "https://www.youtube.com/results?search_query=ultimate+frisbee+beginner+throws+backhand+forehand",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Diski havada düz tutmak yerine burnunu yukarı kaldırıp geri dönmesine sebep olmak",
      "Atış sırasında bileği kullanmayıp sadece kolu hızlı savurmak",
      "Diski yakaladıktan sonra top gibi koşmaya devam etmek (ultimate'de durman gerekir)"
    ],
    "quit_reasons": [
      {
        "reason": "Forehand atışlarım sürekli yana yatıp yere çakılıyor.",
        "solution": "Avuç içinin gökyüzüne baktığından emin ol ve atıştan önce sadece 2 metreden bilek dönüşü çalış."
      },
      {
        "reason": "Koşarken nefesim kesiliyor.",
        "solution": "Oyunda her sayıda değişim yapabilirsin; saha kenarına çıkıp dinlenerek kısa periyotlarla oyna."
      },
      {
        "reason": "Çevremde bilen kimse yok.",
        "solution": "Tek bir arkadaşını alıp parkta paslaşmayla başla; zamanla kalabalıklaşan çok sosyal bir oyundur."
      }
    ]
  },
  "dokunmali-ragbi": {
    "shortDescription": "Sert düşüşler ve çarpışmalar olmadan ragbinin geriye pas taktiğini, boşluk koşularını ve hızını tam anlamıyla yaşarsın. İki elle hafif bir dokunuş savunmayı durdurduğu için her yaştan kişiyle güvenle oynanır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.5,
      "physical_movement": 0.95,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "5 numara kavrama pütürlü kauçuk ragbi topu",
          "is_mandatory": true,
          "approx_cost": 700,
          "note": "Oval topun elden kaymaması için yüzeyi pütürlü kauçuk eğitim topu seç."
        },
        {
          "item": "Çim saha veya halı saha dişli ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 1400,
          "note": "Ani yan kaçışlarda çimde kaymamak için tutuşu iyi bir taban gerekir."
        },
        {
          "item": "4'lü esnek antrenman konisi",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Parkta saha çizgisi ve gol hattı belirlemek için pratiktir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Koşarken iki elle geriye spiral olmayan düz yan pas çalış",
      "duration_minutes": 15,
      "materials_needed": "Ragbi topu, spor ayakkabı ve bir antrenman partneri.",
      "home_alternative": "Evde oval bir yastık veya küçük bir topla iki elini topun iki yanına yerleştirip bel hizasından yana doğru iterek bilek takibi çalış.",
      "steps": [
        "Ayak bileği, kalça ve omuzlarını 4 dakika dinamik ısınmayla hazırla.",
        "Partnerinle aranda 3 metre boşluk bırakarak yan yana dur; partnerin yarım adım geride kalsın.",
        "Topu iki elinle yanlarından tut, kalça hizandan hedefin göğsüne doğru süpürür gibi pası at ve ellerinle hedefi göster.",
        "Yürüyerek ve sonra hafif koşuyla sahayı boydan boya geçip sağa ve sola toplam 12 geriye pas tamamla.",
        "Her pası yakaladıktan sonra topu iki kolun arasında göğsüne kilitlemeyi unutma."
      ],
      "success_criterion": "Yavaş koşu sırasında topu yere düşürmeden sağa ve sola 12 kez kurallara uygun geriye pas verdin.",
      "expected_outcome": "Ragbinin ileri gidip geriye pas atma paradoksunu bedeninle doğal şekilde kavramış olursun.",
      "safety_note": "Dokunma anında rakibi itme veya formasından çekme; açık avuçla omuz ya da bele hafifçe dokunup sesli 'Touch!' de."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Geriye pas ve top kilitleme",
        "goal": "Oval topu düşürmeden yana aktar",
        "duration_minutes": 25,
        "activity": "Sabit duruşta ve yürüyüşte iki elle yan/geriye pas ve sepet yakalama pratiği yap."
      },
      {
        "day": 2,
        "title": "Dokunma sonrası topu bırakma (Rollball)",
        "goal": "Oyunu hızlı yeniden başlat",
        "duration_minutes": 20,
        "activity": "Dokunulduktan sonra durup topu ayaklarının arasından geriye yuvarlama ve takım arkadaşının topu alması düzenini çalış."
      },
      {
        "day": 3,
        "title": "Yan adım (Sidestep) çevikliği",
        "goal": "Savunmacıdan sıyrılma adımı kur",
        "duration_minutes": 20,
        "activity": "Koniler arasında ani yön değiştirmeler ve kısa hızlanmalar yaparak bacak gücünü artır."
      },
      {
        "day": 4,
        "title": "Üçlü hücum hattı",
        "goal": "Derinlik alarak koşu çizgisi oluştur",
        "duration_minutes": 30,
        "activity": "İki arkadaşınla yan yana dizilip savunma boşluğuna doğru çapraz paslarla koş."
      },
      {
        "day": 5,
        "title": "Savunma hattı uyumu",
        "goal": "Birlikte öne çıkıp 7 metre geri çekil",
        "duration_minutes": 15,
        "activity": "Kısa esnemenin ardından dokunmalı ragbide 6 dokunma hakkı ve ofsayt mesafesi kuralını pekiştir."
      },
      {
        "day": 6,
        "title": "Mini touch ragbi maçı",
        "goal": "Temas korkusu olmadan maç heyecanı yaşa",
        "duration_minutes": 50,
        "activity": "Parkta veya çim sahada 5'e 5 dostluk maçı yapıp sayı (try) çizgisine topu bastırmayı dene."
      },
      {
        "day": 7,
        "title": "Toparlanma ve esneme",
        "goal": "Bacak ve bel kaslarını dinlendir",
        "duration_minutes": 20,
        "activity": "Hafif yürüyüş ve esneme serisiyle haftayı tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: touch rugby kuralları ve temel pas",
        "url": "https://www.youtube.com/results?search_query=touch+rugby+kurallar%C4%B1+ve+temel+pas",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: touch rugby basics rules and passing",
        "url": "https://www.youtube.com/results?search_query=touch+rugby+basics+rules+and+passing",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Koşu heyecanıyla topu önündeki takım arkadaşına ileri doğru atmak",
      "Pas verirken topu tek elle savurup isabeti bozmak",
      "Dokunma olduktan sonra savunmada geri çekilmeden rakibin pasını kesmeye çalışmak"
    ],
    "quit_reasons": [
      {
        "reason": "Kurallar ve ofsayt mesafesi başta karışık geliyor.",
        "solution": "İlk maçta yalnızca iki kuralı hatırla: pası geriye ver ve rakibe dokunduktan sonra 7 adım geri koş."
      },
      {
        "reason": "Ragbi sert bir spor sanıp çekiniyorum.",
        "solution": "Dokunmalı ragbide düşürme (tackle) tamamen yasaktır; teması sıfıra yakın tutan en güvenli takım sporlarından biridir."
      },
      {
        "reason": "Sürekli geri koşmak çok yoruyor.",
        "solution": "Touch ragbi değişimleri hızlıdır; yorulduğun an kenardaki arkadaşınla el sıkışıp nefeslenebilirsin."
      }
    ]
  },
  "cim-hokeyi": {
    "shortDescription": "Eğik sopanın düz yüzüyle topu çim üzerinde kaydırırken hem ince bilek kontrolüne hem de hızlı koşuya ihtiyacın olur. Alçak ağırlık merkeziyle topu rakipten saklamak oyuna ayrı bir akıl ve zarafet katar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.45,
      "physical_movement": 0.9,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.15,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi ahşap veya kompozit çim hokeyi sopası",
          "is_mandatory": true,
          "approx_cost": 1450,
          "note": "Ayaktayken kalça kemiği hizana kadar gelen boyu seç; solak olsan bile standart sağ el kavisli sopa kullanılır."
        },
        {
          "item": "Sert PVC dimple çim hokeyi topu",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Yüzeyi çukurlu toplar sentetik çimde sekmeden daha düz yuvarlanır."
        },
        {
          "item": "Hokey tekmeliği ve ağızlık (diş koruyucu)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Sert top ve sopa temaslarına karşı ayak bileği ve diş güvenliği için temel donanımdır."
        },
        {
          "item": "Sentetik çim (astro-turf) spor ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1600,
          "note": "İlk çalışmalarda normal halı saha veya koşu ayakkabısı kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sol el kontrolüyle topu düz yüzeyde sürme ve itme pası (push pass)",
      "duration_minutes": 15,
      "materials_needed": "Çim hokeyi sopası, hokey topu, tekmelik ve düz suni çim veya beton zemin.",
      "home_alternative": "Evde süpürge sopası veya hokey sopasıyla bir tenis topunu sadece sol elinle bilekten döndürerek halı üzerinde sağa sola yönlendir.",
      "steps": [
        "Tekmeliklerini takıp bel, diz ve el bileklerini 3 dakika ısıt.",
        "Sopayı sol elinle en üstten sıkıca, sağ elinle ortasından gevşekçe tut.",
        "Dizlerini bükerek topu önünde tut ve sopayı kaldırmadan 10 metre boyunca iterek sür.",
        "Bir duvarın veya arkadaşının 5 metre karşısında dur; topu sopanın düz yüzüne yasla, ağırlığını arka ayaktan ön ayağa aktararak sopayı savurmadan itme pası (push pass) at.",
        "Gelen topu sopanı hafifçe öne eğip topu sıkıştırarak yumuşakça durdur."
      ],
      "success_criterion": "Sopayı yere vurup ses çıkarmadan ve arka yüzünü kullanmadan 10 temiz itme pası attın ve karşıladın.",
      "expected_outcome": "Çim hokeyinin vuruştan önce gelen akıcı top sürme ve sessiz itme pası mekaniğini yakalarsın.",
      "safety_note": "Sopa başını asla bel hizasının üzerine savurma; özellikle etrafında başka oyuncular varken tam vuruş (hit) yerine itme pası kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve push dribble",
        "goal": "Sol eli yönlendirici, sağ eli destek olarak kullan",
        "duration_minutes": 30,
        "activity": "Dizler kırık pozisyonda topu sopanın ucuna yapıştırıp düz hatta yürü ve hafif koş."
      },
      {
        "day": 2,
        "title": "İtme pası ve yumuşak durdurma",
        "goal": "Topu sektirmeden kontrol et",
        "duration_minutes": 35,
        "activity": "Duvar veya partnerle 5 metreden itme pasları atıp sopayı öne eğerek topu hapsetmeyi çalış."
      },
      {
        "day": 3,
        "title": "Bel ve bacak güçlendirme",
        "goal": "Alçak duruş dayanıklılığı kazan",
        "duration_minutes": 25,
        "activity": "Squat, lunge ve core hareketleriyle eğik oyun duruşunu taşıyacak kasları destekle."
      },
      {
        "day": 4,
        "title": "V-drag ve yön değiştirme",
        "goal": "Tek elle sopayı çevirip engelden kaç",
        "duration_minutes": 35,
        "activity": "Konilerin arasında topu sağdan sola çekerek (indian dribble başlangıcı) dönüş çalış."
      },
      {
        "day": 5,
        "title": "Saha çizgileri ve kurallar",
        "goal": "Atış dairesi (D) ve ayak ihlalini öğren",
        "duration_minutes": 20,
        "activity": "Hokeyde golün sadece atış dairesi içinden atılabildiğini ve topun ayağa değmemesi gerektiğini maç videolarıyla pekiştir."
      },
      {
        "day": 6,
        "title": "Kulüp veya topluluk çalışması",
        "goal": "Dar alanda pas oyununa katıl",
        "duration_minutes": 60,
        "activity": "Yerel bir hokey kulübünün başlangıç seansında 4'e 4 küçük alan oyunu oyna."
      },
      {
        "day": 7,
        "title": "Esnetme ve toparlanma",
        "goal": "Bel ve arka bacak gerginliğini çöz",
        "duration_minutes": 25,
        "activity": "Yürüyüş ardından alt sırt, kalça ve ön kol kaslarını yavaşça esnet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: çim hokeyi temel teknikler ve kurallar",
        "url": "https://www.youtube.com/results?search_query=%C3%A7im+hokeyi+temel+teknikler+ve+kurallar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: field hockey beginner push pass and dribble",
        "url": "https://www.youtube.com/results?search_query=field+hockey+beginner+push+pass+and+dribble",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sopayı sağ elle sıkı tutup sol elin çevirme hareketini kilitlemek",
      "Dizleri kırmak yerine belden öne eğilip sırt ağrısı yaşamak",
      "Topu karşılayacakken sopayı dik tutup topun altından geçmesine izin vermek"
    ],
    "quit_reasons": [
      {
        "reason": "Belim çok çabuk ağrıyor.",
        "solution": "Sopanın boyunun kısa kalmadığından emin ol ve öne eğilmek yerine kalçanı geriye oturarak dizlerinden alçal."
      },
      {
        "reason": "Solak olduğum için ters geliyor.",
        "solution": "Kurallar gereği herkes aynı kavisli sopayı kullanır; ilk haftalarda sol elin yukarıda olmasının sağladığı manivela avantajını kısa sürede seveceksin."
      },
      {
        "reason": "Özel hokey sahası bulamıyorum.",
        "solution": "Top sürme ve pas temelini halı saha veya düz basketbol kortunda geliştirip maçlar için kulüp sahasına gidebilirsin."
      }
    ]
  },
  "beyzbol": {
    "shortDescription": "Meşin eldiveninin avucuna hızla gelen topu 'pat' sesiyle yakalamak ve sopa savuruşunda topu tam orta noktadan vurmak eşsiz bir tatmin verir. Sabır, keskin dikkat ve patlayıcı anların birleştiği ritmik bir oyundur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.35,
      "physical_movement": 0.8,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.35,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi sentetik deri beyzbol eldiveni",
          "is_mandatory": true,
          "approx_cost": 1250,
          "note": "Sağ elle fırlatıyorsan eldiveni sol eline göre (LHT değil RHT) seçmeyi unutma."
        },
        {
          "item": "Yumuşak çekirdekli antrenman beyzbol topu",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Yeni başlarken yumuşatılmış eğitim topu eldiven alışma sürecini ağrısız geçirmeni sağlar."
        },
        {
          "item": "Alüminyum veya ahşap beyzbol sopası",
          "is_mandatory": false,
          "approx_cost": 1100,
          "note": "İlk aşamada kulüplerin veya oyun arkadaşlarının sopasını paylaşarak başlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dört dikiş atışı ve eldiven cebinde (pocket) temiz yakalama",
      "duration_minutes": 15,
      "materials_needed": "Beyzbol eldiveni, antrenman topu ve bir arkadaş (veya file/duvar).",
      "home_alternative": "Evde yumuşak bir tenis topunu eldivenin ağız kısmına değil, başparmak ile işaret parmağı arasındaki derin cebe (web) düşürecek şekilde yukarı atıp yakala.",
      "steps": [
        "Omuz, dirsek ve kalçanı 4 dakika dairesel hareketlerle ısıt.",
        "Atış yapacak elinin işaret ve orta parmağını topun geniş C dikişine enlemesine yerleştir.",
        "Eldivenli omzunu hedefe çevir, ön ayağınla hedefe küçük bir adım at ve elini omuz hizasından öne kırbaçlayarak at.",
        "Sana gelen topları avuç ortasıyla değil, eldivenin başparmakla işaret parmağı arasındaki derin file cebiyle karşıla.",
        "Mesafeyi 6 metreden başlayıp 12 metreye çıkararak 15 kesintisiz karşılıklı yakalama yap."
      ],
      "success_criterion": "Partnerinin göğüs hizasına 10 isabetli atış yaptın ve gelen 10 topu eldiven cebinden sektirmeden yakaladın.",
      "expected_outcome": "Hem isabetli fırlatmanın vücut mekaniğini hem de eli acıtmayan doğru yakalama noktasını öğrenirsin.",
      "safety_note": "Sert beyzbol topunu eldivensiz çıplak elle yakalamaya çalışma; başkası atış yaparken sahada arkana dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört dikiş atışı ve eldiven cebi",
        "goal": "Temel fırlatma ve yakalama alışkanlığı kur",
        "duration_minutes": 25,
        "activity": "Yakın mesafeden omuz ısıtarak karşılıklı paslaşma (catch) ve eldiven kapatma pratiği yap."
      },
      {
        "day": 2,
        "title": "Yerden gelen topu toplama (Grounders)",
        "goal": "Topu eldivenle alçaktan süpür",
        "duration_minutes": 25,
        "activity": "Dizlerini kırıp eldiven ucunu yere değdirerek yuvarlanarak gelen topları iki elle kontrol et."
      },
      {
        "day": 3,
        "title": "Vuruş duruşu ve kalça dönüşü",
        "goal": "Sopasız veya sopayla salınım dengesi kur",
        "duration_minutes": 20,
        "activity": "Ayakların omuz genişliğinde açıkken arka kalçayı döndürüp gözlerini hayali vuruş bölgesinde tut."
      },
      {
        "day": 4,
        "title": "Yüksek top (Fly ball) takibi",
        "goal": "Havadan düşen topun altına gir",
        "duration_minutes": 25,
        "activity": "Yukarı atılan topları baş üstünde iki elle kapatarak yakalama ve tek adımda geri fırlatma çalış."
      },
      {
        "day": 5,
        "title": "Oyun kurallarını çözme",
        "goal": "Strike, ball ve 3 out mantığını anla",
        "duration_minutes": 15,
        "activity": "Hafif esneme sonrasında kaleler arası koşu ve 'inning' yapısını kısa bir maç özetinde incele."
      },
      {
        "day": 6,
        "title": "Topluluk antrenmanı veya tee vuruşu",
        "goal": "İlk canlı vuruş veya grup çalışmasını yap",
        "duration_minutes": 50,
        "activity": "Bir beyzbol kulübünün deneme antrenmanına katıl ya da sabit bir stant/yumuşak atışla sopayla topa vur."
      },
      {
        "day": 7,
        "title": "Omuz bakımı ve hafif pas",
        "goal": "Atış kolunu dinlendir",
        "duration_minutes": 20,
        "activity": "Kısa ve yumuşak pasların ardından omuz ile ön kol kaslarını esnet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beyzbol nasıl oynanır temel kurallar",
        "url": "https://www.youtube.com/results?search_query=beyzbol+nas%C4%B1l+oynan%C4%B1r+temel+kurallar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: baseball beginner throwing catching and hitting basics",
        "url": "https://www.youtube.com/results?search_query=baseball+beginner+throwing+catching+and+hitting+basics",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu eldivenin parmak ucu cebi yerine tam avuç içine alıp eli acıtmak",
      "Atış yaparken gövdeyi çevirmeden sadece kolla zorlayıp omuzu yormak",
      "Sopayı sallarken topa bakmak yerine başı erkenden yana çevirmek"
    ],
    "quit_reasons": [
      {
        "reason": "Kuralları çok karmaşık görünüyor.",
        "solution": "İlk gün sadece vur, 1. kaleye koş ve 3 dışarıda (out) değişilir kuralını bil; diğer detaylar oynadıkça kendiliğinden oturur."
      },
      {
        "reason": "Atışlarım hiç hedefe gitmiyor.",
        "solution": "Mesafeyi 5 metreye çek ve eldivenli elinle hedefi işaret edip sonra atışı bırak."
      },
      {
        "reason": "Sopa ve tam ekipman pahalı geliyor.",
        "solution": "Başlamak için sadece bir eldiven ve top yeterli; sopayı grup içinde ortak kullanabilirsin."
      }
    ]
  },
  "kriket": {
    "shortDescription": "Düzgün bir sopa savuruşuyla topu sahanın boşluğuna gönderip kaleler arasında mekik dokumak stratejiyle refleksi birleştirir. Yumuşak topla bir parkta bile kolayca kurulup saatlerce keyifle oynanır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.4,
      "physical_movement": 0.75,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Kaşmir söğüdü başlangıç kriket sopası",
          "is_mandatory": true,
          "approx_cost": 1350,
          "note": "Yumuşak veya tenis topuyla oynanan hafif başlangıç sopaları bileği yormaz."
        },
        {
          "item": "Antrenman kriket topu veya basınçlı tenis topu",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Başlangıçta deri top yerine tenis topu veya yumuşak plastik top hem güvenli hem de çok pratiktir."
        },
        {
          "item": "Taşınabilir plastik wicket (kale direği) seti",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Parkta bir sırt çantası ya da üç koni de kale direği yerine geçer."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ön ayak adımıyla düz vuruş (Straight Drive) ve düz kol bowlingi",
      "duration_minutes": 15,
      "materials_needed": "Kriket sopası, tenis topu, bir kale işareti (çanta/koni) ve bir arkadaş.",
      "home_alternative": "Evde ayna karşısında dirseği bükmeden omuzdan tam daire atış hareketini ve sopanın yüzünü dik tutarak öne adım vuruşunu prova et.",
      "steps": [
        "Omuz, bilek ve bacaklarını 3 dakika ısıt; kale direği olarak bir koni veya sırt çantası koy.",
        "Vuruş için kalenin yanında yana dönük dur, sol elin sopanın üstünde, sağ elin altta olsun.",
        "Arkadaşın 10 metreden topu bir kez yere sektirerek atsın; ön ayağını topun yönüne uzatıp sopanın düz yüzüyle topu yere doğru ileri it.",
        "Ardından rolleri değişin: dirseğini kilitleyip kolunu omzundan tam bir yel değirmeni gibi çevirerek hedefe 10 sektirmeli atış yap.",
        "Her iki rolde de topu yere yakın ve kontrollü tutmayı hedefle."
      ],
      "success_criterion": "Sektirilerek gelen 8 topu sopanın düz yüzüyle ileri gönderdin ve dirseğini bükmeden 8 temiz hedef atışı yaptın.",
      "expected_outcome": "Kriketin hem vuruş dengesini hem de beyzboldan tamamen farklı olan düz kollu atış tekniğini deneyimlersin.",
      "safety_note": "Açık parkta oynarken sert vuruş yapma ve mutlaka yumuşak/tenis topu kullan; sert deri topta kask ve ped şarttır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve düz ileri vuruş",
        "goal": "Kalenin önünü koruyarak topu ileri it",
        "duration_minutes": 25,
        "activity": "Yandan duruş, göz hizası ve ön ayak adımıyla düz savunma vuruşu çalış."
      },
      {
        "day": 2,
        "title": "Düz kollu bowling temeli",
        "goal": "Dirsek kırmadan isabetli sektirme yap",
        "duration_minutes": 25,
        "activity": "Yürüyüş temposunda yan duruşla topu kalenin 1.5 metre önüne sektirmeyi dene."
      },
      {
        "day": 3,
        "title": "Saha savunması ve çıplak el yakalama",
        "goal": "Topu parmak uçlarıyla yumuşak karşıla",
        "duration_minutes": 20,
        "activity": "Tenis topunu yüksekten ve yerden yakalarken elleri geriye çekerek darbe emmeyi çalış."
      },
      {
        "day": 4,
        "title": "Koşulu atış ve yan vuruşlar",
        "goal": "Sahanın iki yanına açı ver",
        "duration_minutes": 30,
        "activity": "Kısa koşu sonrası atış yapmayı ve kalça hizasına gelen topları yana süpürmeyi dene."
      },
      {
        "day": 5,
        "title": "Kriket puanlama ve terimler",
        "goal": "Run, over ve wicket kavramlarını oturt",
        "duration_minutes": 15,
        "activity": "Kısa bir esneme sonrası 'T20' kısa format maç kurallarını ve sayı koşusunu gözden geçir."
      },
      {
        "day": 6,
        "title": "Parkta mini T10 maçı",
        "goal": "İlk kısa maç heyecanını yaşa",
        "duration_minutes": 50,
        "activity": "Arkadaşlarınla ya da yerel bir kriket topluluğuyla yumuşak toplu kısa bir park maçı oyna."
      },
      {
        "day": 7,
        "title": "Omuz esnetme ve tekrar",
        "goal": "Vuruş ve atış kolunu dinlendir",
        "duration_minutes": 15,
        "activity": "Hafif yürüyüş ardından omuz ve alt sırt kaslarını esneterek haftayı kapat."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kriket nasıl oynanır kuralları",
        "url": "https://www.youtube.com/results?search_query=kriket+nas%C4%B1l+oynan%C4%B1r+kurallar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cricket basics batting and bowling for beginners",
        "url": "https://www.youtube.com/results?search_query=cricket+basics+batting+and+bowling+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kriket atışında dirseği büküp beyzbol gibi fırlatmak (kural dışı atış sayılır)",
      "Sopayı golf sopası gibi yukarı savurup topun altından kaçırmak",
      "Topa vurduktan sonra sopayı elinden bırakıp koşmaya başlamak (sayı almak için sopayı taşımalısın)"
    ],
    "quit_reasons": [
      {
        "reason": "Kurallar ve skor tablosu başta kafa karıştırıyor.",
        "solution": "İlk oyunlarında sadece şuna odaklan: kaleye çarptırmadan topa vur ve iki çizgi arasında koşarak puan topla."
      },
      {
        "reason": "Kriket oynayan çevre bulamıyorum.",
        "solution": "Üniversite uluslararası öğrenci toplulukları ve şehir parklarındaki amatör kriket grupları yeni oyuncuları memnuniyetle kabul eder."
      },
      {
        "reason": "Top çok hızlı gelince korkuyorum.",
        "solution": "Tenis topuyla ve daha kısa koşu mesafesinden yavaş atışlarla başlayıp gözünü alıştır."
      }
    ]
  },
  "su-topu": {
    "shortDescription": "Ayağın havuz tabanına değmeden su üzerinde kalıp tek elle pas vermek tüm vücudunu aynı anda çalıştıran muazzam bir direnç oluşturur. Suyun serinliği içinde hem güçlü yüzme kondisyonu hem de dinamik bir takım oyunu yakalarsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.35,
      "physical_movement": 1,
      "discovery_curation": 0.1,
      "digital_making": 0,
      "relaxation": 0.2,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 900,
      "starter_kit": [
        {
          "item": "Yüzme havuzu günlük girişi veya deneme seansı",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Belediye ve üniversite havuzları özel tesislere göre çok daha ekonomik saatlik girişler sunar."
        },
        {
          "item": "Klora dayanıklı yüzücü mayosu ve kulak korumalı bone",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Dar kesim slip veya diz üstü mayo su içinde çekilmeyi ve sürtünmeyi önler; başlangıçta standart silikon bone de yeterli olur."
        },
        {
          "item": "Buğulanmaz yüzücü gözlüğü",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Maçlarda gözlüksüz oynansa da ısınma yüzüşleri için büyük rahatlık sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yumurta çırpma (Eggbeater) ayak vuruşuyla su üstünde dik dur",
      "duration_minutes": 15,
      "materials_needed": "Mayo, bone, havlu ve derinliği göğsünü geçen bir yüzme havuzu.",
      "home_alternative": "Evde bir sandalyenin ucuna otur, dizlerini iki yana açıp bir ayağınla saat yönünde, diğer ayağınla ters yönde sırayla daireler çizerek eggbeater koordinasyonunu beynine öğret.",
      "steps": [
        "Havuz kenarında omuz, kalça ve dizlerini 3 dakika ısıt; 100 metre rahat serbest yüzmeyle suya alış.",
        "Ayaklarının tabana değmediği (veya dizlerini bükebileceğin) bölümde dik pozisyona geç.",
        "Sağ bacağınla içe doğru bir daire çizerken sol bacağını yukarı çekip sırayla değiştir (bisiklet gibi değil, dairesel kurbağalama gibi).",
        "Ellerini su yüzeyinin hemen altında hafifçe yana süpürerek dengeni koru ve 20 saniye sabit dur.",
        "20 saniye dinlenip hareketi 5 set tekrarla; son sette tek elini havaya kaldırıp su üstünde kalmayı dene."
      ],
      "success_criterion": "Ellerini su üstünde tutarak eggbeater ayak vuruşuyla en az 20 saniye batmadan ve sallanmadan dik durabildin.",
      "expected_outcome": "Su topunun bütün pas ve şutlarının üzerinde durduğu temel su üstü denge motorunu çalıştırmış olursun.",
      "safety_note": "Derin suya geçmeden önce rahatça serbest yüzebildiğinden emin ol ve daima cankurtaran bulunan gözetimli havuzda çalış."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Eggbeater ve dik duruş",
        "goal": "Su üzerinde zahmetsiz kalmayı öğren",
        "duration_minutes": 35,
        "activity": "Isınma yüzüşü sonrası sığdan derine geçip aralıklı 20-30 saniyelik eggbeater setleri yap."
      },
      {
        "day": 2,
        "title": "Kafa dışarıda yüzme (Tarzan)",
        "goal": "Topu ve sahayı görerek yüz",
        "duration_minutes": 35,
        "activity": "Serbest stil yüzerken başını suyun üstünde tutup ileri bakarak 4 kez 25 metre sprint dene."
      },
      {
        "day": 3,
        "title": "Kalça ve core güçlendirme",
        "goal": "Eggbeater vuruşunu kolaylaştır",
        "duration_minutes": 25,
        "activity": "Evde kurbağalama hareket açıklığı esnemeleri, plank ve sandalye üstü bacak dairesi çalış."
      },
      {
        "day": 4,
        "title": "Tek elle top taşıma ve pas",
        "goal": "Topu sudan kaldırıp dengeni koru",
        "duration_minutes": 40,
        "activity": "Havuzda su topu veya benzeri kavranabilir topla tek elle sürme ve duvara/arkadaşına pas atma çalış."
      },
      {
        "day": 5,
        "title": "Kurallar ve pozisyonlar",
        "goal": "2 metre, 5 metre ve faul mantığını çöz",
        "duration_minutes": 20,
        "activity": "Dinlenme gününde su topunda serbest atış ve kale alanı çizgilerinin nasıl işlediğini incele."
      },
      {
        "day": 6,
        "title": "Amatör/master su topu seansı",
        "goal": "Grup içinde pas ve kısa kale maçı oyna",
        "duration_minutes": 60,
        "activity": "Yerel bir master yüzme/su topu grubunun deneme saatine katılıp suya alış."
      },
      {
        "day": 7,
        "title": "Rahat yüzme ve esneme",
        "goal": "Omuz ve bacak yorgunluğunu at",
        "duration_minutes": 25,
        "activity": "Yavaş tempoda sırtüstü ve serbest yüzüp ardından omuz esnetmesi yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: su topu nasıl oynanır eggbeater tekniği",
        "url": "https://www.youtube.com/results?search_query=su+topu+nas%C4%B1l+oynan%C4%B1r+eggbeater+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: water polo beginner eggbeater kick and passing",
        "url": "https://www.youtube.com/results?search_query=water+polo+beginner+eggbeater+kick+and+passing",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Su üstünde kalmak için iki ayağı aynı anda çırpıp her vuruşta aşağı yukarı zıplamak",
      "Topu saha oyuncusu olmasına rağmen iki elle tutup hakem düdüğü yemek",
      "Yüzerken başı suya sokup takım arkadaşlarının ve topun yerini kaybetmek"
    ],
    "quit_reasons": [
      {
        "reason": "10 dakikada bacaklarım kilitleniyor.",
        "solution": "Eggbeater başlangıçta alışılmadık kasları çalıştırır; ilk 2 hafta aralıklı kısa setlerle çalışıp dinlen."
      },
      {
        "reason": "Yeterince hızlı yüzemediğimi düşünüyorum.",
        "solution": "Amatör ve master su topu gruplarında farklı yüzme seviyeleri vardır; oyun zekası ve iyi pas hız açığını kapatır."
      },
      {
        "reason": "Havuz üyeliği pahalı geliyor.",
        "solution": "Belediyelerin yarı olimpik havuzlarındaki halk/kulüp saatlerini araştır; özel spor salonlarına göre çok daha uygundur."
      }
    ]
  },
  "korfbol": {
    "shortDescription": "Kadın ve erkeklerin aynı takımda eşit rollerle oynadığı, fiziksel temas yerine pas zekasını öne çıkaran benzersiz bir pota oyunudur. Top sürmenin yasak olması seni sürekli takım arkadaşlarınla hareketli bir pas dansının içine çeker.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.55,
      "physical_movement": 0.85,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "5 numara korfbol veya hafif antrenman topu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Korfbol topu futbol topu boyutundadır ve daha yumuşak kavranır."
        },
        {
          "item": "İz bırakmayan salon veya düz zemin spor ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 1300,
          "note": "Hızlı duruş ve pivot dönüşlerinde zemini iyi tutan taban önemlidir."
        },
        {
          "item": "Kulüp veya üniversite topluluğu deneme salon payı",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Birçok üniversite ve şehir takımı ilk deneme antrenmanlarını ücretsiz açar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Top sürmeden paslaşma ve iki elle yüksek parabol şutu",
      "duration_minutes": 15,
      "materials_needed": "Korfbol veya 5 numara futbol topu, basketbol potası (panyasız veya çembere doğrudan nişan) ve bir arkadaş.",
      "home_alternative": "Evde yumuşak bir topla topu yere sektirmeden 3 adım içinde durma, pivot ayağıyla dönme ve yukarı yüksek hedefe iki elle bırakış hareketini çalış.",
      "steps": [
        "Omuz, bilek ve dizlerini 3 dakika hafif koşu ve esnemeyle ısıt.",
        "Basketbol potasının 4 metre önünde dur, panyayı hiç kullanmadan doğrudan çemberin ortasına iki elle aşağıdan yukarı doğru yüksek bir kavisle şut at.",
        "Ardından arkadaşın çemberin altında 'besleyici' (feed) dursun; sen 5 metre açıktan pası verip çembere doğru koşarak pası geri al ve tek adımda yakın şut çıkar.",
        "Bu 'pas ver ve koş' (give-and-go) kombinasyonunu her iki taraftan 8'er kez tekrar et.",
        "Topu aldığın an kesinlikle yere sektirmediğinden emin ol."
      ],
      "success_criterion": "Topu hiç sektirmeden 'pas ver ve koş' hareketiyle çembere doğrudan (panyasız) 6 isabetli şut gönderdin.",
      "expected_outcome": "Korfbolun tek başına top sürmeyi yasaklayıp takım paslaşmasını nasıl zorunlu ve akıcı kıldığını hemen hissedersin.",
      "safety_note": "Rakibin elindeki topa vurma veya önünü vücudunla iterek kapatma; korfbolda temiz blok yalnızca dikey kol uzatarak yapılır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Pas ve pivot temeli",
        "goal": "Top sürme refleksini kırıp pas alışkanlığı kur",
        "duration_minutes": 25,
        "activity": "Arkadaşınla veya duvara karşı topu sektirmeden yakala-dön-pas ver döngüsü çalış."
      },
      {
        "day": 2,
        "title": "İki elle yüksek yaylı şut",
        "goal": "Panyasız potaya doğrudan kavis ver",
        "duration_minutes": 25,
        "activity": "Açık bir basketbol potasında panyaya değdirmeden çember içine düşen yüksek kavisli atışlar dene."
      },
      {
        "day": 3,
        "title": "Boşa çıkma (Cut) ve savunma adımı",
        "goal": "Topsuz alanda rakibinden sıyrıl",
        "duration_minutes": 20,
        "activity": "Ani hızlanma, yön değiştirme ve durduğunda iki ayağı aynı anda kilitleme (jump stop) alıştırmaları yap."
      },
      {
        "day": 4,
        "title": "Koşarak yakın atış (Running-in shot)",
        "goal": "Hareket halinde temiz şut çıkar",
        "duration_minutes": 30,
        "activity": "Pota altına doğru koşarken pası havada yakalayıp tek hamlede potaya bırakmayı çalış."
      },
      {
        "day": 5,
        "title": "Bölge değişimi ve kurallar",
        "goal": "Hücum-savunma takaslarını öğren",
        "duration_minutes": 15,
        "activity": "Her iki sayıda bir hücum ve savunma bölgelerinin yer değiştirdiği kural yapısını maç videolarından incele."
      },
      {
        "day": 6,
        "title": "Karma korfbol antrenmanı",
        "goal": "Gerçek korfbol direği ve grupla oyna",
        "duration_minutes": 50,
        "activity": "Şehrindeki bir korfbol kulübünün veya üniversite topluluğunun antrenmanına katılıp karma 4'e 4 bölgede oyna."
      },
      {
        "day": 7,
        "title": "Hafif yürüyüş ve soğuma",
        "goal": "Eklem ve kasları rahatlat",
        "duration_minutes": 15,
        "activity": "Kısa yürüyüş ve baldır-omuz esnemesiyle haftayı bitir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: korfbol nasıl oynanır kuralları",
        "url": "https://www.youtube.com/results?search_query=korfbol+nas%C4%B1l+oynan%C4%B1r+kurallar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: korfball rules and shooting technique",
        "url": "https://www.youtube.com/results?search_query=korfball+rules+and+shooting+technique",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Basketbol alışkanlığıyla topu yakaladığı an yere vurup top sürmeye başlamak",
      "Savunmacı önünde elini kaldırmışken korumasız (defended) şut atıp faul yemek",
      "Tek yönlü durup pas attıktan sonra yerinde beklemek (atıp koşmak gerekir)"
    ],
    "quit_reasons": [
      {
        "reason": "Panyasız potaya şutlarım kısa düşüyor.",
        "solution": "Sadece kollarınla itmek yerine dizlerini büküp bacaklarından gelen gücü yukarı doğru kavisle aktar."
      },
      {
        "reason": "Çevremde korfbol direği yok.",
        "solution": "Başlangıç çalışmalarını parktaki herhangi bir basketbol potasında panyasız oynayarak rahatça yapabilirsin."
      },
      {
        "reason": "Topsuz koşu yapmak yorucu geliyor.",
        "solution": "Tüm sahayı değil yalnızca kendi yarı alanını (4'e 4 bölgeyi) kullandığın için ritmi kendi kondisyonuna göre kolayca ayarlarsın."
      }
    ]
  },
  "goalball": {
    "shortDescription": "Göz bandı takılıyken tüm dikkatin kulaklarına geçer; içindeki zillerin tınısından topun hızını ve yönünü okuyup vücudunla kaleni savunursun. Hem görme engelli bireylerle bir arada oynayabileceğin kapsayıcı bir paralimpik spordur hem de ses odağını inanılmaz keskinleştirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.95,
      "creativity": 0.3,
      "physical_movement": 0.8,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Işık geçirmez goalball göz bandı (eyeshade)",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Herkesin eşit koşullarda yarışması için hiç ışık sızdırmayan yastıklı model seç."
        },
        {
          "item": "Kalın yastıklı dizlik ve dirseklik seti",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "Parke zemine yanlamasına uzanarak savunma yaparken eklemlerini darbelerden korur."
        },
        {
          "item": "İçi zilli 1.25 kg resmi goalball topu",
          "is_mandatory": false,
          "approx_cost": 1800,
          "note": "Ağır ve özel bir top olduğu için kulüp veya belediye spor merkezlerinde ortak kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ses takibiyle yere uzanarak güvenli savunma bloklaması",
      "duration_minutes": 15,
      "materials_needed": "Göz bandı, dizlik, yumuşak mat/salon zemini ve bir arkadaş (zilli top yoksa içi poşetli veya hafif ses çıkaran bir basketbol topuyla deneme yapabilirsin).",
      "home_alternative": "Evde halı üzerinde gözlerini kapatıp bir yakınından sesli bir topu veya şişeyi yavaşça sana doğru yuvarlamasını iste ve sesin geldiği tarafa yan yatıp elinle durdur.",
      "steps": [
        "Omuz, kalça ve belini 3 dakika ısıt; dizliklerini takıp yumuşak bir mat veya temiz salon zeminine geç.",
        "Göz bandını takıp topukların hafifçe kalkık, dizlerin bükülü hazır bekleme duruşuna otur.",
        "Arkadaşın 5-6 metre karşıdan sessizce sesli topu sana doğru yavaşça yuvarlasın.",
        "Kulaklarınla topun soluna mı sağına mı geldiğini dinle, ön kolunla yüzünü koruyarak bacakların ve gövdenle topun önüne yanlamasına uzan.",
        "Her kurtarıştan sonra ellerinle yerdeki referans çizgisini yoklayarak merkez pozisyonuna geri dönmeyi 8 kez tekrar et."
      ],
      "success_criterion": "Gözün tamamen kapalıyken yalnızca ses takibiyle 8 yavaş yuvarlanan toptan en az 6'sını güvenli yan yatışla durdurdun.",
      "expected_outcome": "Görsel ipuçları kapandığında işitsel dikkatinin ne kadar hızlı keskinleştiğini ilk seansta fark edersin.",
      "safety_note": "Topu karşılamak için başını ve yüzünü asla savunmasız bırakma; üstteki kolunla yüzünü her zaman siper et ve koruyucu ekipmansız sert parkeye atlama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Karanlıkta oryantasyon ve güvenli yatış",
        "goal": "Zemini dokunarak tanı ve korkusuzca yan yat",
        "duration_minutes": 25,
        "activity": "Göz bandıyla mat üzerinde doğru yan savunma duruşunu ve yüz koruma pozisyonunu çalış."
      },
      {
        "day": 2,
        "title": "İşitsel yön tayini",
        "goal": "Topun açısını sadece sesten oku",
        "duration_minutes": 25,
        "activity": "Sol, orta ve sağ hatlardan yuvarlanan sesli topu dinleyip doğru tarafa hareket etme pratiği yap."
      },
      {
        "day": 3,
        "title": "Core ve omuz dayanıklılığı",
        "goal": "Yatıp kalkma hızını artır",
        "duration_minutes": 20,
        "activity": "Yan plank, şınav ve kalça mobilitesi çalışarak yerden kalkışı kolaylaştır."
      },
      {
        "day": 4,
        "title": "Bowling benzeri yuvarlama atışı",
        "goal": "Topu zıplatmadan alçaktan hızlandır",
        "duration_minutes": 25,
        "activity": "Göz bandı takılıyken dokunsal çizgiden yönünü bulup topu yere yakın ve düz bir hatla ileri yuvarla."
      },
      {
        "day": 5,
        "title": "Sessiz iletişim ve kurallar",
        "goal": "Takım arkadaşlarınla çarpışmadan alan paylaş",
        "duration_minutes": 15,
        "activity": "3 kişilik savunma düzenini (merkez ve iki kanat) ve '10 saniye atış' kuralını gözden geçir."
      },
      {
        "day": 6,
        "title": "Görme engelliler kulübüyle deneme",
        "goal": "Gerçek goalball topuyla oyuna katıl",
        "duration_minutes": 50,
        "activity": "Yerel bir görme engelliler spor kulübünün goalball antrenmanına gönüllü/yeni oyuncu olarak katılıp 3'e 3 oyna."
      },
      {
        "day": 7,
        "title": "Esnetme ve gevşeme",
        "goal": "Yan gövde ve kalça kaslarını rahatlat",
        "duration_minutes": 20,
        "activity": "Hafif yürüyüş ve yer esnemeleriyle haftayı tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: goalball kuralları nasıl oynanır",
        "url": "https://www.youtube.com/results?search_query=goalball+kurallar%C4%B1+nas%C4%B1l+oynan%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: goalball rules defense and throwing technique",
        "url": "https://www.youtube.com/results?search_query=goalball+rules+defense+and+throwing+technique",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu durdurmak için yüzünü siper etmeden dik oturup beklemek",
      "Atış yaparken topu havadan fırlatıp yüksek top (high ball) cezası almak",
      "Savunma yatışı sonrası merkez çizgisini kaybetmişken doğrulmaya çalışıp takım arkadaşıyla çarpışmak"
    ],
    "quit_reasons": [
      {
        "reason": "Gözlerim kapalıyken yönümü tamamen kaybediyorum.",
        "solution": "İlk günlerde göz bandını sadece 5 dakikalık bloklar halinde tak ve ayağının altındaki dokunsal çizgiyi referans al."
      },
      {
        "reason": "Zilli topu dışarıda bulamıyorum.",
        "solution": "Goalball yalnızca özel top gerektirir; en yakın Görme Engelliler Spor Kulübü ile iletişime geçersen kulüp toplarıyla antrenmana kabul edilirsin."
      },
      {
        "reason": "Sert düşmekten çekiniyorum.",
        "solution": "Atlamak yerine alçak çömelme pozisyonundan bacağını yana uzatarak kaymayı öğren; doğru teknikte hiç darbe almazsın."
      }
    ]
  },
  "tekerlekli-sandalye-basketbolu": {
    "shortDescription": "Standart pota yüksekliğinde oynanan bu hızlı ve temaslı oyunda tekerlekli sandalyeyi vücudunun bir uzantısı gibi yönlendirirsin. Üst gövde gücün, dönüş çevikliğin ve takım içi perdeleme zekan her maçta sınanır; hem engelli hem de engelsiz sporcuların yerel liglerde ve kulüplerde deneyimleyebileceği dinamik bir spordur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.5,
      "physical_movement": 0.95,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.15,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "7 numara basketbol topu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Salon içinde iyi tutuş sağlayan kompozit deri top sandalye kontrolünde avantaj sağlar."
        },
        {
          "item": "Kulüp spor sandalyesi deneme ve salon katılım payı",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "İlk aylarda tekerlekli sandalye basketbol kulüplerinin yedek spor sandalyelerini kullanabilirsin."
        },
        {
          "item": "Avuç korumalı parmaksız tekerlek eldiveni",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Hızlı itiş ve ani frenlerde avuç içini sürtünme yanıklarından korur."
        },
        {
          "item": "Kişiye özel açılı spor tekerlekli sandalyesi",
          "is_mandatory": false,
          "approx_cost": 25000,
          "note": "Spora düzenli devam etmeye karar verdiğinde kulüp veya sponsorluk desteğiyle kendine göre ayarlanmış sandalye edinilir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki itiş bir sektirme kuralıyla saha kontrolü ve ilk şut",
      "duration_minutes": 15,
      "materials_needed": "Kulüpten ödünç spor sandalyesi, tekerlek eldiveni, basketbol topu ve salon potası.",
      "home_alternative": "Evde bir sandalyede oturur pozisyonda kalarak bacaklarından güç almadan topu yana tek elle sektirip karşı eline alarak göğüs pası ve şut formu çalış.",
      "steps": [
        "Kulüp antrenörünün yönlendirmesiyle spor sandalyesinin bel/bacak kemerini bağla; omuz ve bileklerini 3 dakika ısıt.",
        "Topsuz olarak orta sahaya doğru 4 kez hızlan, tek tekerleği frenleyip keskin dönüş (pivot) yapmayı hisset.",
        "Topu dizlerinin üstüne koy, en fazla iki kez iki tekerleği birden itip üçüncü itişten önce topu yerde bir kez sektir.",
        "Pota altına yaklaşıp sandalyeyi yan açıyla sabitle, üst gövdeni öne vererek panyaya doğru 5 yakın mesafe şutu dene.",
        "Pası daima oturur dengeni bozmadan göğüs hizasından iki elle çıkar."
      ],
      "success_criterion": "Steps (traveling) yapmadan iki itiş-bir sektirme ritmiyle yarı sahayı geçtin ve pota altından en az 3 isabet buldun.",
      "expected_outcome": "Sandalye hareketiyle top kontrolünü aynı anda yönetme koordinasyonunun ilk temelini atarsın.",
      "safety_note": "Sandalyede devrilmeyi önlemek için arkadaki denge tekerleğinin (anti-tip) açık olduğundan emin ol ve parmaklarını asla jant tellerine sokma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sandalye dengesi ve fren dönüşü",
        "goal": "Sandalyeyi bedenin gibi yönlendir",
        "duration_minutes": 40,
        "activity": "Topsuz sürüş, ani duruş ve tek el freniyle 180-360 derece yerinde dönüşler çalış."
      },
      {
        "day": 2,
        "title": "Oturarak top sektirme ve pas",
        "goal": "Üst gövde pas gücünü geliştir",
        "duration_minutes": 30,
        "activity": "Salonda veya evde oturarak iki elle top kontrolü ve duvara göğüs/sektirmeli pas çalış."
      },
      {
        "day": 3,
        "title": "Omuz ve gövde güçlendirme",
        "goal": "İtiş ve şut menzilini artır",
        "duration_minutes": 25,
        "activity": "Lastik bantla omuz çekişleri, arka kol (triceps) ve oturarak core rotasyon hareketleri yap."
      },
      {
        "day": 4,
        "title": "İki itiş bir sektirme slalomu",
        "goal": "Kurala uygun top sürme hızlan",
        "duration_minutes": 35,
        "activity": "Koniler arasında kucağında topla iki itiş yapıp tek sektirmeyle saha geçişi çalış."
      },
      {
        "day": 5,
        "title": "Pota altı ve serbest atış açısı",
        "goal": "Oturur pozisyondan çembere yay kur",
        "duration_minutes": 30,
        "activity": "Pota altında sandalyeyi en iyi atış açısına park edip panyadan isabet bulmayı tekrarla."
      },
      {
        "day": 6,
        "title": "Kulüp antrenmanında perdeleme oyunu",
        "goal": "Takım içi pick-and-roll mantığını gör",
        "duration_minutes": 60,
        "activity": "Yerel kulübün antrenman maçına katılıp takım arkadaşına sandalyeyle perde (screen) yapmayı dene."
      },
      {
        "day": 7,
        "title": "Ön kol ve omuz esnetme",
        "goal": "Sıkılaşan üst kasları gevşet",
        "duration_minutes": 20,
        "activity": "Sıcak duş sonrası el bileği, ön kol, göğüs ve omuz kaslarını nazikçe esnet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tekerlekli sandalye basketbolu kuralları antrenman",
        "url": "https://www.youtube.com/results?search_query=tekerlekli+sandalye+basketbolu+kurallar%C4%B1+antrenman",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: wheelchair basketball beginner skills pushing and dribbling",
        "url": "https://www.youtube.com/results?search_query=wheelchair+basketball+beginner+skills+pushing+and+dribbling",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu kucağına alıp heyecanla üçüncü kez tekerleği iterek kural hatası yapmak",
      "Şut atarken sandalyeyi çembere dönük kilitlemeden hareket halindeyken dengesiz fırlatmak",
      "Dönüş sırasında içteki tekerleği frenlemeden sadece dıştakini itip geniş kavis çizmek"
    ],
    "quit_reasons": [
      {
        "reason": "Oturarak potaya topu yetiştiremiyorum.",
        "solution": "İlk haftalarda üçlük yerine pota altı ve serbest atış içi yakın mesafelere yaklaş; omuz-triceps gücü birkaç haftada hızla artar."
      },
      {
        "reason": "Özel spor sandalyesi almam gerekir diye korkuyorum.",
        "solution": "Türkiye'deki birçok belediye ve engelli spor kulübünün salonlarında başlangıç için ödünç spor sandalyesi bulunur."
      },
      {
        "reason": "İki işi (sürüş ve top) aynı anda yönetmek zor geliyor.",
        "solution": "Her antrenmanın ilk 10 dakikasını topsuz sürüşe ayır; sandalye kontrolü otomatikleştiğinde topa odaklanmak çok kolaylaşır."
      }
    ]
  },
  "bayrak-futbolu-flag-football": {
    "shortDescription": "Amerikan futbolunun kask ve sert çarpışma olmadan, beldeki bayrağı çekme üzerine kurulu hızlı ve taktiksel halidir. Çizdiğin koşu rotasını tamamladığın anda havadan gelen spiral topu yakalayıp gol bölgesine sprint atmanın heyecanı bambaşkadır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.55,
      "physical_movement": 0.9,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Çıkarılabilir çift bayraklı bel kemeri (flag belt)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Kemerinde kalçanın iki yanına yerleşen cırtlı veya soketli bayraklar hızlıca takılıp çıkar."
        },
        {
          "item": "Kompozit deri Amerikan futbolu topu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Kavrama kolaylığı için yüzeyi pütürlü ve dikiş kabartması belirgin resmi/yarı resmi boyut seç."
        },
        {
          "item": "Çim saha veya halı saha spor ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1400,
          "note": "Kısa keskin dönüşler (route running) için tabanı kaymayan bir spor ayakkabı yeterlidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dikişten spiral pas atışı ve koşu rotasında yakalama",
      "duration_minutes": 15,
      "materials_needed": "Amerikan futbolu topu, flag belt (opsiyonel koni) ve bir arkadaş.",
      "home_alternative": "Evde kanepe üstünden veya ayakta elindeki topun dikişlerine parmaklarını yerleştirip kısa mesafede sadece bileği içe çevirerek havaya spiral fırlatıp iki elle yakala.",
      "steps": [
        "Omuz, bilek ve bacaklarını 3 dakika ısıt.",
        "Yüzük ve serçe parmağını topun beyaz dikişlerine oturt, işaret parmağını topun arka ucuna yaklaştır.",
        "Eldivensiz omzun hedefe dönükken topu kulağının yanından çıkarıp bileğini içe bükerek 10 metredeki arkadaşına pas gönder.",
        "Pası yakalarken iki başparmağınla işaret parmağını birbirine yaklaştırıp bir üçgen/elmas penceresi oluştur.",
        "Son 5 dakikada 5 metre düz koşup 90 derece sağa kırılan kısa rotada koşarken 6 temiz pas yakala."
      ],
      "success_criterion": "Dönerek (spiral) uçan 8 pas attın ve koşu sırasında elmas tutuşuyla 6 pası düşürmeden yakaladın.",
      "expected_outcome": "Hem oyun kurucu (QB) atış mekaniğini hem de yakalayıcı (WR) rota keskinliğini ilk 15 dakikada tatmış olursun.",
      "safety_note": "Bayrak futbolunda fiziksel bloke ve düşürme yasaktır; bayrak çekerken rakibin önüne atlayıp çarpışmamaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dikiş tutuşu ve spiral pas",
        "goal": "Topa düzenli eksen dönüşü ver",
        "duration_minutes": 25,
        "activity": "Yakın mesafeden parmak yerleşimini deneyip 10-12 metrelik temiz spiral paslar çalış."
      },
      {
        "day": 2,
        "title": "Üç temel koşu rotası",
        "goal": "Slant, out ve hitch rotalarını keskin koş",
        "duration_minutes": 25,
        "activity": "Koniler koyup ani duruş ve 45-90 derece kırılışlarda gözünü topa çevirme pratiği yap."
      },
      {
        "day": 3,
        "title": "Çeviklik ve bayrak çekme refleksi",
        "goal": "Kalçayı okuyup tek hamlede bayrak al",
        "duration_minutes": 20,
        "activity": "Partnerinin sağa sola kaçışlarını kalça hareketinden takip edip belindeki bayrağa ulaşmayı çalış."
      },
      {
        "day": 4,
        "title": "Koşarken omzun üzerinden yakalama",
        "goal": "Uzun pasları hız kesmeden kontrol et",
        "duration_minutes": 25,
        "activity": "İleri sprint atarken arkadan gelen pası omuz üstünden yakalayıp gol bölgesine taşı."
      },
      {
        "day": 5,
        "title": "5'e 5 oyun kuralları",
        "goal": "4 hak (down) ve orta çizgi mantığını öğren",
        "duration_minutes": 15,
        "activity": "Esnerken temel flag football pozisyonlarını ve topu koruyarak bayrağı saklamanın (flag guarding) yasak olduğunu pekiştir."
      },
      {
        "day": 6,
        "title": "5'e 5 bayrak futbolu maçı",
        "goal": "İlk hücum oyununu (play) sahada uygula",
        "duration_minutes": 50,
        "activity": "Parkta veya halı sahada arkadaşlarınla ya da üniversite flag football grubuyla temassız maç oyna."
      },
      {
        "day": 7,
        "title": "Hafif yürüyüş ve soğuma",
        "goal": "Sprint sonrası kasları gevşet",
        "duration_minutes": 20,
        "activity": "Rahat yürüyüşün ardından arka bacak, baldır ve omuz esnemesi yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: flag football nasıl oynanır kurallar",
        "url": "https://www.youtube.com/results?search_query=flag+football+nas%C4%B1l+oynan%C4%B1r+kurallar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: flag football beginner rules throwing and route running",
        "url": "https://www.youtube.com/results?search_query=flag+football+beginner+rules+throwing+and+route+running",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu avuç içine tamamen yapıştırıp parmak uçlarıyla spiral dönüşü engellemek",
      "Koşarken elini kalçasındaki bayrağın önüne getirip 'flag guarding' ihlali yapmak",
      "Pası yakalamadan önce koşacağı yöne bakıp topu elinden düşürmek"
    ],
    "quit_reasons": [
      {
        "reason": "Topu hiç spiral döndüremiyorum.",
        "solution": "İlk maçlarda oyun kurucu olmak zorunda değilsin; yakalayıcı (receiver) ve savunmacı rollerinde oynarken pası zamanla ısıtarak geliştirebilirsin."
      },
      {
        "reason": "Amerikan futbolu kuralları çok uzun görünüyor.",
        "solution": "Bayrak futbolu çok sadedir: 4 hakta orta çizgiyi geç, sonraki 4 hakta gol bölgesine ulaş; özel takımların çoğu yoktur."
      },
      {
        "reason": "Bayrak kemeri olmadan oynayamam sanıyorum.",
        "solution": "Kemeri temin edene kadar arkadaşlarınla şort beline sıkıştırılan renkli bez mendillerle bile hemen deneme oyunu kurabilirsin."
      }
    ]
  },
  "floorball": {
    "shortDescription": "Buz hokeyinin buzsuz, hafif sopalı ve son derece akıcı salon versiyonudur. Delikli tüy gibi topu hızlı bilek hareketleriyle yönlendirirken yüksek tempo yakalar, koruyucu kask veya sert darbe endişesi olmadan ilk günden maça dahil olursun.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.8,
      "creativity": 0.5,
      "physical_movement": 0.9,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Kompozit başlangıç seviyesi floorball sopası",
          "is_mandatory": true,
          "approx_cost": 1200,
          "note": "Sopa ucu sağa (Right) veya sola (Left) büküktür; sağ elin alttaysa 'Right', sol elin alttaysa 'Left' sopa seç."
        },
        {
          "item": "Delikli resmi floorball topu (2'li paket)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "23 gramlık delikli plastik top hava direnci sayesinde salon içinde güvenli ve hızlı kayar."
        },
        {
          "item": "İz bırakmayan salon spor ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1400,
          "note": "Elindeki temiz tabanlı herhangi bir kapalı salon spor ayakkabısıyla hemen başlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bilek pası (Wrist Pass) ve sağ-sol top kontrolü",
      "duration_minutes": 15,
      "materials_needed": "Floorball sopası, delikli floorball topu ve düz salon veya düz beton/parke zemin.",
      "home_alternative": "Evde salonda temiz bir halı veya parke üstünde topu hiç sektirmeden sopanın iki yüzünü de kullanarak iki ayak arasında 30 kez sağa sola yönlendir.",
      "steps": [
        "Bileklerini, belini ve dizlerini 2 dakika hafifçe ısıt.",
        "Baskın elini altta tutacaksan ona uygun bükümde tutuşunu al; üst elin sopanın tepesinde sabit dursun.",
        "Topu iki ayağının arasında tutarak sopanın ön ve arka yüzüyle sağa sola 20 küçük dokunuş yap.",
        "Duvarın 4 metre karşısında yan dön; topu sopanın içbükey ucunun gerisine al, sopayı geriye savurmadan zeminden kaydırarak bilek hareketiyle duvara pas at.",
        "Dönen topu sopayı gevşek tutup geriye esneterek yumuşakça durdur; 12 temiz tekrar yap."
      ],
      "success_criterion": "Sopayı diz hizasının üstüne kaldırmadan duvara 12 akıcı bilek pası atıp topu sektirmeden karşıladın.",
      "expected_outcome": "Floorball'un buz hokeyine göre ne kadar hafif, sessiz ve kolay öğrenilir olduğunu ilk dakikalarda hissedersin.",
      "safety_note": "Rakibin sopasına vurma veya sopanı diz üstüne savurma; küçük alanda ani dönüşlerde göz temasını koru."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bilek kontrolü ve sürüş",
        "goal": "Topu sopanın ucunda hisset",
        "duration_minutes": 25,
        "activity": "Sağ-sol top çekme (stickhandling) ve duvara alçak bilek pası çalış."
      },
      {
        "day": 2,
        "title": "Forehand ve backhand pas",
        "goal": "Sopanın iki yüzünü de kullan",
        "duration_minutes": 25,
        "activity": "Topu bir sopanın iç yüzüyle, bir arka yüzüyle duvara veya arkadaşa aktar."
      },
      {
        "day": 3,
        "title": "Süpürme şutu (Sweeper shot)",
        "goal": "Topu yerden kaydırıp hedefe yolla",
        "duration_minutes": 25,
        "activity": "Arka ayağından öne ağırlık aktararak boş kaleye veya duvar hedefine sert ama alçak şutlar dene."
      },
      {
        "day": 4,
        "title": "Çeviklik ve koşarken sürme",
        "goal": "Hızlı koşarken kafanı kaldır",
        "duration_minutes": 20,
        "activity": "Koniler arasında topa bakmadan kısa hızlanmalar ve dönüşler yap."
      },
      {
        "day": 5,
        "title": "Kurallar ve saha bordürü",
        "goal": "Duvar pası ve yüksek sopa kuralını bil",
        "duration_minutes": 15,
        "activity": "Floorball'da kenar bordürlerinin oyuna dahil olduğunu ve kaleciye pas kurallarını kısaca incele."
      },
      {
        "day": 6,
        "title": "Salon mini maçı",
        "goal": "3'e 3 veya 5'e 5 hızlı oyun oyna",
        "duration_minutes": 50,
        "activity": "Bir spor salonunda ya da okul/topluluk grubunda kısa periyotlu ve bol paslı bir maç oyna."
      },
      {
        "day": 7,
        "title": "Hafif esneme",
        "goal": "Ön kol ve bacak kaslarını dinlendir",
        "duration_minutes": 15,
        "activity": "Rahat bir yürüyüş ve esneme serisiyle haftayı bitir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: floorball nasıl oynanır temel teknikler",
        "url": "https://www.youtube.com/results?search_query=floorball+nas%C4%B1l+oynan%C4%B1r+temel+teknikler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: floorball beginner stickhandling passing and shooting",
        "url": "https://www.youtube.com/results?search_query=floorball+beginner+stickhandling+passing+and+shooting",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sopayı golf sopası gibi geriye çok kaldırıp yüksek sopa faulü yapmak",
      "İki eli birbirine çok yakın tutup sopanın kaldıraç kontrolünü kaybetmek",
      "Alttaki eli sıkıca kilitleyip topu sürmek yerine üst elin dönüş serbestisini engellemek"
    ],
    "quit_reasons": [
      {
        "reason": "Sopa ucu benim el tutuşuma ters geliyor.",
        "solution": "Sağ ve sol el tutuş farkını kontrol et; düz uçlu başlangıç sopası seçerek iki yönü de test edebilirsin."
      },
      {
        "reason": "Floorball grubu bulmak zor.",
        "solution": "Arkadaşlarınla iki uygun fiyatlı başlangıç sopası alıp herhangi bir boş salon veya düz basketbol sahasında hemen mini maç kurabilirsin."
      },
      {
        "reason": "Top plastik olduğu için kontrol etmesi kaygan geliyor.",
        "solution": "Sopanın ucunu topun arkasına değil hafif üstüne yatırarak (kapama) baskı uygula; kontrol hemen oturur."
      }
    ]
  },
  "tenis": {
    "shortDescription": "Sarı top raketin tellerinin tam ortasına değip net bir 'tok' sesiyle filenin üstünden süzüldüğünde bütün haftanın yorgunluğu uçar gider. Rakibini okuma, ayak hızı ve zihinsel sakinliği bir arada besleyen ömürlük bir spordur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.4,
      "physical_movement": 0.85,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 800,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi yetişkin tenis raketi (265-285 g)",
          "is_mandatory": true,
          "approx_cost": 1650,
          "note": "Kafa boyu geniş (100-105 sq in) ve hafif bir raket ilk aylarda topu temiz yakalamanı kolaylaştırır."
        },
        {
          "item": "3'lü antrenman veya basınçlı tenis topu kutusu",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Başlangıçta biraz daha yavaş seken yeşil veya turuncu noktalı toplarla ralli yapmak da çok keyiflidir."
        },
        {
          "item": "Yedek sap bandı (overgrip) ve su matarası",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Terlediğinde raketin elinden dönmesini engeller."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mini kortta veya duvarda 10 kesintisiz kontrollü forehand rallisi",
      "duration_minutes": 15,
      "materials_needed": "Tenis raketi, tenis topu ve tenis duvarı (veya servis çizgisi mesafesinde partner).",
      "home_alternative": "Evde raketin üzerinde topu sektirerek 30 kez dengede tut, ardından aynada dizleri kırıp raket başını alçaktan omzuna doğru tamamlama salınımını 15 kez prova et.",
      "steps": [
        "El bileği, omuz ve ayak bileklerini 3 dakika ısıt; topu raket yüzeyinde 20 kez sektirip kontrolünü hisset.",
        "Duvarın 4-5 metre önüne geç (veya partnerinle servis çizgilerinde karşılıklı dur) ve raketi el sıkışır gibi (eastern tutuş) kavra.",
        "Topu önüne düşür, raketi belinin yanına alçalt ve topu vücudunun önünde karşılayarak karşı omuzuna doğru tamamla.",
        "Sert vurmak yerine topun bir kez sekip sana rahatça döneceği yavaş ve yüksek bir kavis hedefle.",
        "Durmadan arka arkaya 10 vuruşluk bir ralli serisi yakalamaya çalış."
      ],
      "success_criterion": "Topu kontrolsüzce uzaklaştırmadan, duvarda veya servis çizgisinde art arda 10 temiz vuruşluk ralli tamamladın.",
      "expected_outcome": "Teniste güçten önce gelen zamanlama, top önü temas ve akıcı takip hareketini keşfedersin.",
      "safety_note": "Sahadaki boş topların üstüne basıp ayak burkmamak için oyun dışındaki topları kenara ya da cebine topla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Raket hissi ve forehand rallisi",
        "goal": "Topu vücudunun önünde karşıla",
        "duration_minutes": 25,
        "activity": "Duvar veya mini kortta alttan yukarı yumuşak salınımla 10'lu ralli serileri dene."
      },
      {
        "day": 2,
        "title": "Çift el backhand tanışması",
        "goal": "Zayıf tarafında denge kur",
        "duration_minutes": 25,
        "activity": "Zayıf elini raket sapının üstüne koyup iki elle omuz döndürerek duvarda kısa paslar at."
      },
      {
        "day": 3,
        "title": "Split step ve ayak hareketi",
        "goal": "Top gelmeden hafifçe zıplayıp hazırlan",
        "duration_minutes": 20,
        "activity": "Evde veya parkta raketsiz küçük yan adımlar, hafif sıçrama (split step) ve esneme çalış."
      },
      {
        "day": 4,
        "title": "Vole ve file önü refleksi",
        "goal": "Top yere sekmeden yumuşakça blokla",
        "duration_minutes": 25,
        "activity": "Duvara yaklaşarak raketi sallamadan sadece önüne koyup kısa blok vuruşlar yap."
      },
      {
        "day": 5,
        "title": "Servis hareketi ve puanlama",
        "goal": "15-30-40 düzenini ve atış ritmini öğren",
        "duration_minutes": 20,
        "activity": "Topu havaya sabit noktaya bırakma (toss) çalışması yap ve tenis puanlama mantığını gözden geçir."
      },
      {
        "day": 6,
        "title": "Arkadaşla ilk kort seti",
        "goal": "Tam kortta dostluk rallisi ve kısa oyun oyna",
        "duration_minutes": 50,
        "activity": "Belediye veya açık kortta bir partnerle servis çizgisinden başlayıp tam korta açılarak puanlı oyun oyna."
      },
      {
        "day": 7,
        "title": "Ön kol ve omuz bakımı",
        "goal": "Dirsek ve bileği dinlendir",
        "duration_minutes": 15,
        "activity": "Yürüyüş ardından el bileği, dirsek ve kalça esnetmesiyle haftayı kapat."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için tenis forehand ve tutuş",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+tenis+forehand+ve+tutu%C5%9F",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tennis beginner forehand backhand and footwork",
        "url": "https://www.youtube.com/results?search_query=tennis+beginner+forehand+backhand+and+footwork",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topun gelmesini bekleyip çok yaklaşınca sıkışarak dirseği bükük vurmak",
      "Raket sapını çekiç gibi çok sıkı tutup bileği kilitlemek",
      "Vuruştan sonra ayakları sabit bırakıp bir sonraki topa geç kalmak"
    ],
    "quit_reasons": [
      {
        "reason": "Topları sürekli tel örgüye veya dışarı vuruyorum.",
        "solution": "İlk birkaç hafta arka çizgi yerine servis çizgisinde daha yavaş salınımla oynayıp kontrol hissini büyüt."
      },
      {
        "reason": "Kort ve ders ücretleri yüksek.",
        "solution": "Belediye spor tesislerinin ücretsiz veya sembolik ücretli halk kortlarını ve tenis duvarlarını değerlendir."
      },
      {
        "reason": "Kendi seviyemde oyun arkadaşı bulamıyorum.",
        "solution": "Kort panolarındaki veya yerel tenis gruplarındaki 'yeni başlayan ralli partneri' ilanlarına katıl."
      }
    ]
  },
  "bilardo": {
    "shortDescription": "Istaka ile toplara doğru açı ve vuruş hızıyla dokunup masa üstünde geometrik bir strateji kurarsın. Hem zihnini tek bir noktaya odaklar hem de arkadaşlarınla keyifli bir rekabet yaşarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.9,
      "creativity": 0.35,
      "physical_movement": 0.35,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 1200,
      "starter_kit": [
        {
          "item": "Saatlik bilardo masası ve ıstaka kiralama",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "İlk deneme için mahallendeki bir salonda 1 saatlik masa kiralaman yeterli."
        },
        {
          "item": "Kişisel mavi bilardo tebeşiri ve bez",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Salon tebeşirleri aşınmışsa kendi tebeşirinle vuruş kaymasını önlersin."
        },
        {
          "item": "Başlangıç seviyesi akçaağaç ıstaka",
          "is_mandatory": false,
          "approx_cost": 2400,
          "note": "Düzenli oynamaya karar verdiğinde sabit ağırlık ve uç hissiyatı sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sabit Köprüyle Düz Çizgi Cep Atışı",
      "duration_minutes": 20,
      "materials_needed": "Bilardo masası, salon ıstakası, tebeşir, beyaz top ve bir renkli top",
      "home_alternative": "Masa yoksa yemek masasında bir rulo bant veya cetvelle düz kol salınımı ve sabit bilek egzersizi yapabilirsin.",
      "steps": [
        "Beyaz topu masanın orta noktasına, renkli bir topu da köşe cebe yarım metre kala düz bir hat üzerine yerleştir.",
        "Istaka ucunu tebeşirle dairesel hareketlerle kapla ve yere sağlam basarak omuz genişliğinde dur.",
        "Destek elini çuhaya sabitleyip ıstakayı beyaz topun tam merkezine hizala.",
        "Önce 3 kez yavaş deneme salınımı yap, ardından bileğini kırmadan düz bir itişle vuruşunu tamamla.",
        "Arka arkaya 5 kez beyaz topu kontrol ederek renkli topu cebe sokmayı dene."
      ],
      "success_criterion": "Beyaz topun sekmeden düz ilerleyip renkli topu en az 3 kez temiz biçimde cebe göndermesi.",
      "expected_outcome": "Düz vuruş mekaniğini ve vuruş şiddeti kontrolünü ilk seansta kavrarsın.",
      "safety_note": "Vuruş yaparken masanın kenarındaki diğer oyuncuların geçiş alanını kontrol et ve ıstakayı hızla geriye savurma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Düz Vuruş",
        "goal": "Istakayı düz hat üzerinde salınım yaptırmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Masanın ortasından köşe ceplere doğru düz çizgi vuruşları çalış."
      },
      {
        "day": 2,
        "title": "Köprü Eli Kontrolü",
        "goal": "Açık ve kapalı köprü tutuşunu sabitlemek",
        "duration_minutes": 15,
        "activity": "Evde düz bir yüzeyde ıstaka veya süpürge sapıyla 5 dakika kol salınımı tekrarı yap."
      },
      {
        "day": 3,
        "title": "Hız ve Stop Vuruşu",
        "goal": "Beyaz topu temas anında durdurmayı kavramak",
        "duration_minutes": 20,
        "activity": "Beyaz topun tam merkezine orta sertlikte vurarak çarpışma sonrası yerinde kalmasını dene."
      },
      {
        "day": 4,
        "title": "Kesme Açıları",
        "goal": "30 ve 45 derecelik açılarla top sokmak",
        "duration_minutes": 20,
        "activity": "Hayali top yöntemini kullanarak çapraz konumdaki topları yan ceplere gönder."
      },
      {
        "day": 5,
        "title": "Banttan Sekiş Mantığı",
        "goal": "Geliş açısı ile gidiş açısını gözlemlemek",
        "duration_minutes": 15,
        "activity": "Önce bir maça ait kısa video izleyip bant sekme açılarını kağıt üzerinde çiz."
      },
      {
        "day": 6,
        "title": "8 Top Açılış ve Seri",
        "goal": "Arka arkaya 3 topu planlı sokmak",
        "duration_minutes": 15,
        "activity": "Masaya rastgele 4 top diz ve bir sonraki vuruşu düşünerek sırayla temizle."
      },
      {
        "day": 7,
        "title": "İlk Tam Oyun",
        "goal": "Bir arkadaşınla kurallı 8 top maçı oynamak",
        "duration_minutes": 25,
        "activity": "Öğrendiğin duruş ve hız kontrolünü gerçek bir maç temposunda uygula."
      }
    ],
    "learning_resources": [
      {
        "title": "Bilardo temel vuruş teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=bilardo+temel+vurus+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Beginner pool stance and stroke basics — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=beginner+pool+stance+and+stroke+basics",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Vuruş anında başını erkenden kaldırıp topun gidişine bakmak yerine vuruş bitene kadar gözünü hedef topta tut.",
      "Her topa tüm gücünle vurmak; kontrolü kaybetmek yerine orta şiddette temiz temas kur.",
      "Sadece sokacağın topa odaklanıp beyaz topun bir sonraki turda nerede duracağını hesaba katmamak."
    ],
    "quit_reasons": [
      {
        "reason": "Açıları tutturamayıp üst üste ıskalamak",
        "solution": "İlk iki hafta karmaşık bant vuruşlarını bırak ve sadece yarım metrelik düz atışlarla özgüven kazan."
      },
      {
        "reason": "Salon ücretlerinin sık gidince bütçeyi zorlaması",
        "solution": "Haftada bir arkadaşınla masayı paylaşarak saatlik maliyeti yarıya düşür."
      },
      {
        "reason": "Tek başına pratik yaparken sıkılmak",
        "solution": "Her seansta kendine puanlı bir hedef koyup kendi rekorunu geçmeye çalış."
      }
    ]
  },
  "bocce": {
    "shortDescription": "Küçük hedef topu pallinoya en yakın atışı yapmak için el hassasiyetini ve zemin okuma becerini yarıştırırsın. Her yaştan arkadaşınla açık havada keyifle oynayabileceğin sakin ama heyecanlı bir hedef sporudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.3,
      "physical_movement": 0.55,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Başlangıç bocce top seti (8 büyük top + 1 pallino)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Reçine veya su/kum dolgulu başlangıç setleri park ve sahil zemini için idealdir."
        },
        {
          "item": "İpli ölçüm mezurası",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Toplar pallinoya çok yaklaştığında santimetrik ölçüm tartışmalarını bitirir."
        },
        {
          "item": "Mikrofiber temizlik bezi",
          "is_mandatory": false,
          "approx_cost": 50,
          "note": "Oyun sonunda toplardaki toprak ve çim kalıntılarını hızlıca silmeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Mesafe Yaklaşma (Punto) Egzersizi",
      "duration_minutes": 20,
      "materials_needed": "Bocce seti (en az 4 top ve pallino), düz çim veya toprak alan",
      "home_alternative": "Evde uzun bir koridorda tenis topları ve hedef olarak bir şişe kapağıyla yuvarlama hissiyatını deneyebilirsin.",
      "steps": [
        "Atış çizgini bir çanta veya dal parçasıyla belirle.",
        "Küçük hedef topu pallinoyu 5 metre ileriye at.",
        "Dizlerini hafif büküp avucun yukarı bakacak şekilde topu bel hizasından geriye salla.",
        "Topu fırlatmak yerine zemine yumuşakça indirerek pallinonun önüne doğru yuvarla.",
        "Dört topu da attıktan sonra mesafeyi 8 metreye çıkarıp tekrar dene."
      ],
      "success_criterion": "Dört toptan en az ikisinin pallinonun yarım metre çapındaki alanında durması.",
      "expected_outcome": "Zemin sürtünmesini okuyup bilek gücünü mesafeye göre ayarlamayı öğrenirsin.",
      "safety_note": "Toplar sert ve ağır olduğu için atış sırasında önünde kimsenin durmadığından emin ol."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kısa Mesafe Yuvarlama",
        "goal": "El altı yuvarlama (punto) tekniğini oturtmak",
        "duration_minutes": 20,
        "activity": "5 metre mesafeden pallinoya yanaşma atışları yap."
      },
      {
        "day": 2,
        "title": "Mesafe Ayarı",
        "goal": "Kısa ve uzun mesafe farkını hissetmek",
        "duration_minutes": 15,
        "activity": "Pallinoyu sırasıyla 4, 7 ve 10 metreye atarak güç kontrolünü test et."
      },
      {
        "day": 3,
        "title": "Temel Kurallar ve Skor",
        "goal": "Raffa, volo ve punto kurallarını öğrenmek",
        "duration_minutes": 15,
        "activity": "Bocce kuralları ve puan sayımıyla ilgili kısa bir video izle."
      },
      {
        "day": 4,
        "title": "Rakip Topu Uzaklaştırma (Vurma)",
        "goal": "Hedef topa çarptırma denemesi yapmak",
        "duration_minutes": 20,
        "activity": "Yere koyduğun tek bir topu 6 metreden vurup yerinden oynatmaya çalış."
      },
      {
        "day": 5,
        "title": "Farklı Zemin Testi",
        "goal": "Çim ve kum/toprak arasındaki hız farkını görmek",
        "duration_minutes": 15,
        "activity": "Bir önceki günden daha sert veya daha yumuşak bir zeminde 15 dakika atış yap."
      },
      {
        "day": 6,
        "title": "Baskı Altında Son Top",
        "goal": "Dar alanda topların arasından geçmek",
        "duration_minutes": 15,
        "activity": "Pallinonun önüne iki engel top koy ve aralarından geçerek yaklaşmayı dene."
      },
      {
        "day": 7,
        "title": "12 Puanlık Dostluk Maçı",
        "goal": "Tam kurallı bir oyun tamamlamak",
        "duration_minutes": 25,
        "activity": "Bir veya üç arkadaşınla 12 puana ulaşan kazanır maçı oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Bocce nasıl oynanır kurallar — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=bocce+nasil+oynanir+kurallar",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to play bocce ball rules and tips — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+play+bocce+ball+rules+and+tips",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu yerden çok yüksekten fırlatıp kontrolsüz sekmesine neden olmak yerine yere yakın bırak.",
      "Her atışta rakip topu kırmaya çalışmak; bazen sadece önüne yaklaşmak en iyi savunmadır.",
      "Zemin eğimini incelemeden doğrudan pallinonun üstüne nişan almak."
    ],
    "quit_reasons": [
      {
        "reason": "Oynayacak partner veya ekip bulamamak",
        "solution": "Pikniklerde veya park buluşmalarında seti yanına al; kuralları 2 dakikada öğrenilen bu oyun herkesi hemen çeker."
      },
      {
        "reason": "Zeminin çok bozuk olması nedeniyle atışların şansa kalması",
        "solution": "Daha düz sıkıştırılmış toprak park yollarını veya kısa kesilmiş çim alanları tercih et."
      },
      {
        "reason": "Ağır seti taşımaya üşenmek",
        "solution": "Seti arabanın bagajında veya kapı girişinde hazır tut ve 4 toplu mini seanslar yap."
      }
    ]
  },
  "padel": {
    "shortDescription": "Tenis ile squash'ın en eğlenceli yanlarını cam duvarlı bir kortta buluşturan dinamik bir çiftler oyunu oynarsın. Öğrenmesi çok hızlı olduğu için daha ilk gününde uzun ve heyecanlı ralliler çıkarabilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.65,
      "creativity": 0.4,
      "physical_movement": 0.9,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 2000,
      "starter_kit": [
        {
          "item": "Kort paylaşım payı ve raket/top kiralama (1 seans)",
          "is_mandatory": true,
          "approx_cost": 600,
          "note": "Kort ücreti 4 kişiye bölündüğü için ilk denemede raket satın almadan kiralama en mantıklısıdır."
        },
        {
          "item": "Kaymaz overgrip sarım bandı",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Kiralık raketin sapını kendi el terine ve kavrama kalınlığına uygun hale getirir."
        },
        {
          "item": "Başlangıç seviyesi yuvarlak kafa padel raketi",
          "is_mandatory": false,
          "approx_cost": 3500,
          "note": "Düzenli oynadığında geniş tatlı noktalı (sweet spot) yuvarlak bir raket hata payını azaltır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "File Önü Karşılıklı Ralli ve Cam Sekişi",
      "duration_minutes": 25,
      "materials_needed": "Kiralık padel raketi, padel topu, spor ayakkabı ve 1 oyun arkadaşı",
      "home_alternative": "Evde yumuşak bir sünger topu raketle sektirip bileğini kilitlemeden kısa itiş hareketi çalışabilirsin.",
      "steps": [
        "Raketinin bilek ipini mutlaka bileğine geçir ve çekiç tutuşu (continental grip) ile sapı kavra.",
        "Servis çizgisinin arkasında partnerinle 10 dakika boyunca yüksekten yumuşak paslaşarak ritim yakala.",
        "Ardından fileye 2 metre mesafeye yaklaş ve dizlerini bükerek kısa vole vuruşları yap.",
        "Son bölümde topun arkandaki cam duvara çarpmasına izin ver ve yerden ikinci sekmeden hemen önce karşıya gönder."
      ],
      "success_criterion": "Cam duvardan seken en az 3 topu oyunda tutup partnerinle 8 vuruşluk kesintisiz bir ralli çıkarmak.",
      "expected_outcome": "Padelde duvarların düşman değil ikinci bir şans olduğunu ilk günden deneyimlersin.",
      "safety_note": "Raket bilek ipini her zaman takılı tut ve yüksek toplarda tel örgüye veya camlara çarpma mesafeni koru."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Çekiç Tutuşu ve İlk Ralli",
        "goal": "Temel tutuş ve alttan servisle topu oyuna sokmak",
        "duration_minutes": 30,
        "activity": "Kortta 30 dakikalık ısınma ve alttan servis çalışması yap."
      },
      {
        "day": 2,
        "title": "Kurallar ve Pozisyon",
        "goal": "Padelde puanlama ve ikili hareket mantığını öğrenmek",
        "duration_minutes": 15,
        "activity": "Padel kort pozisyonları ve cam duvar kurallarını anlatan bir video izle."
      },
      {
        "day": 3,
        "title": "Cam Duvar Savunması",
        "goal": "Topu camdan döndükten sonra sakin karşılamak",
        "duration_minutes": 30,
        "activity": "Partnerinle birbirinize arka cama gidecek orta hızlı toplar atıp dönüşünü vurun."
      },
      {
        "day": 4,
        "title": "Lob Atışı ile Alan Kazanma",
        "goal": "Filedeki rakipleri geri püskürtmek",
        "duration_minutes": 25,
        "activity": "Kort dibinden yüksek ve derin lob atışları yaparak fileye çıkma pratiği yap."
      },
      {
        "day": 5,
        "title": "Bilek ve Ayak Çabukluğu",
        "goal": "Yön değişimlerinde dengeyi korumak",
        "duration_minutes": 15,
        "activity": "Evde gölge adımlama (split-step) ve kısa yana kayma egzersizi yap."
      },
      {
        "day": 6,
        "title": "File Vole Kontrolü",
        "goal": "Topu öldürmeye çalışmadan derin vole vurmak",
        "duration_minutes": 25,
        "activity": "File önünde kısa geri salınımla topları karşı köşelere yönlendir."
      },
      {
        "day": 7,
        "title": "İlk 4'lü Maç",
        "goal": "Tam puanlı 1 set padel maçı tamamlamak",
        "duration_minutes": 45,
        "activity": "Kendi seviyendeki oyuncularla 1 setlik tam kurallı bir maç oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Padel nasıl oynanır temel kurallar — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=padel+nasil+oynanir+temel+kurallar",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Padel beginner guide wall defense — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=padel+beginner+guide+wall+defense",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her topa tenis gibi büyük bir geri salınım (backswing) ile vurmaya çalışıp zamanlamayı kaçırmak.",
      "Arka camdan sekecek topa duvarın dibinde yapışık durmak; topla cam arasında adım atacak mesafe bırak.",
      "Partnerinden kopup sadece kendi tarafına odaklanmak yerine yan yana aynı çizgide ileri geri hareket etmeyi ihmal etmek."
    ],
    "quit_reasons": [
      {
        "reason": "Her hafta 4 kişiyi aynı saate denk getirememek",
        "solution": "Kulüplerin Playtomic veya WhatsApp eşleştirme gruplarındaki tekil boşluklara yazıl."
      },
      {
        "reason": "Cam duvarlardan korkup topları yarıda kesmek",
        "solution": "Bir antrenman seansını sadece camdan seken topları tutup beklemeye ayır; korkun 15 dakikada geçer."
      },
      {
        "reason": "Kort kiralarının tek başına pahalı görünmesi",
        "solution": "Gündüz saatlerindeki indirimli tarifeleri veya 4 kişilik düzenli grup aboneliklerini değerlendir."
      }
    ]
  },
  "squash": {
    "shortDescription": "Dört duvarla çevrili kapalı bir kortta hızlı reflekslerini, patlayıcı adımını ve taktik zekanı tek bir oyunda birleştirirsin. Kısa sürede yüksek efor harcatıp günün tüm stresini attıran tempolu bir raket sporudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.35,
      "physical_movement": 0.95,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.25,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 1800,
      "starter_kit": [
        {
          "item": "Squash kortu saatlik kiralama ve raket kiralama",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "İlk denemelerde raket kiralayarak hafif veya dengeli kafa tercihini anlayabilirsin."
        },
        {
          "item": "İz bırakmayan (non-marking) salon ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 2200,
          "note": "Squash kortlarının ahşap zemini siyah tabanlı ayakkabıya izin vermez; bilek desteği şarttır."
        },
        {
          "item": "Koruyucu spor gözlüğü",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Küçük ve hızlı topa karşı özellikle yeni başlayanlar için göz güvenliği sağlar."
        },
        {
          "item": "Mavi noktalı başlangıç squash topu",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Çift sarı noktalı topların aksine soğukken bile kolay zıplar ve ralliyi uzatır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Başina T-Noktası Duvar Rallisi",
      "duration_minutes": 20,
      "materials_needed": "Squash kortu, kiralık raket, mavi veya kırmızı noktalı squash topu, salon ayakkabısı",
      "home_alternative": "Evde yumuşak lastik bir topu raketle dik duvara hafifçe vurup ayaklarını T noktasına geri çekme gölge adımlaması yapabilirsin.",
      "steps": [
        "5 dakika boyunca topa orta sertlikte vurarak kauçuğun ısınmasını ve daha iyi zıplamasını sağla.",
        "Kortun ortasındaki kesişim çizgisi olan T noktasının biraz önünde dur ve raketini yukarıda hazır tut.",
        "Topu sağ yan duvara yakın ön duvara gönder, sektikten sonra bir adım atıp karşıla ve tekrar T noktasına dön.",
        "Aynı döngüyü sol elinle (backhand) 10 kez tekrarlayarak ritim oluştur."
      ],
      "success_criterion": "T noktasına dönerek arka arkaya en az 8 kez tek sekişten önce topu ön duvara ulaştırmak.",
      "expected_outcome": "Vuruş sonrası merkeze dönme refleksini ve bilek açıklığını ilk seansta hissedersin.",
      "safety_note": "Dar alanda raket savururken partnerinin konumunu daima göz ucuyla kontrol et ve yanma hissinde ayak bileğini zorlama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Top Isıtma ve Ön Duvar",
        "goal": "Mavi noktalı topun sekme ritmini tanımak",
        "duration_minutes": 25,
        "activity": "Tek başına ön duvara forehand ve backhand düz vuruşlar yap."
      },
      {
        "day": 2,
        "title": "T-Noktası ve Hareket Mantığı",
        "goal": "Squash ayak çalışmasını ve let/stroke kuralını öğrenmek",
        "duration_minutes": 15,
        "activity": "Squash T pozisyonu ve güvenli hareket kuralları hakkında kısa bir rehber izle."
      },
      {
        "day": 3,
        "title": "Yan Duvar Paralel Atış",
        "goal": "Topu yan duvara paralel derin gönderme",
        "duration_minutes": 30,
        "activity": "Sağ ve sol duvara 30 cm mesafede arka köşeye giden düz toplar çalış."
      },
      {
        "day": 4,
        "title": "Çapraz ve Köşe Dönüşü",
        "goal": "Arka köşeden seken topları zamanında karşılamak",
        "duration_minutes": 25,
        "activity": "Partnerinle arka köşelere giden yüksek toplar atıp duvar dönüşünü bekle."
      },
      {
        "day": 5,
        "title": "Gölge Squash ve Kondisyon",
        "goal": "Ani duruş ve patlayıcı çıkış kondisyonu",
        "duration_minutes": 20,
        "activity": "Evde 4 köşeye doğru hayali vuruş adımlamalarıyla 4 setlik 3 dakikalık çalışma yap."
      },
      {
        "day": 6,
        "title": "Servis ve Servis Karşılama",
        "goal": "Yan duvar yüksekliğinden temiz servis atmak",
        "duration_minutes": 25,
        "activity": "Servis kutusundan yüksek yan duvara dokunan servisler atıp karşılama çalış."
      },
      {
        "day": 7,
        "title": "İlk 11 Sayılık Set",
        "goal": "Gerçek maç temposunda 2 set tamamlamak",
        "duration_minutes": 35,
        "activity": "Partnerinle 11 puana giden 2 tam set oyna ve aralarda nabzını dinlendir."
      }
    ],
    "learning_resources": [
      {
        "title": "Squash nasıl oynanır temel teknikler — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=squash+nasil+oynanir+temel+teknikler",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Squash beginners guide T position — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=squash+beginners+guide+T+position",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topun ısınmasını beklemeden profesyonel çift sarı noktalı topla oynayıp rallileri 2 vuruşta bitirmek.",
      "Vuruştan sonra olduğu yerde donup kalmak yerine hemen T noktasına adım atmamak.",
      "Raket başını düşürüp bileği kırık tutmak; bileğini sabit ve dik tutarak temiz güç üret."
    ],
    "quit_reasons": [
      {
        "reason": "İlk 10 dakikada nefes nefese kalıp aşırı yorulmak",
        "solution": "Başta her vuruşta koşmak yerine topu yüksek ve yavaş oynayarak ralliyi nefes alacak tempoda tut."
      },
      {
        "reason": "Topun çok az zıplaması yüzünden sürekli eğilmek",
        "solution": "Mavi noktalı topa geç; bu tek değişiklik oyunu anında çok daha keyifli yapar."
      },
      {
        "reason": "Kort bulma ve zamanlama sıkıntısı",
        "solution": "Kortu tek başına da kiralayabileceğini unutma; 30 dakikalık solo duvar antrenmanı bile harika iş görür."
      }
    ]
  },
  "pickleball": {
    "shortDescription": "Delikli hafif topu ve kısa saplı raketleriyle tenis, masa tenisi ve badmintonun en akıcı birleşimini yaşarsın. Eklemlerini yormadan hemen uzun ralliler kurabileceğin son derece sosyal bir spordur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.65,
      "creativity": 0.35,
      "physical_movement": 0.85,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "2 raket ve 4 delikli toptan oluşan başlangıç pickleball seti",
          "is_mandatory": true,
          "approx_cost": 1350,
          "note": "Kompozit veya ahşap setle bir arkadaşınla düz bir zeminde hemen oynamaya başlayabilirsin."
        },
        {
          "item": "Kort paylaşım veya açık saha kullanım payı",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Belediye parkları veya tebeşirle çizilmiş tenis/basketbol sahaları ücretsiz alternatif sunar."
        },
        {
          "item": "Ter bilekliği ve yedek overgrip bandı",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Açık havada raketin elden kaymasını önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mutfak Çizgisinde Dink Rallisi",
      "duration_minutes": 20,
      "materials_needed": "2 pickleball raketi, delikli top, file veya yer işaret bandı ve 1 partner",
      "home_alternative": "Evde koridor zeminine kağıt bantla bir orta çizgi çekip ping-pong veya hafif bir plastik topla kısa dokunuşlar çalışabilirsin.",
      "steps": [
        "Orta çizgiden her iki tarafa 2.1 metre (yaklaşık 3 büyük adım) geriye 'mutfak çizgisi' işareti koy.",
        "Partnerinle karşılıklı mutfak çizgisinin hemen arkasında dizlerini hafif kırarak dur.",
        "Topu bileğini kırmadan, omuzdan küçük bir itişle filenin hemen üstünden karşı alana yumuşakça (dink) bırak.",
        "Topun bir kez sekmesine izin verip aynı yumuşak vuruşla iade et.",
        "Çizgiye basmadan art arda 15 paslık bir seri yakalamayı dene."
      ],
      "success_criterion": "Mutfak çizgisini ihlal etmeden arka arkaya en az 12 yumuşak dink pası tamamlamak.",
      "expected_outcome": "Pickleball'un güçten çok yumuşak kontrol ve sabır oyunu olduğunu hemen kavrarsın.",
      "safety_note": "Sert zeminde kaymayı önlemek için düz tabanlı değil yanal destekli spor ayakkabı giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dink Dokunuşu",
        "goal": "Topu kontrol ederek file üstünden yumuşak geçirmek",
        "duration_minutes": 20,
        "activity": "Partnerinle mutfak çizgisinde 20 dakika dink rallisi yap."
      },
      {
        "day": 2,
        "title": "Mutfak ve Çift Sekme Kuralı",
        "goal": "Özgün pickleball kurallarını ve skor sayımını öğrenmek",
        "duration_minutes": 15,
        "activity": "Pickleball skor okuma (3 rakamlı sistem) ve çift sekme kuralını anlatan video izle."
      },
      {
        "day": 3,
        "title": "Alttan Servis ve Karşılama",
        "goal": "Bel hizası altından tutarlı servis atmak",
        "duration_minutes": 20,
        "activity": "Arka çizgiden çapraz kutuya 20 servis atıp derin karşılama çalış."
      },
      {
        "day": 4,
        "title": "Üçüncü Vuruş Düşürme",
        "goal": "Sert vurmak yerine topu mutfak alanına indirmek",
        "duration_minutes": 20,
        "activity": "Servis karşılandıktan sonra yumuşak üçüncü vuruşla fileye yaklaşma pratiği yap."
      },
      {
        "day": 5,
        "title": "Evde Raket Kontrolü",
        "goal": "El-göz senkronizasyonunu hızlandırmak",
        "duration_minutes": 10,
        "activity": "Evde duvara 2 metre mesafeden delikli topla arka arkaya vole dokunuşları yap."
      },
      {
        "day": 6,
        "title": "Vole ve Savunma",
        "goal": "Hızlı gelen topları bloklamak",
        "duration_minutes": 15,
        "activity": "Partnerinin orta hızda attığı topları raketi göğüs önünde sabit tutarak karşıla."
      },
      {
        "day": 7,
        "title": "11 Puanlık İlk Maç",
        "goal": "Tam kurallı 11 sayılık set oynamak",
        "duration_minutes": 25,
        "activity": "Tekli veya çiftli olarak 11 puana ulaşan kazanır formatında iki maç oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Pickleball nedir nasıl oynanır — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=pickleball+nedir+nasil+oynanir",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Pickleball rules and kitchen explained — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=pickleball+rules+and+kitchen+explained",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Servisi karşıladıktan sonra arka çizgide beklemek; topu derin gönderip hemen mutfak çizgisine yaklaş.",
      "File önünde her topa tüm gücünle vurmak yerine topu rakibin ayaklarına yumuşak bırak.",
      "Çift sekme kuralını unutup servis dönüşüne doğrudan havadan vole vurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Özel pickleball kortu bulamamak",
        "solution": "Tenis kortu veya düz bir park zeminine taşınabilir file ya da tebeşir çizgisiyle kendi geçici kortunu kur."
      },
      {
        "reason": "Üç rakamlı skor sistemini sürekli karıştırmak",
        "solution": "İlk maçlarda sadece klasik 11'e kadar puan say ve servis sırası kuralını ikinci haftaya bırak."
      },
      {
        "reason": "Rüzgarlı havalarda topun çok savrulması",
        "solution": "Rüzgarlı günlerde sabah erken saatleri veya kapalı spor salonlarını tercih et."
      }
    ]
  },
  "bowling": {
    "shortDescription": "Ağır topu pürüzsüz parkurda kaydırıp lobutları tek hamlede devirmenin tatminini yaşarsın. Dört adımlık akıcı ritmi kaptığında hem zihnini boşaltır hem de her oyunda skorunu yukarı çekersin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.15,
      "physical_movement": 0.6,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 1400,
      "starter_kit": [
        {
          "item": "2 oyunluk bowling hat ve ayakkabı kiralama",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "İlk başlangıç için özel top veya ayakkabı almadan salon ekipmanıyla başlayabilirsin."
        },
        {
          "item": "Elastik bilek desteği bandı",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "Atış sırasında bileğinin geriye bükülmesini önleyip daha tutarlı çıkış sağlar."
        },
        {
          "item": "Mikrofiber top kurulama havlusu",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Hattaki yağı topun üzerinden silerek parmak tutuşunu sabit tutar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 Adımlık Ritimle Ok İşareti Nişanı",
      "duration_minutes": 25,
      "materials_needed": "Kiralık bowling ayakkabısı, uygun ağırlıkta salon topu, bowling hattı",
      "home_alternative": "Evde koridorda elinde yarım litrelik bir su şişesiyle 4 adımlık akıcı yürüyüş ve kol salınımı pratiği yapabilirsin.",
      "steps": [
        "Orta noktaların yaklaşık yarım metre gerisinde ayakta dur ve topu iki elinle bel hizasında tut.",
        "Gözünü lobutlardan çekip parkurun üzerindeki orta ok işaretine (2. veya 3. ok) odakla.",
        "Sağ elinle atıyorsan sağ ayağınla ilk adımı atarken topu öne doğru hafifçe it.",
        "İkinci ve üçüncü adımlarda kolunu bir sarkaç gibi serbestçe arkaya salla.",
        "Dördüncü adımda sol ayağını kaydırarak dur ve topu faul çizgisinin hemen ilerisine bırak."
      ],
      "success_criterion": "Bir oyun (10 frame) boyunca faul çizgisini geçmeden en az 2 kez spare veya strike almak.",
      "expected_outcome": "Zorlamadan akıcı bir sarkaç salınımıyla topu hedef oka göndermeyi başarırsın.",
      "safety_note": "Özel tabanlı bowling ayakkabısıyla salonun ıslak veya dış alanlarına basma; kayma tabanı kirlenirse düşme riski artar."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Doğru Top ve 4 Adım",
        "goal": "Parmak ölçüsüne uygun top seçip 4 adımlık tempoyu denemek",
        "duration_minutes": 25,
        "activity": "Salonda 1 tam oyun oynayarak başlangıç noktanı ve kol salınımını ayarla."
      },
      {
        "day": 2,
        "title": "Ok İşaretleriyle Nişan",
        "goal": "Lobut yerine parkurdaki okları kullanmayı öğrenmek",
        "duration_minutes": 15,
        "activity": "Bowlingde ok nişan alma ve spare sistemiyle ilgili kısa bir eğitim videosu izle."
      },
      {
        "day": 3,
        "title": "Evde Sarkaç Salınımı",
        "goal": "Omuzu kasmadan düz kol salınımı oturtmak",
        "duration_minutes": 10,
        "activity": "Evde aynanın karşısında 4 adımlık gölge yürüyüşü ve bırakış tekrarı yap."
      },
      {
        "day": 4,
        "title": "Spare Toplama Odaklı Oyun",
        "goal": "Kalan tek lobutları düşürme yüzdesini artırmak",
        "duration_minutes": 25,
        "activity": "Salonda ikinci atışlarında köşe lobutlarına çapraz ok üzerinden nişan al."
      },
      {
        "day": 5,
        "title": "Puan Hesaplama Mantığı",
        "goal": "Strike ve spare bonus puanlarını kavramak",
        "duration_minutes": 10,
        "activity": "Kendi son oyun skor kartını inceleyip puanların nasıl katlandığını hesapla."
      },
      {
        "day": 6,
        "title": "Sabit Hız ve Bırakış",
        "goal": "Topu yere vurmadan yumuşak kaydırmak",
        "duration_minutes": 15,
        "activity": "Salonda ilk 5 frame'de sesi dinleyerek topu sessizce parkura bırakmaya odaklan."
      },
      {
        "day": 7,
        "title": "100+ Puan Hedef Maçı",
        "goal": "Bir haftalık pratiği skora dönüştürmek",
        "duration_minutes": 25,
        "activity": "Arkadaşlarınla 2 oyunluk bir mini turnuva yapıp 100 puan barajını geçmeyi hedefle."
      }
    ],
    "learning_resources": [
      {
        "title": "Bowling nasıl oynanır teknikler — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=bowling+nasil+oynanir+teknikler",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Bowling 4 step approach beginner — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=bowling+4+step+approach+beginner",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu havadan fırlatıp parkura küt diye düşürmek; bunun yerine dizini kırıp topu çizginin hemen önüne sessizce bırak.",
      "Her seferinde en ağır veya en hafif topu rastgele almak; kendine sabit bir libre ağırlığı belirle.",
      "Başparmağın delikten çıkmakta gecikmesi yüzünden topu erken ya da yukarı savurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Parmakların veya bileğin ilk oyundan sonra ağrıması",
        "solution": "Bir numara daha büyük delikli ve 1–2 libre daha hafif bir topa geç; topu sıkmadan avucunda taşı."
      },
      {
        "reason": "Skorun sürekli 60–70 bandında takılı kalması",
        "solution": "Strike kovalamayı bırakıp ikinci atışlardaki spare'leri toplamaya odaklan; puanın hemen 110'a fırlar."
      },
      {
        "reason": "Hafta sonları salonların çok kalabalık ve gürültülü olması",
        "solution": "Hafta içi akşamüstü veya sabah indirim saatlerini tercih et."
      }
    ]
  },
  "dart": {
    "shortDescription": "Sadece birkaç metrekarelik bir alanda nefesini düzenleyip milimetrik bir el-göz uyumu kurarsın. Zihinsel hesaplama ile kas hafızasını birleştiren, evde tek başına bile harika vakit geçirebileceğin bir hedef sporudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.95,
      "creativity": 0.15,
      "physical_movement": 0.35,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.6
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Sisal lifli dart tahtası ve 6 adet çelik uçlu ok",
          "is_mandatory": true,
          "approx_cost": 1650,
          "note": "Karton veya kağıt tahtalar çabuk dağılır; sisal lifli tahta ok izlerini kendi kendine kapatır."
        },
        {
          "item": "Duvar koruma halkası (surround)",
          "is_mandatory": false,
          "approx_cost": 950,
          "note": "Tahta dışına kaçan atışların duvar boyasını zedelemesini engeller."
        },
        {
          "item": "Yedek kanat (flight) ve gövde (shaft) paketi",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Oklar birbirine çarptığında eğilen kanatları anında değiştirmeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Saat Yönünde Tur (Around the Clock)",
      "duration_minutes": 15,
      "materials_needed": "Asılmış dart tahtası, 3 adet dart oku, yer bandı",
      "home_alternative": "Tahtan henüz yoksa duvara astığın bir A4 hedef kağıdının ortasına silgi veya küçük kağıt toplarla omuz-dirsek sabitleme alıştırması yapabilirsin.",
      "steps": [
        "Atış çizgisine ön ayağını tam paralel veya hafif açılı basarak omuzlarını sabitle.",
        "Oku başparmak ve işaret parmağınla ağırlık merkezinden nazikçe kavra; sıkma.",
        "Dirseğini göz hizasına kaldır ve sadece ön kolunu geriye çek.",
        "Sırasıyla 1'den 5'e kadar olan dilimleri hedefleyerek her sayıya isabet ettiğinde bir sonrakine geç.",
        "Üç atışın sonunda elini hedefin yönünde aşağı doğru tamamen açmayı (follow-through) unutma."
      ],
      "success_criterion": "Sayı sırasıyla 1, 2, 3, 4 ve 5 dilimlerinin her birine 15 dakika içinde en az bir kez isabet ettirmek.",
      "expected_outcome": "Sabit dirsek ve tekrarlanabilir bırakış açısının isabet oranını nasıl artırdığını hemen görürsün.",
      "safety_note": "Okları tahtadan çıkarmaya giderken atış alanında kimsenin kalmadığından emin ol ve tahta altındaki zemini halıyla koru."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Standart Kurulum ve Tutuş",
        "goal": "Doğru ölçülerle tahtayı kurup rahat bir tutuş bulmak",
        "duration_minutes": 20,
        "activity": "Tahtayı as, mesafeyi işaretle ve sadece 20 dilimine 30 atış yaparak gruplamaya odaklan."
      },
      {
        "day": 2,
        "title": "Dirsek Sabitleme",
        "goal": "Atış sırasında üst vücudun sallanmasını kesmek",
        "duration_minutes": 15,
        "activity": "Aynadan veya telefondan kendini çekip dirseğinin her atışta aynı yükseklikte kaldığını kontrol et."
      },
      {
        "day": 3,
        "title": "1'den 10'a Saat Turu",
        "goal": "Tahtanın tüm çevresini tanımak",
        "duration_minutes": 20,
        "activity": "Around the Clock oyununda 1'den 10'a kadar sırayla isabet almaya çalış."
      },
      {
        "day": 4,
        "title": "501 Kuralları ve Çiftler (Double Out)",
        "goal": "Profesyonel dart puanlama ve bitiriş mantığını öğrenmek",
        "duration_minutes": 15,
        "activity": "501 kuralları ve bitiriş hesaplamalarıyla ilgili kısa bir video izle."
      },
      {
        "day": 5,
        "title": "Gruplama (Grouping) Çalışması",
        "goal": "Üç oku birbirine mümkün olduğunca yakın saplamak",
        "duration_minutes": 15,
        "activity": "20 dilimini hedefle; sayının değeri yerine 3 okun aynı avuç içi alanına düşmesine odaklan."
      },
      {
        "day": 6,
        "title": "301 Tek Kişilik Oyun",
        "goal": "Zihinsel çıkarma işlemiyle hızlı bitiriş denemek",
        "duration_minutes": 15,
        "activity": "301 puandan geri sayarak tek başına en az kaç okta sıfırlayabildiğini kaydet."
      },
      {
        "day": 7,
        "title": "Kendi Rekorunu Kır",
        "goal": "Hafta sonu ölçülebilir bir skor kaydetmek",
        "duration_minutes": 20,
        "activity": "10 tur (30 ok) boyunca sadece 20 ve 19 dilimlerine atıp toplam puanını not et."
      }
    ],
    "learning_resources": [
      {
        "title": "Dart nasıl oynanır atış tekniği — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=dart+nasil+oynanir+atis+teknigi",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to throw darts properly stance and grip — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+throw+darts+properly+stance+and+grip",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her ıskalada duruşunu ve parmak tutuşunu değiştirmek; tutarlılık için tek bir tutuşa en az bir hafta şans ver.",
      "Oku fırlatırken elini yarı yolda durdurmak; elini hedefe doğru sonuna kadar uzat.",
      "Sürekli üçlü 20 (triple 20) zorlayıp moral bozmak yerine büyük dilimlere odaklanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Okların sürekli tahtadan sekip yere düşmesi",
        "solution": "Manyetik veya plastik uçlu ucuz tahta yerine gerçek sisal lifli tahtaya geç."
      },
      {
        "reason": "Duvara zarar vermekten çekinmek",
        "solution": "Tahta çevresine köpük surround tak veya kalın bir mantar pano arkasına monte et."
      },
      {
        "reason": "Skorların hızlı yükselmemesi",
        "solution": "Üç okun bir arada toplanmasını puan yerine öncelik yap; skor arkasından kendiliğinden gelir."
      }
    ]
  },
  "disk-golf": {
    "shortDescription": "Doğanın içinde yürüyüş yaparken uçan diskleri rüzgar ve ağaçların arasından süzerek hedef sepete ulaştırırsın. Golfün taktik derinliğini frizbi fırlatmanın özgürleştirici hissiyle birleştirir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.7,
      "creativity": 0.45,
      "physical_movement": 0.85,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "3'lü başlangıç disk golf seti (putter, midrange, driver)",
          "is_mandatory": true,
          "approx_cost": 1450,
          "note": "Standart plaj frizbisinden daha ağır ve aerodinamik olan bu diskler rüzgarda yönünü korur."
        },
        {
          "item": "Hafif sırt çantası ve su matarası",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Parkurda yürürken diskleri ve suyunu rahatça taşımanı sağlar."
        },
        {
          "item": "Küçük el ve disk kurulama havlusu",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "Çiğ veya toprak bulaşan diski kurulayarak elden kaymasını önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ağaç Gövdesine 3 Çukur Parkur Kurulumu",
      "duration_minutes": 25,
      "materials_needed": "Disk golf diski (tercihen putter veya midrange), açık park alanı",
      "home_alternative": "Evde yumuşak bir bez veya köpük diski koltuk minderine doğru düz bilek açısıyla bırakma egzersizi yapabilirsin.",
      "steps": [
        "Parkta birbirinden 30–40 metre uzakta, etrafı güvenli üç belirgin ağaç gövdesi seç.",
        "Başlangıç noktasında sağ elinle atıyorsan sağ omzunu hedefe doğru çevir.",
        "Diski dört parmağın iç kenarda, başparmağın üstte olacak şekilde kavra.",
        "Dirseğini kırarak diski göğsünün önünden düz bir çizgide geçirip parmaklarından kaydır.",
        "Diskin düştüğü noktadan bir sonraki atışı yaparak her ağaca kaç atışta değdiğini say."
      ],
      "success_criterion": "Belirlediğin 3 ağaçlık mini parkuru toplam 12 atış veya altında tamamlamak.",
      "expected_outcome": "Diskin yere paralel düz uçuş hissini ve rüzgara karşı açıyı ilk günde çözersin.",
      "safety_note": "Atış yapmadan önce uçuş koridorunda yürüyüşçü, çocuk veya evcil hayvan olmadığından mutlaka emin ol."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düz Uçuş ve Kavrama",
        "goal": "Diski havaya dikmeden düz uçurmak",
        "duration_minutes": 25,
        "activity": "Putter diskiyle 20 metre mesafeden bir hedef ağaca düz backhand atışları yap."
      },
      {
        "day": 2,
        "title": "Disk Türleri ve Uçuş Sayıları",
        "goal": "Speed, glide, turn ve fade rakamlarını anlamak",
        "duration_minutes": 15,
        "activity": "Disk golf uçuş sayıları ve temel teknikleri anlatan bir eğitim videosu izle."
      },
      {
        "day": 3,
        "title": "Yakın Mesafe Putt",
        "goal": "5–8 metre mesafeden hedefi vurmak",
        "duration_minutes": 20,
        "activity": "Belirlediğin hedef ağacın etrafından 5 ve 7 metreden 20 kez düz putt atışı yap."
      },
      {
        "day": 4,
        "title": "Forehand (Sidearm) Denemesi",
        "goal": "Ağaç engellerinden kaçmak için ters dönüşlü atış öğrenmek",
        "duration_minutes": 20,
        "activity": "İki parmağını diskin iç kenarına yerleştirip avuç içi yukarıda kısa forehand atışları dene."
      },
      {
        "day": 5,
        "title": "Hyzer ve Anhyzer Açıları",
        "goal": "Diski sağa veya sola kavisli uçurmak",
        "duration_minutes": 15,
        "activity": "Diski dışa veya içe eğik tutarak bir ağacın etrafından dolaşan atışlar dene."
      },
      {
        "day": 6,
        "title": "Rüzgar ve Mesafe Tahmini",
        "goal": "Midrange diskle 40+ metre atış kontrolü",
        "duration_minutes": 15,
        "activity": "Açık alanda 3 farklı yöne atış yaparak rüzgarın diski nasıl kaldırdığını gözlemle."
      },
      {
        "day": 7,
        "title": "9 Hedefli Park Turu",
        "goal": "Tam bir parkur akışı yaşamak",
        "duration_minutes": 30,
        "activity": "Parkta 9 hedefli kendi rotanı çiz, her deliği Par 3 sayarak skorunu kaydet."
      }
    ],
    "learning_resources": [
      {
        "title": "Disk golf nasıl oynanır frizbi teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=disk+golf+nasil+oynanir+frizbi+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Disc golf beginner backhand form — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=disc+golf+beginner+backhand+form",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Atışta kolu yuvarlak bir daire çizerek savurmak (rounding); diski göğsünden düz bir hat boyunca çek.",
      "İlk günden en yüksek hızlı (12+ speed) driver diski atmaya çalışıp her seferinde sola sapmasına şaşırmak.",
      "Hedefe bakarken atış anında kafayı erken çevirmek; gövde dönüşünün omuzunu doğal olarak çekmesine izin ver."
    ],
    "quit_reasons": [
      {
        "reason": "Yakında resmi disk golf sahası olmaması",
        "solution": "Tüm dünyada yaygın olan 'object disc golf' yöntemiyle her parkı ücretsiz bir parkura dönüştür."
      },
      {
        "reason": "Diskin sürekli çalılıklara veya uzağa sapması",
        "solution": "Parlak turuncu veya pembe renkli bir putter diskiyle daha kısa mesafelerde oyna."
      },
      {
        "reason": "Tek başına oynarken sıkılmak",
        "solution": "Bir arkadaşınla 2 diskli maç yap veya günlük yürüyüş rutinine 3 hedefli mini turlar ekle."
      }
    ]
  },
  "mini-golf": {
    "shortDescription": "Renkli engeller, rampalar ve banketlerle dolu minyatür parkurlarda tek bir putter sopayla en az vuruşta deliğe ulaşmaya çalışırsın. Stres yüklemeden odaklanmanı geliştiren, arkadaşlarınla bol kahkahalı bir hedef oyunudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.4,
      "physical_movement": 0.4,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 640,
      "starter_kit": [
        {
          "item": "Mini golf parkuru giriş, putter sopa ve top kiralama",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Tüm parkurlarda sopa, top ve skor kağıdı giriş ücretine dahildir."
        },
        {
          "item": "Kişisel giriş seviyesi çift yönlü putter sopa",
          "is_mandatory": false,
          "approx_cost": 1800,
          "note": "Boyuna uygun sabit bir putter düzenli oynamaya başladığında tutarlılık sağlar."
        },
        {
          "item": "Cep skor defteri ve kısa kalem",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Parkurda kendi en iyi derecelerini takip etmek için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sarkaç Salınımıyla 1 Metreden Delikleme",
      "duration_minutes": 15,
      "materials_needed": "Putter sopa, golf topu, mini golf deliği veya düz halı",
      "home_alternative": "Evde düz bir halı üzerinde yatay koyduğun bir su bardağını hedef alıp kısa bir sopa veya şemsiye sapıyla vuruş çalışabilirsin.",
      "steps": [
        "Ayaklarını omuz genişliğinde açıp topu iki ayağının tam ortasının biraz soluna yerleştir.",
        "Gözlerin doğrudan topun üzerinde olacak şekilde hafifçe öne eğil ve bileklerini kilitle.",
        "Sopayı geriye sadece 15 cm çekip aynı ölçüde ileri doğru bir saat sarkacı gibi salla.",
        "Vuruş anında başını kaldırma; topun deliğe düşme sesini dinle."
      ],
      "success_criterion": "1 metre mesafeden arka arkaya en az 4 topu tek vuruşta deliğe sokmak.",
      "expected_outcome": "Bilek titremesini ortadan kaldırıp mesafeye göre temiz hız kontrolü kazanırsın.",
      "safety_note": "Mini golf sopasını asla bel hizasının üzerine savurma; özellikle kalabalık parkurlarda çevreni kontrol et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Kısa Putt",
        "goal": "Sarkaç hareketini ve kısa mesafe isabetini oturtmak",
        "duration_minutes": 20,
        "activity": "Parkurda ilk 9 deliği oynayarak kısa vuruşlarda başını sabit tutmaya odaklan."
      },
      {
        "day": 2,
        "title": "Evde Çizgi Kontrolü",
        "goal": "Topu sapmadan düz çizgide yuvarlamak",
        "duration_minutes": 10,
        "activity": "Evde halıya paralel iki kitap dizip topu aralarından dokunmadan geçir."
      },
      {
        "day": 3,
        "title": "Banket ve Açı Okuma",
        "goal": "Yan duvarları kullanarak engelleri aşmak",
        "duration_minutes": 25,
        "activity": "Köşeli deliklerde doğrudan deliğe değil yan tahtadaki sekme noktasına nişan al."
      },
      {
        "day": 4,
        "title": "Rampa ve Eğim Şiddeti",
        "goal": "Yokuş yukarı ve aşağı hız ayarını öğrenmek",
        "duration_minutes": 15,
        "activity": "Eğimli zeminlerde putter hız kontrolü üzerine kısa bir rehber video izle."
      },
      {
        "day": 5,
        "title": "Skor ve Strateji",
        "goal": "Delikte 2 vuruş (Par) stratejisi kurmak",
        "duration_minutes": 15,
        "activity": "Zor engellerde tek vuruşta delik aramak yerine topu deliğin ağzına güvenli bırakmayı dene."
      },
      {
        "day": 6,
        "title": "Zamanlı Engel Geçişi",
        "goal": "Hareketli engellerin ritmini yakalamak",
        "duration_minutes": 15,
        "activity": "Dönen veya açılıp kapanan engellerde vuruş öncesi 3 saniye ritim say."
      },
      {
        "day": 7,
        "title": "18 Delikli Parkur Turu",
        "goal": "Tüm parkuru Par veya altında bitirmeye çalışmak",
        "duration_minutes": 30,
        "activity": "Arkadaşlarınla tam 18 delikli bir tur oynayıp her deliğin skorunu kağıda işle."
      }
    ],
    "learning_resources": [
      {
        "title": "Mini golf oynama taktikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=mini+golf+oynama+taktikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to be great at mini golf putting tips — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+be+great+at+mini+golf+putting+tips",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Vuruşu bileklerle kırbaç gibi yapmak; omuz üçgenini bozmadan kollarla tek parça salla.",
      "Topun ardından kafayı hemen kaldırıp bakmak; vuruş çizgini şaşırtır.",
      "Her deliğe deliğe sokacak kadar sert vurmak yerine topu delik çevresinde durduracak yumuşaklıkta vurmamak."
    ],
    "quit_reasons": [
      {
        "reason": "Sadece tek bir parkuru ezberleyip sıkılmak",
        "solution": "Aynı deliklerde ters el veya sadece tek banket kullanarak kendine özel kurallar ekle."
      },
      {
        "reason": "Yakındaki parkurların mevsimlik kapanması",
        "solution": "Ev içine katlanabilir bir putting matı serip akşamları 10 dakikalık mini pratikler yap."
      },
      {
        "reason": "Gidiş-geliş zahmetine üşenmek",
        "solution": "Mini golfü hafta sonu kahve veya yürüyüş buluşmalarına eşlik eden bir sosyal aktiviteye dönüştür."
      }
    ]
  },
  "kroket": {
    "shortDescription": "Ahşap tokmağınla renkli topları çimenlik sahadaki metal kapılardan sırayla geçirip rakiplerinin planını bozmaya çalışırsın. Açık havada sakin yürüyüşle kurnaz masa oyunu stratejisini birleştiren zarif bir açık hava oyunudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.45,
      "physical_movement": 0.55,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ahşap tokmak, toplar ve metal kapılardan oluşan 4 kişilik kroket seti",
          "is_mandatory": true,
          "approx_cost": 2200,
          "note": "Tüm ekipmanı tek çantada sunan başlangıç setiyle herhangi bir çim alanda sahayı kurabilirsin."
        },
        {
          "item": "Saha köşe bayrakları ve ölçüm ipi",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Parkta kapı aralıklarını her seferinde eşit ve düzgün ölçmeni sağlar."
        },
        {
          "item": "Ahşap tokmak bakım yağı ve taşıma kılıfı",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Nemli çimden sonra tokmağın ahşabını koruyarak çatlamasını önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Kapılı Çim Parkuru",
      "duration_minutes": 20,
      "materials_needed": "Kroket tokmağı, 2 top, 3 metal kapı (wicket) ve düz çim alan",
      "home_alternative": "Evde halı üzerinde iki sandalye ayağı veya kartondan yaptığın iki kemerden plastik topu uzun bir sopayla geçirme pratiği yapabilirsin.",
      "steps": [
        "Üç kapıyı zemine 4 metre arayla hafif üçgen oluşturacak şekilde sağlamca yerleştir.",
        "Bir topu ilk kapının 1 metre önüne koy ve bacaklarının arasından tokmağı iki elinle tut.",
        "Vücudunu dik tutarak tokmağı sadece omuzdan geriye çek ve topun tam ortasına düz vur.",
        "İlk kapıdan geçtikten sonra bonus atış hakkını kullanarak ikinci kapıya yönel.",
        "Toplam kaç vuruşta üç kapıyı da geçip başlangıç kazığına vurabildiğini say."
      ],
      "success_criterion": "Üç kapıyı arka arkaya en fazla 6 vuruşta tamamlayıp kazığa dokunmak.",
      "expected_outcome": "Merkez duruşunun düz vuruş hassasiyetini ve kapı hizalama mantığını ilk seansta öğrenirsin.",
      "safety_note": "Metal kapıları zemine bastırdıktan sonra oyun alanında çıplak ayakla koşma; takılma riskine karşı kapılar görünür kalsın."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Saha Kurulumu ve Düz Vuruş",
        "goal": "Kapıları düzgün kurup merkez duruşuyla vuruş yapmak",
        "duration_minutes": 25,
        "activity": "Parkta 3 kapılık mini saha kurup tek topla 20 dakika vuruş çalış."
      },
      {
        "day": 2,
        "title": "Temel Kroket Kuralları",
        "goal": "Roquet (topa çarpma) ve bonus vuruş mantığını kavramak",
        "duration_minutes": 15,
        "activity": "Golf kroket ve klasik kroket farkını anlatan kısa bir rehber video izle."
      },
      {
        "day": 3,
        "title": "Kapı Önü Pozisyon Alma",
        "goal": "Topu kapının tam karşısına bırakmak",
        "duration_minutes": 20,
        "activity": "5 metre uzaktan kapının 30 cm önünde duracak şekilde yumuşak yaklaşma vuruşları yap."
      },
      {
        "day": 4,
        "title": "Top Çarpıştırma (Roquet)",
        "goal": "Başka bir topu vurarak ekstra vuruş kazanmak",
        "duration_minutes": 20,
        "activity": "3 metre mesafedeki renkli topu kendi topunla vurma alıştırması yap."
      },
      {
        "day": 5,
        "title": "Evde Sarkaç ve Nişan",
        "goal": "Tokmak yüzünün açısını sabit tutmak",
        "duration_minutes": 10,
        "activity": "Evde bir cetvel veya düz çizgi boyunca tokmağı kaydırmadan düz sallama pratiği yap."
      },
      {
        "day": 6,
        "title": "6 Kapılı Tam Saha",
        "goal": "Tam saha rotasında yön değişimlerini uygulamak",
        "duration_minutes": 20,
        "activity": "6 kapı ve 1 kazık kurarak tam rota üzerinde tek başına zamanlı tur at."
      },
      {
        "day": 7,
        "title": "İlk Golf Kroket Maçı",
        "goal": "Arkadaşlarınla kurallı ve keyifli bir maç tamamlamak",
        "duration_minutes": 30,
        "activity": "2 veya 4 kişiyle her kapı için 1 puan verilen golf kroket maçı oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Kroket oyunu nasıl oynanır kurallar — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=kroket+oyunu+nasil+oynanir+kurallar",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to play croquet rules and strategy — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+play+croquet+rules+and+strategy",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Topu yanından golf gibi vurup kapı hizasını kaçırmak yerine bacakların arasından düz vuruş yap.",
      "Rakip topu oyundan uzaklaştırmak yerine her turda sadece kendi kapına koşmaya çalışmak.",
      "Kapıların genişliğini toptan çok dar veya çok yamuk çakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Düzgün kısa çimli park alanı bulamamak",
        "solution": "Kapıları daha yakına (3 metre) kurarak golf kroket formatında küçük düz çim ceplerini değerlendir."
      },
      {
        "reason": "Klasik kuralların başlangıçta yavaş ilerlemesi",
        "solution": "Çok daha hızlı ve rekabetçi olan 'Golf Kroket' kurallarıyla başla."
      },
      {
        "reason": "Seti her seferinde kurup toplamaya üşenmek",
        "solution": "İlk pratiklerde tüm 9 kapıyı değil sadece 4 kapı ve 1 kazığı çıkar."
      }
    ]
  },
  "curling": {
    "shortDescription": "Buz üzerindeki granit taşı hassas bir dönüşle kaydırıp süpürgelerle yolunu ve hızını yönlendirirsin. Buz üzerinde satranç gibi strateji kuran, denge ile takım uyumunu harmanlayan benzersiz bir olimpik spordur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.9,
      "creativity": 0.35,
      "physical_movement": 0.7,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.3,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 1500,
      "starter_kit": [
        {
          "item": "Buz pisti curling deneme seansı (taş, süpürge ve kaydırıcı kiralama dahil)",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Granit taşlar ve süpürgeler pist tarafından sağlanır; tek başına almak gerekmez."
        },
        {
          "item": "Esnek termal alt-üst kıyafet ve düz tabanlı temiz spor ayakkabı",
          "is_mandatory": true,
          "approx_cost": 1850,
          "note": "Buz pisti soğuk ama hareketli olduğu için terletmeyen esnek katmanlar ve teflon kaydırıcı takılabilen temiz ayakkabı şarttır."
        },
        {
          "item": "Kaymaz curling eldiveni",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Buzda elini sıcak tutarken süpürge ve taş sapını sıkı kavramana yardımcı olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Destekli Kayış ve Hedef Daireye Taş Bırakma",
      "duration_minutes": 25,
      "materials_needed": "Curling pisti, teflon kaydırıcı taban, denge desteği, granit taş",
      "home_alternative": "Evde çorap giyerek pürüzsüz parkede destek ayağını öne uzatıp hamle (lunge) pozisyonunda 5 saniye kayarak denge çalışabilirsin.",
      "steps": [
        "Kaydırıcı tabanı (slider) ön ayağının altına geçir, diğer ayağında tutucu (gripper) taban kalsın.",
        "Başlangıç takozu (hack) üzerine tutucu ayağını yerleştirip dengeni sağla.",
        "Bir elinle denge desteğini veya süpürgeyi tut, diğer elinle taşın sapını saat 10 yönünde kavra.",
        "Takozdan hafifçe itilerek öne doğru kay ve kolunu ileri uzatıp taşı saat 12 yönüne hafif dönüşle bırak.",
        "Taşın karşı taraftaki hedef dairelerin (house) içine doğru gidişini izle."
      ],
      "success_criterion": "Düşmeden 3 metre boyunca kayıp taşın karşı oyun çizgisini (hog line) temiz biçimde geçmesini sağlamak.",
      "expected_outcome": "20 kiloluk taşı güçle değil vücut ağırlığını öne kaydırarak zahmetsizce göndermeyi öğrenirsin.",
      "safety_note": "Buz üzerinde asla koşma ve geriye doğru kontrolsüz düşerken başını korumak için çeneni göğsüne çek."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Buz Üstü Denge ve Slider",
        "goal": "Kaydırıcı ayakla dengede durmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Piste çıkıp taşsız şekilde kaydırıcı ayakla ileri kayış ve duruş alıştırması yap."
      },
      {
        "day": 2,
        "title": "Kurallar ve Taş Okuma",
        "goal": "House, guard, takeout ve süpürme mantığını öğrenmek",
        "duration_minutes": 15,
        "activity": "Curling kuralları ve taşların dönüş fiziğini anlatan bir eğitim videosu izle."
      },
      {
        "day": 3,
        "title": "Evde Hamle (Lunge) Esnekliği",
        "goal": "Kalça esnekliği ve alt vücut dengesini güçlendirmek",
        "duration_minutes": 15,
        "activity": "Evde 3 set 10 tekrar derin lunge ve tek ayak denge egzersizi yap."
      },
      {
        "day": 4,
        "title": "Dönüş (Curl) ve Bırakış",
        "goal": "Taşa kontrollü iç ve dış dönüş vermek",
        "duration_minutes": 25,
        "activity": "Pistte takozdan itilerek hedef süpürgeye nişan alıp taş bırakma tekrarı yap."
      },
      {
        "day": 5,
        "title": "Süpürme Tekniği",
        "goal": "Buzu hızlı ve baskılı süpürerek sürtünmeyi azaltmak",
        "duration_minutes": 15,
        "activity": "Süpürgeyi kısa, hızlı darbelerle taş önündeki buzda kaydırma pratiği yap."
      },
      {
        "day": 6,
        "title": "Hız Kontrolü (Draw Weight)",
        "goal": "Taşı oyun alanından çıkarmadan house içinde durdurmak",
        "duration_minutes": 20,
        "activity": "Kronometre veya göz kararıyla taşın duracağı mesafeyi tahmin ederek atış yap."
      },
      {
        "day": 7,
        "title": "2 End'lik Deneme Maçı",
        "goal": "Takım arkadaşlarıyla kurallı oyun deneyimi yaşamak",
        "duration_minutes": 30,
        "activity": "Kulüpteki diğer yeni başlayanlarla 2 end süren bir mini maç oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Curling nasıl oynanır kuralları — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=curling+nasil+oynanir+kurallari",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to deliver a curling stone beginner — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+deliver+a+curling+stone+beginner",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Taşı kol gücüyle itmeye çalışmak; hız takozdan bacak itişiyle üretilir, kol sadece yön verir.",
      "Süpürme sırasında taşın önüne çok yavaş ve geniş hareketlerle dokunmak; kısa ve yoğun baskı buzda ince su tabakası oluşturur.",
      "Atış çizgisini (hog line) geçtikten sonra taş sapını bırakmayı unutup faul yapmak."
    ],
    "quit_reasons": [
      {
        "reason": "Buz üzerinde düşme korkusu ve kalça ağrısı",
        "solution": "İlk 3 seansta mutlaka denge desteği (stabilizer) kullan ve öncesi 5 dakika kalça esnetmesi yap."
      },
      {
        "reason": "Pistin eve uzak olması ve seans saatlerinin kısıtlılığı",
        "solution": "Hafta sonu tek bir kulüp seansına katılıp hafta içi evden taktik maç analizi ve denge çalışmasıyla destekle."
      },
      {
        "reason": "Kuralların ve skorun başta karmaşık görünmesi",
        "solution": "Sadece en ortaya en yakın taşların puan saydığını hatırla; taktik isimleri birkaç oyunda oturur."
      }
    ]
  },
  "langirt": {
    "shortDescription": "Masa başındaki çelik çubukları bilek hızın ve reflekslerinle yönetip rakiplerine şimşek gibi goller atarsın. El-göz koordinasyonunu keskinleştiren ve her masada anında rekabet doğuran klasik bir oyunudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.3,
      "physical_movement": 0.55,
      "discovery_curation": 0.05,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "Oyun salonu veya kafe langırt masası jeton/saatlik kullanım ücreti",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Kendi masanı almadan mahalle kafelerinde veya oyun salonlarında düşük maliyetle pratik yapabilirsin."
        },
        {
          "item": "Kaymaz tenis tipi grip bandı",
          "is_mandatory": false,
          "approx_cost": 160,
          "note": "Ellerin terlediğinde plastik kolları çok daha sıkı kavramanı sağlar."
        },
        {
          "item": "Kişisel mantar veya yüksek tutuşlu langırt topu",
          "is_mandatory": false,
          "approx_cost": 240,
          "note": "Kaygan ucuz toplar yerine topu ayağın altında durdurabileceğin (pin) bir top oyun kalitesini katlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Top Durdurma (Pin) ve Duvar Pası",
      "duration_minutes": 15,
      "materials_needed": "Langırt masası ve topu",
      "home_alternative": "Evde masanın kenarında bir oklavayı iki elinle tutup parmak uçlarından avucuna doğru hızlı bilek kilitleme egzersizi yapabilirsin.",
      "steps": [
        "Topu yavaşça 5'li orta saha çubuğunun önüne yuvarla.",
        "Oyuncunun ayak ucuyla topun üstüne hafifçe bastırarak (front pin) topu saha zemininde sabitle.",
        "Çubuğu yan duvara doğru hafifçe kaydırıp topun kenardan sıyrılarak geçmesine izin ver.",
        "Top 3'lü forvet çubuğuna ulaştığında orta oyuncuyla tekrar topu kontrol et.",
        "Kalecinin açık bıraktığı köşeye bileğini döndürmeden hızlı bir bilek açmasıyla (wrist flick) şut çek."
      ],
      "success_criterion": "Orta sahadan forvete 3 temiz duvar pası geçirip en az 2 kez kontrollü şut çıkarmak.",
      "expected_outcome": "Rastgele vurmak yerine topu durdurup oyunun temposunu belirlemeyi ilk günden öğrenirsin.",
      "safety_note": "Çubukları hızla çekerken karşıdaki oyuncunun eline veya gövdesine çarpmamasına dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Fırfırsız Bilek Vuruşu",
        "goal": "Çubuğu döndürmeden temiz bilek şutu çekmek",
        "duration_minutes": 20,
        "activity": "Forvet çubuğunda topu durdurup kaleye 20 temiz şut denemesi yap."
      },
      {
        "day": 2,
        "title": "Turnuva Kuralları ve Teknikler",
        "goal": "Pull shot, snake shot ve pas kurallarını tanımak",
        "duration_minutes": 15,
        "activity": "Langırt temel vuruş ve pas tekniklerini gösteren kısa bir video izle."
      },
      {
        "day": 3,
        "title": "5'li Orta Saha Duvar Pası",
        "goal": "Orta sahadan forvete top geçirmek",
        "duration_minutes": 20,
        "activity": "Savunma olmadan 5'li sıradan 3'lü sıraya duvar üzerinden ve düz pas çalış."
      },
      {
        "day": 4,
        "title": "Savunma ve Kaleci Hareketi",
        "goal": "İki savunma çubuğuyla açıları kapatmak",
        "duration_minutes": 15,
        "activity": "Arkadaşın şut çekerken kaleci ve 2'li savunma oyuncularını aynı anda senkronize kaydır."
      },
      {
        "day": 5,
        "title": "Bilek Çevikliği Pratiği",
        "goal": "Sağ-sol sahte hareketlerle rakip kaleciyi şaşırtmak",
        "duration_minutes": 10,
        "activity": "Evde bir çubuk veya kalemle hızlı parmak-avuç bilek açma egzersizi yap."
      },
      {
        "day": 6,
        "title": "Pull Shot Çalışması",
        "goal": "Topu yana çekip aynı anda vurmak",
        "duration_minutes": 20,
        "activity": "Forvette topu bir taraftan diğer tarafa kaydırarak boş köşeye şut atmayı dene."
      },
      {
        "day": 7,
        "title": "10 Gol Maçı",
        "goal": "Öğrendiğin kontrolü gerçek maçta uygulamak",
        "duration_minutes": 25,
        "activity": "Arkadaşlarınla 2v2 formatında, fırfırın yasak olduğu kurallı maç oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Langırt taktikleri ve şut teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=langirt+taktikleri+ve+sut+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Foosball basics passing and pull shot — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=foosball+basics+passing+and+pull+shot",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Panik anında tüm çubukları 360 derece çevirmek; bu hem kural dışıdır hem de şut açını sıfırlar.",
      "Sadece forvete odaklanıp topu kaybettiğinde 5'li ve 2'li savunma çubuklarını açık bırakmak.",
      "Topun üstüne basmadan hareket halindeki topa sürekli gelişigüzel vurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Çok iyi oynayan birine karşı hiç top görememek",
        "solution": "Önce kendi seviyendeki bir arkadaşınla pas ve şut temposu kur, savunmada kaleciyi köşeden köşeye ritmik kaydır."
      },
      {
        "reason": "Kötü bakımlı masalarda çubukların sıkışması",
        "solution": "Krom çubukları temiz ve düz olan oyun salonu veya spor kulübü masalarını seç."
      },
      {
        "reason": "Bilekte küçük yorgunluk hissetmek",
        "solution": "Kolları ölümüne sıkmak yerine gevşek tutup kısa parmak hareketleriyle oyna."
      }
    ]
  },
  "masa-ustu-disk-oyunu-carrom": {
    "shortDescription": "Bilardo mantığını dört köşesi delikli pürüzsüz bir ahşap tahtaya taşıyıp parmak fiske vuruşlarıyla pulları köşelere gönderirsin. Evde sessizce oynanabilen, her yaştan arkadaşla anında masa başında bağ kuran derin bir beceri oyunudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.35,
      "physical_movement": 0.3,
      "discovery_curation": 0.2,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Ahşap carrom tahtası, pullar ve striker diski",
          "is_mandatory": true,
          "approx_cost": 1950,
          "note": "En az 8 mm kalınlığında düz kontrplak yüzeye sahip bir tahta striker'ın sekmeden kaymasını sağlar."
        },
        {
          "item": "Carrom kaydırıcı pudrası",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Tahtaya ince bir tutam serpildiğinde pullar buz gibi kayar; un veya talk pudrası kullanma."
        },
        {
          "item": "Katlanır carrom sehpası",
          "is_mandatory": false,
          "approx_cost": 1400,
          "note": "Yemek masası yerine bağımsız bir oyun köşesi kurmak istersen ergonomik yükseklik sunar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Köşe Deliğe Düz ve Kesme Fiske",
      "duration_minutes": 15,
      "materials_needed": "Carrom tahtası, striker, 4 adet pul, carrom pudrası",
      "home_alternative": "Tahtan yoksa düz bir yemek masasında madeni paraları fiske ile masanın köşesindeki bir bardağa sokmayı deneyebilirsin.",
      "steps": [
        "Tahtanın kenarlarını nemden uzak düz bir masaya hizala ve pudrayı elinle incece dağıt.",
        "4 adet beyaz pulu orta daireyle iki köşe delik arasındaki düz hatlara yerleştir.",
        "Striker'ı kendi önündeki başlangıç çizgisinin üzerine, iki çizgiye de temas edecek biçimde koy.",
        "İşaret veya orta parmağını başparmağına yaslayıp yay gibi ger ve striker'ı düz iterek pulu köşe deliğe gönder.",
        "Ardından yan köşelere doğru hafif çapraz (cut shot) vuruşlar dene."
      ],
      "success_criterion": "Yerleştirdiğin 4 puldan en az 3'ünü temiz biçimde köşe deliklere düşürmek.",
      "expected_outcome": "Parmak gücü kontrolünü ve striker açısını ilk denemede rahatça hissedersin.",
      "safety_note": "Pudrayı dökerken üfleme; solumaktan kaçın ve oyun sonrası ellerini yıka."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düz Fiske ve Striker Kontrolü",
        "goal": "Parmağı incitmeden düz fiske vuruşu oturtmak",
        "duration_minutes": 20,
        "activity": "Tahtaya birkaç pul dizip karşı köşe deliklere düz vuruşlar yap."
      },
      {
        "day": 2,
        "title": "Carrom Kuralları ve Kraliçe (Queen)",
        "goal": "Beyaz/siyah pul ve kırmızı kraliçe kapatma kurallarını öğrenmek",
        "duration_minutes": 15,
        "activity": "Carrom resmi kurallarını ve puanlama sistemini anlatan bir video izle."
      },
      {
        "day": 3,
        "title": "Açılış Vuruşu (Break)",
        "goal": "Ortadaki 19 pulu verimli dağıtmak",
        "duration_minutes": 15,
        "activity": "Pulları merkeze tam dizip farklı noktalardan 10 kez açılış vuruşu dene."
      },
      {
        "day": 4,
        "title": "Kesme Açıları (Cut Shots)",
        "goal": "Köşeye düz olmayan pulları açıyla sokmak",
        "duration_minutes": 20,
        "activity": "Farklı açılardaki pullara striker'ın kenarıyla dokunarak köşeye yönlendir."
      },
      {
        "day": 5,
        "title": "Başparmak ve Ters El Vuruşu",
        "goal": "Geri dönen veya yan duvar önündeki pulları almak",
        "duration_minutes": 15,
        "activity": "Yakın mesafe pulları başparmağınla geriye veya yana itme tekniğini çalış."
      },
      {
        "day": 6,
        "title": "Banttan Seken (Rebound) Atış",
        "goal": "Kendi tarafına yakın pulları karşı kenardan sektirip vurmak",
        "duration_minutes": 15,
        "activity": "Tahtanın karşı çerçevesinden sektirerek arka köşedeki pulları hedefle."
      },
      {
        "day": 7,
        "title": "25 Puanlık Tam Maç",
        "goal": "Kraliçe kurallı tam bir oyun oynamak",
        "duration_minutes": 25,
        "activity": "Bir arkadaşınla 1v1 carrom maçı yap ve puanları yaz."
      }
    ],
    "learning_resources": [
      {
        "title": "Carrom board nasıl oynanır kuralları — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=carrom+board+nasil+oynanir+kurallari",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to play carrom rules and flicking technique — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+play+carrom+rules+and+flicking+technique",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tahtayı kayganlaştırmak için yemeklik nişasta veya bebek pudrası dökmek; bunlar yüzeyi yapışkan ve çamurlu hale getirir.",
      "Striker'ı fırlatmak yerine parmak ucunu tahtaya sürterek güç kaybetmek.",
      "Kırmızı kraliçe (Queen) pulunu soktuktan sonra hemen ardından kendi renginden bir pul sokmayı (cover) unutmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tahtanın ortasının nemden eğilmesi veya şişmesi",
        "solution": "Tahtayı kaloriferden ve nemli balkonlardan uzak, dik veya düz kuru bir yerde sakla."
      },
      {
        "reason": "İlk günlerde işaret parmağının hassaslaşması",
        "solution": "Orta parmak ve başparmak tutuşuna geç veya ilk hafta seansları 15 dakikayla sınırla."
      },
      {
        "reason": "Büyük tahtayı koyacak yer bulamamak",
        "solution": "Oyun bitince gardırop yanına veya yatak altına dikey kaydırarak sıfır yer kaplamasını sağla."
      }
    ]
  },
  "cornhole": {
    "shortDescription": "Tahıl veya reçine dolu bez torbaları eğimli ahşap tahtanın üzerindeki delikten geçirmeye çalışırsın. Kuralları bir dakikada öğrenilen, bahçede, sahilde veya piknikte herkesi anında oyuna dahil eden neşeli bir hedef oyunudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.65,
      "creativity": 0.2,
      "physical_movement": 0.55,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Eğimli cornhole hedef tahtası ve 8 adet atış torbası",
          "is_mandatory": true,
          "approx_cost": 2100,
          "note": "Reçine dolgulu torbalar ıslandığında bile küflenmez ve ağırlığını korur."
        },
        {
          "item": "Katlanır taşıma çantası",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Tahtaları ve torbaları pikniğe veya kampa taşırken çizilmekten korur."
        },
        {
          "item": "Manyetik veya ayaklı skor tahtası",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "İptal puanlama sisteminde tur skorlarını unutmadan takip etmeyi kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yatay Kayış (Flat Slide) Atışı",
      "duration_minutes": 15,
      "materials_needed": "1 cornhole tahtası ve 4 atış torbası",
      "home_alternative": "Evde eğik koyduğun bir ütü masası veya karton rampa üzerine çorap çiftlerini yatay döndürerek atma pratiği yapabilirsin.",
      "steps": [
        "Tahtanın ön kenarından yaklaşık 5.5 metre geriye bir başlangıç çizgisi belirle.",
        "Torbayı avucunun içinde düz ve eşit yayılmış şekilde tut; kenarından buruşturma.",
        "Ters ayağını hafifçe öne atıp kolunu sarkaç gibi aşağıdan yukarı doğru salla.",
        "Torbayı elinden bırakırken bileğini hafifçe yana çevirerek havada yatay bir fırıldak dönüşü ver.",
        "Hedefin deliğin kendisi değil deliğin 15 cm önü olsun ki torba kayarak içine düşsün."
      ],
      "success_criterion": "4 torbadan en az 3'ünün tahtanın üzerinde kalması ve en az 1'inin delikten geçmesi.",
      "expected_outcome": "Torbanın köşeye çarpıp sekmesini önleyen düz iniş tekniğini ilk günde çözersin.",
      "safety_note": "Tahtayı eğimli zeminde sabit tutmak için arka ayaklarının altına taş veya takoz koyma; düz zemin seç."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kısa Mesafe Yatay Bırakış",
        "goal": "Torbayı buruşturmadan tahta üzerine kondurmak",
        "duration_minutes": 20,
        "activity": "5 metre mesafeden 4 torbayla 10 seri atış yap."
      },
      {
        "day": 2,
        "title": "İptal Puanlama Kuralları",
        "goal": "3 puan (delik), 1 puan (tahta) ve iptal kuralını öğrenmek",
        "duration_minutes": 10,
        "activity": "Cornhole puanlama ve faul çizgisi kurallarını anlatan kısa bir video izle."
      },
      {
        "day": 3,
        "title": "Kaydırma (Slide) ve Engel Geçme",
        "goal": "Delik önündeki kendi torbanı itip içeri düşürmek",
        "duration_minutes": 20,
        "activity": "Deliğin önüne bir torba koy ve ikinci atışla onu iterek deliğe sokmaya çalış."
      },
      {
        "day": 4,
        "title": "Hava Atışı (Air Mail)",
        "goal": "Tahtaya değmeden doğrudan deliğe düşürmek",
        "duration_minutes": 20,
        "activity": "Önü bloklayan torbaları aşmak için daha yüksek kavisli atışlar dene."
      },
      {
        "day": 5,
        "title": "Evde Kavrama ve Dönüş",
        "goal": "Her atışta aynı parmak yayılımını korumak",
        "duration_minutes": 10,
        "activity": "Evde yumuşak bir mindere 2 metreden yatay spin verme pratiği yap."
      },
      {
        "day": 6,
        "title": "Resmi Mesafe Testi",
        "goal": "8.2 metre tam mesafeye alışmak",
        "duration_minutes": 20,
        "activity": "Tahtayı tam resmi mesafeye alıp 21 puana ulaşmaya çalış."
      },
      {
        "day": 7,
        "title": "21 Puanlık Dostluk Turnuvası",
        "goal": "Gerçek maç heyecanı yaşamak",
        "duration_minutes": 25,
        "activity": "Arkadaşlarınla 21 puana ilk ulaşan kazanır kurallı 2 maç oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Cornhole nasıl oynanır kurallar — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=cornhole+nasil+oynanir+kurallar",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to throw a cornhole bag flat spin — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+throw+a+cornhole+bag+flat+spin",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Torbayı top gibi sıkıp yuvarlamak; sıkılan torba tahtaya vurduğunda kontrolsüz yuvarlanır.",
      "Doğrudan deliğe çok dik ve sert atmak; deliğin hemen önüne düşen yumuşak atışların gol şansı çok daha yüksektir.",
      "Atış sonrasında ön çizgiyi (tahtanın ön hizası) ayakla geçip sayıyı iptal ettirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Tahtaların evde veya bagajda yer kaplaması",
        "solution": "Tek tahtayla oynayıp her turda yürüyüş yapabilir veya katlanır/çanta boyutlu seyahat tipi tahta seçebilirsin."
      },
      {
        "reason": "Rüzgarda torbaların sapması",
        "solution": "Cornhole torbaları ağırdır; hafif rüzgardan etkilenmez, sadece çok fırtınalı günlerde hava atışını azalt."
      },
      {
        "reason": "Skorun 21'e çok çabuk veya çok yavaş gelmesi",
        "solution": "İleri gidince puanın 15'e düşmesi kuralını uygulayarak heyecanı son ana kadar koru."
      }
    ]
  },
  "yol-kosusu": {
    "shortDescription": "Sabahın sessizliğinde veya akşam serinliğinde kendi ritmini bulup asfalt ve sahil parkurlarında adım adım dayanıklılık inşa edersin. Ekipmana boğulmadan zihnini arındıran, her kilometrede kendine olan güvenini tazeleyen bir özgürlük sporudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.1,
      "physical_movement": 1.0,
      "discovery_curation": 0.5,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yastıklamalı yol koşu ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 3200,
          "note": "Asfalt sert olduğu için diz ve kaval kemiğini koruyan koşu tabanlı bir ayakkabı en kritik yatırımdır."
        },
        {
          "item": "Nefes alan koşu tişörtü ve şortu",
          "is_mandatory": false,
          "approx_cost": 850,
          "note": "Pamuklu kumaş teri tutar ve sürtünme yapar; sentetik kumaş konfor sağlar."
        },
        {
          "item": "Koşu bel çantası",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Anahtar ve telefonun koşarken sallanmadan belde sabit kalmasını sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yürü-Koş Ritmiyle 20 Dakikalık İlk Rota",
      "duration_minutes": 20,
      "materials_needed": "Yol koşu ayakkabısı, saat veya telefon kronometresi, rahat kıyafet",
      "home_alternative": "Yağmur veya yoğun trafik varsa evde 10 dakikalık dinamik ısınma, yüksek diz çekme ve yerinden hafif sıçrama egzersizleriyle aynı nabız aralığını çalışabilirsin.",
      "steps": [
        "Çıkmadan önce 3 dakika ayak bileklerini çevirip diz ve kalçanı hafifçe ısıt.",
        "İlk 3 dakikayı tempolu yürüyüşle geçirerek kaslarını yola hazırla.",
        "Ardından 1 dakika konuşma temposunda yavaşça koş ve 2 dakika yürüyerek nabzını düşür.",
        "Bu 1 dakika koş / 2 dakika yürü döngüsünü toplam 5 kez tekrarla.",
        "Son 2 dakikayı yavaş yürüyüş ve hafif baldır esnetmesiyle bitir."
      ],
      "success_criterion": "Nefesin tıkanmadan ve durmak zorunda kalmadan 20 dakikalık seansı dinç hissederek tamamlamak.",
      "expected_outcome": "Koşunun acı çekmek değil sürdürülebilir yavaş bir ritim bulmak olduğunu hemen deneyimlersin.",
      "safety_note": "Trafik akışına karşı (kaldırım yoksa araçları görerek) ilerle ve karanlıkta mutlaka parlak veya reflektörlü bir giysi giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "1+2 Yürü-Koş Başlangıcı",
        "goal": "Konuşma temposunu bulup eklemleri alıştırmak",
        "duration_minutes": 20,
        "activity": "1 dakika yavaş koşu, 2 dakika yürüyüşten oluşan 5 seti tamamla."
      },
      {
        "day": 2,
        "title": "Koşu Formu ve Dinlenme",
        "goal": "Doğru adım sıklığı (kadans) ve duruşu öğrenmek",
        "duration_minutes": 15,
        "activity": "Yol koşusu tekniği ve yaralanmadan başlama üzerine kısa bir video izle."
      },
      {
        "day": 3,
        "title": "Ritim Artışı (2+2)",
        "goal": "Koşu süresini zorlanmadan iki katına çıkarmak",
        "duration_minutes": 25,
        "activity": "5 dakika yürüyüş ısınmasının ardından 2 dakika koş / 2 dakika yürü döngüsünü 5 kez yap."
      },
      {
        "day": 4,
        "title": "Mobilite ve Baldır Güçlendirme",
        "goal": "Asfalt darbesine karşı ayak bileği ve kalçayı korumak",
        "duration_minutes": 20,
        "activity": "Evde baldır yükselme (calf raise), köprü ve kalça esnetme hareketleri yap."
      },
      {
        "day": 5,
        "title": "Sabit Akış (3+1)",
        "goal": "3 dakikalık kesintisiz koşu bloklarına geçmek",
        "duration_minutes": 30,
        "activity": "3 dakika yavaş koş / 1 dakika yürü döngüsünü 6 kez tekrarla."
      },
      {
        "day": 6,
        "title": "Aktif Toparlanma Yürüyüşü",
        "goal": "Bacaklardaki laktik asidi atıp rotayı keşfetmek",
        "duration_minutes": 35,
        "activity": "Ertesi gün koşacağın yeni bir sahil veya park rotasını 35 dakikalık tempolu yürüyüşle gez."
      },
      {
        "day": 7,
        "title": "İlk 15 Dakika Kesintisiz Hedefi",
        "goal": "İlk haftayı durmadan koşulan bir blokla kapatmak",
        "duration_minutes": 30,
        "activity": "5 dakika yürü, 15 dakika yavaş tempoda kesintisiz koş ve 10 dakika soğuma yürüyüşü yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Yeni başlayanlar için yol koşusu teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=yeni+baslayanlar+icin+yol+kosusu+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Beginner running form and cadence tips — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=beginner+running+form+and+cadence+tips",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk kilometrelerde çok hızlı çıkıp 4. dakikada tükenmek; başlangıçta rahatsız edici derecede yavaş başla.",
      "Günlük spor ayakkabısı veya düz taban sneaker ile asfaltta koşup diz ağrısı yaşamak.",
      "Isınma ve soğuma yürüyüşünü atlayıp kapıdan çıkar çıkmaz hızlı koşmaya başlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Her koşuda nefes tıkanıklığı ve yan ağrısı yaşamak",
        "solution": "Hızını %20 düşür ve yürü-koş aralığına geri dön; nabzın birkaç hafta içinde kendiliğinden düşer."
      },
      {
        "reason": "Aynı rotayı koşmaktan sıkılmak",
        "solution": "Her hafta sonu rotanı ters yönden koş veya farklı bir mahalle parkını keşfet."
      },
      {
        "reason": "Diz veya kaval kemiğinde sızı hissetmek",
        "solution": "Asfalt yerine park içi toprak veya tartan pistlere geç ve adım boyunu kısaltarak kadansı artır."
      }
    ]
  },
  "buz-pateni": {
    "shortDescription": "Buzun üzerinde süzülürken ağırlık merkezini yönetip duruşunu ve dengeni milimetrik olarak hissedersin. İlk kayıştan itibaren akış duygusunu yakalayıp beden koordinasyonunu güçlendirirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.7,
      "creativity": 0.45,
      "physical_movement": 0.95,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 1600,
      "starter_kit": [
        {
          "item": "Buz pisti seans giriş ve paten kiralama bileti",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "İlk denemede ekipman satın almadan pistin kendi kiralık patenleriyle başlayabilirsin."
        },
        {
          "item": "Uzun termal çorap ve su geçirmez eldiven",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Bilek sürtünmesini azaltır ve düştüğünde ellerini soğuk buzdan korur."
        },
        {
          "item": "Başlangıç seviyesi kişisel buz pateni",
          "is_mandatory": false,
          "approx_cost": 3800,
          "note": "Düzenli gitmeye karar verdiğinde ayağına tam oturan kendi pateninle kontrolün artar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Pist Kenarında Güvenli Yürüyüş ve İki Ayak Süzülme",
      "duration_minutes": 20,
      "materials_needed": "Kiralık buz pateni, uzun çorap, eldiven ve pist kenarı bariyeri",
      "home_alternative": "Piste gidemezsen evde halı üzerinde tek ayak dengede durma ve diz büküp kalkma serisiyle bilek stabilizasyonu çalışabilirsin.",
      "steps": [
        "Buz üzerine çıkmadan önce dizlerini hafifçe kırıp ellerini öne doğru uzatarak temel denge duruşunu al.",
        "Pist kenarındaki bariyere hafifçe dokunarak buzun üzerinde küçük penguen adımlarıyla 10 metre yürü.",
        "Ayak uçlarını hafifçe V şeklinde açıp bir ayağınla iterek iki ayağın üzerinde 2 saniye düz süzül.",
        "Durmak istediğinde dizlerini kırıp tek ayağının topuğunu hafifçe yana çevirerek buzda kar fısıltısı çıkar.",
        "Bariyerden bir elini ayırıp kendi kendine 5 metrelik kısa bir düz süzülme tekrar et."
      ],
      "success_criterion": "Bariyere tutunmadan iki ayak üzerinde en az 5 metre dengeli biçimde kayarak durabilmen.",
      "expected_outcome": "Buzun kayganlığına karşı ilk tedirginliğini atıp temel duruş ve fren mantığını kavrarsın.",
      "safety_note": "Geriye doğru düşeceğini hissettiğinde belini arkaya atmak yerine dizlerini kırıp yan kalçana doğru çömelerek düş."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Penguen Adımı",
        "goal": "Buz üzerinde düşmeden dik durmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Pist kenarında V duruşuyla küçük adımlar atıp iki ayak üzerinde süzülmeyi dene."
      },
      {
        "day": 2,
        "title": "Bilek ve Diz Güçlendirme",
        "goal": "Kayış dışı denge kaslarını hazırlamak",
        "duration_minutes": 15,
        "activity": "Evde her iki bacak için 3 set 30 saniye tek ayak denge ve hafif squat çalış."
      },
      {
        "day": 3,
        "title": "Kar Sabanı Freni",
        "goal": "Kontrollü biçimde hız kesip durabilmek",
        "duration_minutes": 20,
        "activity": "Piste çıkıp kısa süzülmelerin sonunda ayak uçlarını içe çevirerek yavaşça dur."
      },
      {
        "day": 4,
        "title": "Dış Kenar ve İtiş",
        "goal": "Sağ ve sol ayakla sırayla itiş yapabilmek",
        "duration_minutes": 20,
        "activity": "Her adımda bir ayağını itici güç olarak kullanıp diğerinin üzerinde 2 saniye kay."
      },
      {
        "day": 5,
        "title": "Tekniği Video ile İnceleme",
        "goal": "Ağırlık aktarımını zihinde netleştirmek",
        "duration_minutes": 15,
        "activity": "Başlangıç buz pateni dönüş ve fren videoları izleyip kalça hizasını gözlemle."
      },
      {
        "day": 6,
        "title": "Geniş Kavisli Dönüş",
        "goal": "Pistin köşelerinde akıcı viraj almak",
        "duration_minutes": 15,
        "activity": "Omuzlarını döneceğin yöne çevirip dizlerini bükerek pistin bir turunu kesintisiz dön."
      },
      {
        "day": 7,
        "title": "Serbest Pist Turu",
        "goal": "Durmadan 3 tam pist turu kayabilmek",
        "duration_minutes": 20,
        "activity": "Öğrendiğin itiş, kavisli dönüş ve freni birleştirerek ritmik bir seans yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Buz pateni başlangıç temel teknikler — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=buz+pateni+baslangic+temel+teknikler",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Beginner ice skating glide and stop — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=beginner+ice+skating+glide+and+stop",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kayarken sürekli aşağıya, kendi ayaklarına bakmak yerine bakışını 4-5 metre ileriye sabitle.",
      "Bacaklarını dimdik kilitleyerek kaymaya çalışmak yerine dizlerini sürekli yumuşak ve bükük tut.",
      "Bağcıkları gevşek bırakıp bileğin yan yatmasına izin vermek yerine en üst kancaları mutlaka sıkıla."
    ],
    "quit_reasons": [
      {
        "reason": "İlk seansta birkaç kez düşüp cesaretini kaybetmek",
        "solution": "Düşmenin sporun doğal freni olduğunu kabul et ve ilk gün dizlik veya kalın eşofmanla çık."
      },
      {
        "reason": "Pist saatlerinin yoğun olması ve kalabalıktan çekinmek",
        "solution": "Hafta içi öğleden sonra veya sabah erken seanslarını seçerek boş pistte rahatça çalış."
      },
      {
        "reason": "Kiralık patenlerin ayağı vurması",
        "solution": "Bağlama öncesi çorap katlarını düzelt ve ayağını sıkan numarayı yarım ya da bir numara büyüğüyle değiştir."
      }
    ]
  },
  "agirlik-antrenmani": {
    "shortDescription": "Kaslarına kontrollü direnç uygulayarak hem fiziksel gücünü artırır hem de ilerlemeni kilolar ve tekrarlar üzerinden somut biçimde takip edersin. Düzenli pratiğin sonunda duruşunun dikleştiğini ve günlük enerjinin yükseldiğini net görürsün.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.75,
      "creativity": 0.15,
      "physical_movement": 1.0,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ayarlanabilir vinil veya döküm dambıl seti (2x10 kg)",
          "is_mandatory": true,
          "approx_cost": 1400,
          "note": "Plaka ekleyip çıkarabildiğin için farklı kas gruplarına göre ağırlığı kolayca ayarlarsın."
        },
        {
          "item": "Kaymaz egzersiz matı",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Zemin hareketlerinde sırtını korur ve ağırlıkların parkeyi çizmesini önler."
        },
        {
          "item": "Bilek destekli antrenman eldiveni",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Avuç içinde nasır oluşumunu azaltıp kavrama tutuşunu rahatlatır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Temel İtiş, Çekiş ve Çömelme Üçlüsü",
      "duration_minutes": 20,
      "materials_needed": "İki adet hafif dambıl, kaymaz zemin veya mat ve su şişesi",
      "home_alternative": "Dambıl yoksa içi su dolu iki adet 1,5 litrelik pet şişeyi her iki eline alarak aynı hareketleri uygulayabilirsin.",
      "steps": [
        "Omuzlarını geriye yuvarlayıp bilek ve dizlerini 3 dakika dairesel hareketlerle ısıt.",
        "Göğüs hizasında tek dambıl tutarak sırtın dik biçimde 8 tekrar goblet squat yap.",
        "Bir dizini veya elini sağlam bir sandalyeye dayayıp sırtını düz tutarak tek kolla 8 tekrar dambıl row çek.",
        "Sırt üstü yere uzanıp dirseklerin 45 derece açıyla göğüs hizasında 8 tekrar floor press itişi yap.",
        "Hareketler arasında 60 saniye dinlenerek bu 3 hareketli turu toplam 2 kez tamamla."
      ],
      "success_criterion": "Her hareketi nefesini tutmadan, beli bükmeden ve son tekrarda da formunu koruyarak bitirmen.",
      "expected_outcome": "Temel üç hareket kalıbını (çömelme, çekme, itme) doğru nefes ritmiyle ilk günden öğrenirsin.",
      "safety_note": "Ağırlığı yerden alırken belinden eğilmek yerine mutlaka dizlerini kırıp kalçanı indirerek kaldır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Form ve Nefes Temeli",
        "goal": "Squat, row ve press formlarını hafif kiloyla oturtmak",
        "duration_minutes": 25,
        "activity": "2 setlik temel üçlü hareket döngüsünü yavaş tempoda uygula."
      },
      {
        "day": 2,
        "title": "Aktif Toparlanma ve Esneme",
        "goal": "Kas sertliğini azaltıp hareket açıklığı kazanmak",
        "duration_minutes": 20,
        "activity": "Kalça, göğüs ve omuz bölgesini hedefleyen 10 dakikalık yürüyüş ve esneme yap."
      },
      {
        "day": 3,
        "title": "Üst Vücut İtiş ve Omuz",
        "goal": "Göğüs, omuz ve arka kol kontrolünü geliştirmek",
        "duration_minutes": 30,
        "activity": "Floor press, omuz itiş ve dambıl açış hareketlerinden 3'er set uygula."
      },
      {
        "day": 4,
        "title": "Video ile Form Analizi",
        "goal": "Menteşe (hinge) hareketini kavramak",
        "duration_minutes": 15,
        "activity": "Romen deadlift ve sırt çekiş videoları izleyip süpürge sapıyla bel düzlüğünü prova et."
      },
      {
        "day": 5,
        "title": "Alt Vücut ve Merkez Bölge",
        "goal": "Bacak ve bel çevresi dengesini güçlendirmek",
        "duration_minutes": 30,
        "activity": "Goblet squat, geri adım lunge ve dambıllı Romen deadlift çalış."
      },
      {
        "day": 6,
        "title": "Dinlenme ve Beslenme Takibi",
        "goal": "Kas onarımı için su ve uyku düzenini oturtmak",
        "duration_minutes": 20,
        "activity": "Haftalık kaldırdığın ağırlıkları deftere not et ve hafif esneme yap."
      },
      {
        "day": 7,
        "title": "Tüm Vücut İlk Değerlendirme",
        "goal": "İlk haftaki hareket kaliteni görmek",
        "duration_minutes": 35,
        "activity": "Ana itiş, çekiş ve bacak hareketlerini 3'er set tamamlayıp tekrar sayılarını kaydet."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde dambıl ile tüm vücut başlangıç — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=evde+dambil+ile+tum+vucut+baslangic",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Beginner dumbbell workout proper form — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=beginner+dumbbell+workout+proper+form",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ağırlığı savurarak kaldırmak yerine hareketin indirme fazını 2-3 saniye yavaşça kontrol et.",
      "Zorlandığın anda nefesini tutmak yerine iterken nefes verip indirirken nefes al.",
      "Her gün aynı kas grubunu çalıştırmak yerine kaslara en az 48 saat onarım süresi tanı."
    ],
    "quit_reasons": [
      {
        "reason": "İlk haftadan hızlı görsel değişim bekleyip motivasyon kaybetmek",
        "solution": "Aynaya değil antrenman defterindeki artan tekrar ve kilo sayılarına odaklan."
      },
      {
        "reason": "Programın fazla uzun sürüp günlük hayata sığmaması",
        "solution": "Antrenmanlarını 25-30 dakikalık kısa ama düzenli seanslara böl."
      },
      {
        "reason": "Ağırlık artırırken omuz veya bel ağrısı yaşamak",
        "solution": "Kilo eklemeden önce aynı kiloda tekrarları daha yavaş ve temiz yapmayı hedefle."
      }
    ]
  },
  "judo": {
    "shortDescription": "Rakibin gücüne karşı koymak yerine onu yönlendirerek denge bozma ve güvenli düşüş sanatını öğrenirsin. Tatami üzerinde hem fiziksel çevikliğini hem de karşılıklı saygıya dayalı zihinsel disiplinini geliştirirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.3,
      "physical_movement": 0.95,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.25,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 1800,
      "starter_kit": [
        {
          "item": "Judo kulübü aylık başlangıç üyeliği",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "İlk deneme dersinden sonra düzenli mindere çıkmak için kulüp veya belediye salonu kaydı gerekir."
        },
        {
          "item": "Pamuklu başlangıç judogi kıyafeti ve beyaz kuşak",
          "is_mandatory": true,
          "approx_cost": 1200,
          "note": "Çekme ve tutuşlara dayanıklı kalın dokuma ceket ve pantolon setidir."
        },
        {
          "item": "Tatami dışı kullanım için dojo terliği",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Soyunma odasından mindere hijyenik biçimde yürümeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Güvenli Geri Düşüş (Ushiro Ukemi) ve Yakalama Duruşu",
      "duration_minutes": 20,
      "materials_needed": "Tatami minderi veya kalın yoga matı, rahat kıyafet",
      "home_alternative": "Salona gitmeden önce evde iki kat kalın halı veya kalın mat üzerinde sadece oturur pozisyondan çeneni göğsüne çekip yuvarlanma alıştırması yapabilirsin.",
      "steps": [
        "Çoraplarını çıkarıp minder üzerinde ayakların omuz genişliğinde doğal duruş (shizentai) al.",
        "Yere çömelip çeneni göğsüne sıkıca yaslayarak kafanın yere değmesini engelle.",
        "Geriye doğru yuvarlanırken iki kolunu gövdenle 45 derece açıda tutup avuç içlerinle mindere sertçe vur.",
        "Bu güvenli geri düşüşü 5 kez tekrarladıktan sonra bir partnerin ya da hayali rakibin yakasını ve kolunu kavra.",
        "Ayaklarını yerden sürüyerek (tsugi-ashi) minderde 5 adım ileri ve yana kayma adımı çalış."
      ],
      "success_criterion": "Geriye yuvarlanırken başının mindere temas etmemesi ve kol vuruşunun zamanlamasını tutturman.",
      "expected_outcome": "Judo'nun temeli olan korkusuz düşme güvenini ve akıcı ayak kaydırma hissini kazanırsın.",
      "safety_note": "Düşüş sırasında dirseklerini kesinlikle düz kilitleme ve başını geriye bırakmayıp çeneni göğsüne yapıştır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düşüş ve Selamlama",
        "goal": "Minder adabını ve güvenli geri düşüşü öğrenmek",
        "duration_minutes": 30,
        "activity": "İlk dojo dersinde selamlama, çömelerek geri düşüş (ukemi) ve ısınma turlarına katıl."
      },
      {
        "day": 2,
        "title": "Minder Ayak Hareketleri",
        "goal": "Ayakları çaprazlamadan kayarak yürümek",
        "duration_minutes": 15,
        "activity": "Evde çorapsız zeminde 10 dakika ileri, geri ve yan kayma adımları (ayumi-ashi) çalış."
      },
      {
        "day": 3,
        "title": "Denge Bozma (Kuzushi)",
        "goal": "Rakibin ağırlık merkezini 8 yöne kaydırmayı anlamak",
        "duration_minutes": 30,
        "activity": "Kulüp dersinde partnerle yaka-kol tutuşu (kumi-kata) ve çekip itme egzersizi yap."
      },
      {
        "day": 4,
        "title": "Kavrama ve Merkez Kuvveti",
        "goal": "Ön kol ve karın kaslarını hazırlamak",
        "duration_minutes": 15,
        "activity": "Eski bir havluyu iki ucundan tutup çekme ve 30 saniyelik plank serileri uygula."
      },
      {
        "day": 5,
        "title": "Temel Teknik İzleme",
        "goal": "O-soto-gari ve O-goshi mantığını görmek",
        "duration_minutes": 15,
        "activity": "İlk kuşak tekniklerinin kalça ve ayak giriş açılarını anlatan videolar izle."
      },
      {
        "day": 6,
        "title": "İlk Teknik Girişi (Uchi-komi)",
        "goal": "Atış yapmadan temiz giriş adımı tekrar etmek",
        "duration_minutes": 35,
        "activity": "Antrenmanda partnerinle 20 tekrar O-soto-gari girişi ve kontrollü düşüş çalış."
      },
      {
        "day": 7,
        "title": "Yerde Tutuş (Ne-waza)",
        "goal": "Temel minder kontrol pozisyonunu tanımak",
        "duration_minutes": 35,
        "activity": "Ders sonunda hon-kesa-gatame tutuşunu ve kurtulma adımlarını uygula."
      }
    ],
    "learning_resources": [
      {
        "title": "Judo ukemi düşüş teknikleri ve temel — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=judo+ukemi+dusus+teknikleri+temel",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Judo beginner breakfall and kuzushi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=judo+beginner+breakfall+kuzushi",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Düşerken avuç içini yere koyup kolunu açmak yerine elinle minderi şaplatıp enerjiyi dağıt.",
      "Kollarını taş gibi kasıp partneri zorla çekmeye çalışmak yerine tüm vücudunla adım atarak çek.",
      "Yürürken ayaklarını birbirinin önüne çaprazlamak yerine her zaman omuz genişliği mesafeni koru."
    ],
    "quit_reasons": [
      {
        "reason": "Atılma ve düşme korkusunun derslerde gerginlik yaratması",
        "solution": "Eğitmeninle konuşup ilk iki hafta sadece yumuşak çömelme ve yan yuvarlanma pratikleriyle devam et."
      },
      {
        "reason": "Antrenman sonrası boyun ve parmak eklemlerinde yorgunluk hissetmek",
        "solution": "Randori (serbest çalışma) yerine ilk ay sadece teknik tekrar (uchi-komi) yap."
      },
      {
        "reason": "Yetişkin başlangıç grubunda kendini yaşça geride hissetmek",
        "solution": "Kulüpteki diğer yeni başlayan yetişkinlerle eşleşip kendi temponda ilerle."
      }
    ]
  },
  "karate": {
    "shortDescription": "Keskin duruşlar, bloklar ve düz vuruşları nefes kontrolüyle birleştirerek bedenini tek bir çizgide hizalarsın. Kata formlarını tekrar ettikçe zihinsel odaklanman ve vücut hakimiyetin belirgin biçimde keskinleşir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.25,
      "physical_movement": 0.95,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 1600,
      "starter_kit": [
        {
          "item": "Karate dojo aylık başlangıç üyeliği",
          "is_mandatory": true,
          "approx_cost": 1600,
          "note": "Temel duruş ve blok açılarını doğru öğrenmek için hoca gözetiminde çalışman gerekir."
        },
        {
          "item": "Pamuklu hafif karategi ve beyaz kuşak",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Hareket özgürlüğü sunan hafif kumaşlı başlangıç karate kıyafetidir."
        },
        {
          "item": "Köpük el koruyucu ve dişlik",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "İlerleyen aylarda eşli kumite çalışmalarına geçtiğinde gerekli olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Zenkutsu-dachi İleri Duruş ve Düz Yumruk (Choku-zuki)",
      "duration_minutes": 20,
      "materials_needed": "Düz kaymaz zemin, ayna ve rahat spor kıyafeti",
      "home_alternative": "Dojoya gitmeden önce evde aynanın karşısında çoraplarını çıkararak ayak açını ve omurga dikliğini kontrol edebilirsin.",
      "steps": [
        "Ayakların paralel ve omuz genişliğinde açıp iki elini yumruk yaparak belinin yanına (hikite) çek.",
        "Sol ayağını bir buçuk omuz boyu öne atıp ön dizini bük, arka bacağını gergin ve topuğu yerde tut (zenkutsu-dachi).",
        "Gövdeni yere dik tutup sol kolunu öne uzat, sağ yumruğunu avuç içi yukarı bakacak şekilde belinde hazır tut.",
        "Nefes vererek sağ yumruğunu ileri doğru çevirip uzatırken aynı anda sol kolunu hızla beline geri çek.",
        "Bu değişimi önce 10 kez yavaş formda, ardından 10 kez keskin ve kısa kime duruşuyla tekrarla."
      ],
      "success_criterion": "Yumruk değişimi sırasında omuzlarının yukarı kalkmaması ve arka topuğunun yerden kesilmemesi.",
      "expected_outcome": "Karatede kalça, bel ve kol koordinasyonunun nasıl tek bir güç hattı oluşturduğunu hissedersin.",
      "safety_note": "Yumruğu ileri uzatırken dirseğini sonuna kadar sertçe kilitleme; eklemi korumak için milimetrik bir esneklik payı bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Doğru Yumruk ve Temel Duruş",
        "goal": "Zenkutsu-dachi ve yumruk sıkma tekniğini kavramak",
        "duration_minutes": 25,
        "activity": "Ayna karşısında 10 dakika duruş dengesi ve belden düz yumruk (choku-zuki) çalış."
      },
      {
        "day": 2,
        "title": "Üç Temel Blok",
        "goal": "Age-uke, soto-uke ve gedan-barai bloklarını öğrenmek",
        "duration_minutes": 20,
        "activity": "Dojo dersinde sabit duruşta üst, orta ve alt seviye savunma bloklarını tekrar et."
      },
      {
        "day": 3,
        "title": "İleri Yürüyüş Adımı",
        "goal": "Duruştan düşmeden öne adım atabilmek",
        "duration_minutes": 20,
        "activity": "Evin koridorunda yarım ay çizerek 5 adım ileri ve 5 adım geri duruş geçişi yap."
      },
      {
        "day": 4,
        "title": "İlk Ön Tekme (Mae-geri)",
        "goal": "Diz çekip topuk değil ayak tabanı önüyle itmek",
        "duration_minutes": 20,
        "activity": "Duvara hafifçe dokunarak 15 sağ, 15 sol yavaş ve kontrollü ön tekme kaldır."
      },
      {
        "day": 5,
        "title": "İlk Kata Haritası",
        "goal": "Taikyoku Shodan kata dizilimini zihinde kurmak",
        "duration_minutes": 15,
        "activity": "İlk temel kata videosunu izleyip dönüş yönlerini kağıda H harfi şeklinde çiz."
      },
      {
        "day": 6,
        "title": "Kihon Kombinasyonu",
        "goal": "Adımlı blok ve karşı yumruğu birleştirmek",
        "duration_minutes": 35,
        "activity": "Kulüp dersinde grup eşliğinde komutla blok-yumruk kombinasyonları uygula."
      },
      {
        "day": 7,
        "title": "İlk Kata Tekrarı",
        "goal": "20 hareketlik temel katayı baştan sona bitirmek",
        "duration_minutes": 35,
        "activity": "Taikyoku Shodan katasını nefes ve duruşlara dikkat ederek 3 kez baştan sona uygula."
      }
    ],
    "learning_resources": [
      {
        "title": "Karate temel duruş ve blok teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=karate+temel+durus+blok+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Karate beginner basics zenkutsu dachi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=karate+beginner+basics+zenkutsu+dachi",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Adım atarken başının yukarı aşağı zıplaması yerine tüm geçiş boyunca aynı göz hizasını koru.",
      "Vuruş esnasında omuzlarını kulaklarına doğru kaldırmak yerine omuzlarını her an gevşek ve aşağıda tut.",
      "Sadece kolunu ileri uzatmak yerine karşı elini mutlaka güçlü biçimde beline geri çek."
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli temel duruş (kihon) çalışmanın tekdüze gelmesi",
        "solution": "Her hafta küçük bir kata dizisi öğrenerek öğrendiğin teknikleri akış içine yerleştir."
      },
      {
        "reason": "Üst bacak ve kalça esnekliğinin yetmediğini düşünmek",
        "solution": "Yüksek tekme atmaya zorlama; bel hizası temiz tekmelerin zamanla yükseleceğini bil."
      },
      {
        "reason": "Grup içinde kurallar ve geleneklerin katı gelmesi",
        "solution": "Selamlama ve sessizlik ritüellerini zihni derse hazırlayan pratik bir odak aracı olarak gör."
      }
    ]
  },
  "tekvando": {
    "shortDescription": "Dinamik ayak oyunları ve yüksek tekmelerle esnekliğini, patlayıcı hızını ve tek ayak üzerindeki dengeni geliştirirsin. Poomsae formlarından ellik vuruşlarına uzanan akış içinde her antrenmanda daha çevik hissedersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.3,
      "physical_movement": 1.0,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.25,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 1500,
      "starter_kit": [
        {
          "item": "Tekvando salonu aylık başlangıç üyeliği",
          "is_mandatory": true,
          "approx_cost": 1500,
          "note": "Ellik ve minder eşliğinde esneme ile temel tekme mekaniğini öğrenmeni sağlar."
        },
        {
          "item": "V-yaka dobok kıyafeti ve beyaz kuşak",
          "is_mandatory": true,
          "approx_cost": 900,
          "note": "Tekme atarken kalça açılımını kısıtlamayan hafif ve nefes alan tekvando üniformasıdır."
        },
        {
          "item": "Tekme raketi (çift taraflı ellik)",
          "is_mandatory": false,
          "approx_cost": 400,
          "note": "Evde bir arkadaşınla veya duvar yanında isabet ve hız çalışmak için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Destek Ayağı Pivotlu Ön ve Yan Döner Tekme (Dollyo Chagi)",
      "duration_minutes": 20,
      "materials_needed": "Kaymaz zemin veya tatami, destek için sandalye veya duvar",
      "home_alternative": "Salona gitmeden evde bir sandalyenin arkalığına tek elinle hafifçe tutunup destek ayağını döndürme ve diz çekme alıştırması yapabilirsin.",
      "steps": [
        "Kalça ve arka bacak kaslarını 4 dakika dinamik bacak sallama hareketleriyle ısıt.",
        "Bir duvarın yanında dövüş gardı (ap-kubi) alarak ellerini çene hizasında tut.",
        "Arka dizini göğsüne doğru dikey çek (chamber) ve yerdeki ayağının parmak ucu üzerinde topuğunu 180 derece çevir.",
        "Kalçanı yana döndürerek ayak üstüyle bel hizasında hayali bir hedefe kontrollü dokunuş yap.",
        "Bacağını savurmadan tekrar diz hizasına toplayıp başlangıç gardına geri bas ve her bacakla 8 tekrar yap."
      ],
      "success_criterion": "Her tekme sonrasında dengeni kaybetmeden gard pozisyonuna yumuşakça geri inebilmen.",
      "expected_outcome": "Yüksek tekmenin bacak gücünden çok kalça dönüşü ve destek ayağı pivotundan geldiğini keşfedersin.",
      "safety_note": "Soğuk kasla kesinlikle yüksek tekme atmaya veya tam bacak açmaya zorlama; ağrı değil sadece hafif gerilme hisset."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dövüş Gardı ve Sekme",
        "goal": "Ayak parmak uçlarında hafif ve ritmik kalmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "İlk salona girişte gard duruşu, yön değiştirme ve ön tekme (ap-chagi) çalış."
      },
      {
        "day": 2,
        "title": "Kalça ve Hamstring Esnetme",
        "goal": "Tekme yüksekliği için güvenli hareket açıklığı açmak",
        "duration_minutes": 20,
        "activity": "Evde kelebek oturuşu, oturarak öne uzanma ve duvar destekli yavaş diz çekme yap."
      },
      {
        "day": 3,
        "title": "Dollyo Chagi Mekaniği",
        "goal": "Pivot ve kalça çevirmeyi senkronize etmek",
        "duration_minutes": 30,
        "activity": "Salon dersinde elliğe veya yastığa orta seviyede döner tekme vuruşları uygula."
      },
      {
        "day": 4,
        "title": "Tek Ayak Dengesi",
        "goal": "Chamber pozisyonunda 5 saniye sabit kalabilmek",
        "duration_minutes": 15,
        "activity": "Duvar desteğini bırakıp her iki bacakla diz çekili halde 5'er saniye denge tut."
      },
      {
        "day": 5,
        "title": "Poomsae Giriş",
        "goal": "İlk temel form (Taegeuk 1) mantığını tanımak",
        "duration_minutes": 15,
        "activity": "Taegeuk Il Jang hareket sırasını ve yürüme duruşunu videodan incele."
      },
      {
        "day": 6,
        "title": "Ellik Çift Kombinasyon",
        "goal": "İki tekmeyi yere basmadan veya hızlı adımla bağlamak",
        "duration_minutes": 35,
        "activity": "Antrenmanda sağ-sol ardışık ellik tekmeleriyle nefes ve hız temposu yakala."
      },
      {
        "day": 7,
        "title": "Hafta Sonu Tekme Değerlendirmesi",
        "goal": "Duruş, pivot ve esnemeyi bir arada test etmek",
        "duration_minutes": 35,
        "activity": "Isınma sonrası 20 temiz ap-chagi ve 20 temiz dollyo-chagi tekrarı ile haftayı kapat."
      }
    ],
    "learning_resources": [
      {
        "title": "Tekvando temel tekmeler ap chagi dollyo chagi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=tekvando+temel+tekmeler+dollyo+chagi",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Taekwondo beginner roundhouse kick pivot — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=taekwondo+beginner+roundhouse+kick+pivot",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tekme atarken üst gövdeni aşırı geriye yatırmak yerine karın kaslarını sıkıp dengeni merkezde tut.",
      "Ayak parmakların gerginken elliğe parmak ucuyla vurup incitmek yerine ayak üstüyle temas kur.",
      "Tekme atarken nefesini tutup yüzünü sıkmak yerine her vuruşta kısa bir nefes veya kihap ver."
    ],
    "quit_reasons": [
      {
        "reason": "Yetişkinlikte bacakların hiç açılmayacağını düşünmek",
        "solution": "Esnekliğin düzenli 10 dakikalık antrenman sonu esnemesiyle haftalar içinde kademeli arttığını takip et."
      },
      {
        "reason": "Tempolu kardiyo ısınmalarında çabuk nefes nefese kalmak",
        "solution": "İlk iki hafta sekme temposunu kendi kondisyonuna göre biraz düşürüp dinlenme aralarını değerlendir."
      },
      {
        "reason": "Ayak üstünde hafif morluklar veya hassasiyet oluşması",
        "solution": "Sert torba yerine yumuşak raket ellikle çalış ve vuruş sonrası soğuk uygulama yap."
      }
    ]
  },
  "gures": {
    "shortDescription": "Tüm vücut gücünü, kaldıraç bilgisini ve rakibin ağırlık merkezini okuma sezgini aynı anda çalıştırırsın. Minder üzerindeki her saniye seni hem fiziksel dayanıklılığa hem de anlık stratejik hamlelere taşır.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.3,
      "physical_movement": 1.0,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.15,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 1500,
      "starter_kit": [
        {
          "item": "Güreş kulübü aylık yetişkin antrenman aidatı",
          "is_mandatory": true,
          "approx_cost": 1500,
          "note": "Mindere çıkış, eşli teknik öğrenme ve güvenli koçluk için kulüp kaydı şarttır."
        },
        {
          "item": "Kaymaz ince tabanlı güreş ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 1900,
          "note": "İlk derslere çorapsız veya temiz bez ayakkabıyla başlayabilir, devam edince güreş ayakkabısı alabilirsin."
        },
        {
          "item": "Dizlik ve kulak koruyucu",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Dalış (shoot) çalışmalarında diz kapağını ve sürtünmeye karşı kulaklarını korur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Güreş Duruşu (Stance), Seviye Değiştirme ve Sprawl",
      "duration_minutes": 20,
      "materials_needed": "Güreş minderi veya kalın egzersiz matı, cepsiz şort ve tişört",
      "home_alternative": "Salona gitmeden evde kalın bir mat veya halı üzerinde sadece güreş gardı duruşu ve seviye düşürme alıştırması yapabilirsin.",
      "steps": [
        "Omuz, kalça ve bileklerini 4 dakika dairesel hareketlerle ısıt.",
        "Ayakların omuz genişliğinde, dizlerin bükük, kalçan geride ve dirseklerin gövdene yapışık temel güreş duruşuna (stance) geç.",
        "Sırtını kamburlaştırmadan sadece dizlerini bükerek göz hizanı rakibin kalça seviyesine indir (level change) ve geri kalk.",
        "Hayali bir bacak dalışına karşı ayaklarını hızla geriye fırlatıp kalçanı yere yaklaştırarak savunma (sprawl) yap.",
        "Ayağa kalkıp duruş içinde sağa ve sola çaprazlanmayan yan adımlarla 5 kez hareket tekrarı yap."
      ],
      "success_criterion": "Seviye değiştirirken sırtının düz kalması ve sprawl sonrası hızla yeniden gard pozisyonuna dönebilmen.",
      "expected_outcome": "Güreşin ham kuvvetten önce doğru duruş, alçak ağırlık merkezi ve ani savunma refleksi işi olduğunu görürsün.",
      "safety_note": "Yeni başlarken boyun üzerine tam köprü kurmaya çalışma; mutlaka antrenörün gözetiminde kademeli boyun güçlendirmesi yap."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Minder Isınması",
        "goal": "Temel stance duruşunu ve güvenli düşüşü kavramak",
        "duration_minutes": 35,
        "activity": "Kulüp dersinde ısınma koşusu, yan yuvarlanmalar ve temel duruş çalışması yap."
      },
      {
        "day": 2,
        "title": "Kalça Hareketliliği ve Plank",
        "goal": "Alçak duruşta bacak yanmasını azaltmak",
        "duration_minutes": 20,
        "activity": "Evde 3 set 45 saniye duvarda oturma (wall sit) ve kalça esnetme uygula."
      },
      {
        "day": 3,
        "title": "Sprawl ve Savunma",
        "goal": "Bacak dalışına karşı kalça bastırmayı oturtmak",
        "duration_minutes": 35,
        "activity": "Partnerle yavaş tempoda seviye değiştirme ve sprawl savunması tekrar et."
      },
      {
        "day": 4,
        "title": "Temel Tutuş İzleme",
        "goal": "Underhook ve kol çekişi (arm drag) açısını görmek",
        "duration_minutes": 20,
        "activity": "Serbest stil güreş temel el tutuşları ve rakip yönlendirme videoları izle."
      },
      {
        "day": 5,
        "title": "Ayakta Pozisyon Mücadelesi",
        "goal": "Darbe olmadan sadece el ve iç kol kontrolü sağlamak",
        "duration_minutes": 40,
        "activity": "Antrenmanda partnerle 2 dakikalık hafif tempolu el tutuşu (hand fighting) turları yap."
      },
      {
        "day": 6,
        "title": "Toparlanma ve Esneme",
        "goal": "Omuz, sırt ve bel kaslarını rahatlatmak",
        "duration_minutes": 25,
        "activity": "Hafif yürüyüş ardından sırt, arka bacak ve bilek esneme rutini uygula."
      },
      {
        "day": 7,
        "title": "İlk Tek Bacak Dalış Girişi",
        "goal": "Adım, seviye değişimi ve baş pozisyonunu birleştirmek",
        "duration_minutes": 40,
        "activity": "Partnerin direnç vermediği kontrollü ortamda 15 kez temiz single-leg girişi çalış."
      }
    ],
    "learning_resources": [
      {
        "title": "Güreş temel duruş ve teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=gures+temel+durus+ve+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Wrestling beginner stance level change sprawl — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=wrestling+beginner+stance+level+change+sprawl",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Rakibe uzanırken bacakların yerine belinden öne eğilmek; her zaman dizlerini kırarak alçal.",
      "Duruş sırasında dirseklerini yanlara açıp koltuk altını açık bırakmak yerine dirseklerini gövdene yakın tut.",
      "Güreşirken kafanı öne eğip yere bakmak yerine başını yukarıda tutup rakibin göğsünü takip et."
    ],
    "quit_reasons": [
      {
        "reason": "Kondisyonun ilk 10 dakikada tamamen bitmesi",
        "solution": "İlk iki hafta canlı müsabaka (live sparring) yerine sadece teknik tekrar yap ve nefesini düzenle."
      },
      {
        "reason": "Minder yanığı ve eklem hassasiyeti yaşamak",
        "solution": "Uzun tayt veya kompresyon tişört giyerek sürtünmeyi azalt ve tırnaklarını her ders öncesi kontrol et."
      },
      {
        "reason": "Yeni başlayan biri olarak tecrübeli partnerlere karşı sürekli altta kalmak",
        "solution": "Başarını skorla değil, o derste kaç kez doğru gard duruşuna dönebildiğinle ölç."
      }
    ]
  },
  "capoeira": {
    "shortDescription": "Dövüş sanatını dans, akrobasi ve Brezilya ritimleriyle buluşturan bu akışta rakibinle temas etmeden hareketli bir diyalog kurarsın. Ginga adımıyla sürekli ritimde kalırken hem esnekliğini hem de yaratıcılığını ortaya çıkarırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.65,
      "creativity": 0.8,
      "physical_movement": 0.95,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 1700,
      "starter_kit": [
        {
          "item": "Capoeira grup dersi ilk ay katılım ücreti",
          "is_mandatory": true,
          "approx_cost": 1700,
          "note": "Roda çemberinde müzikle birlikte hareket ve savunma diyaloglarını öğrenmeni sağlar."
        },
        {
          "item": "Rahat beyaz abada pantolon ve spor tişört",
          "is_mandatory": false,
          "approx_cost": 750,
          "note": "İlk derslere esnek bir eşofmanla katılıp devam ettiğinde geleneksel pantolona geçebilirsin."
        },
        {
          "item": "Başlangıç için pandeiro veya berimbau enstrümanı",
          "is_mandatory": false,
          "approx_cost": 1100,
          "note": "Derslerin müzik ve şarkı kısmında ritim tutmaya başladığında kendi enstrümanını edinebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Temel Ginga Ritmi ve Cocorinha Çömelme Savunması",
      "duration_minutes": 20,
      "materials_needed": "Düz kaymaz zemin, çıplak ayak veya spor ayakkabı ve ritmik müzik",
      "home_alternative": "Salona gitmeden önce evde kulaklıkla berimbau ritmi açıp ayna karşısında ginga ve çömelme geçişini çalışabilirsin.",
      "steps": [
        "Ayakların omuz genişliğinde paralel dur ve dizlerini hafifçe kırarak yaylan.",
        "Sağ ayağını arkaya doğru adım atarken sağ kolunu dirsekten kırıp göz hizana koruma olarak getir.",
        "Tekrar paralel duruşa dönüp bu kez sol ayağını geriye alırken sol kolunu yüzünün önüne kaldır.",
        "Bu üçgen adımı (ginga) 1 dakika boyunca akıcı biçimde tekrarlayarak ritmi yakala.",
        "Ginga ortasında dizlerini büküp topukların yerde kalarak yere çömel (cocorinha) ve bir kolunla başının üstünü koru."
      ],
      "success_criterion": "Ginga adımını saymadan, üst gövdeni dik tutarak savunma çömelmesine akıcı biçimde inip tekrar kalkabilmen.",
      "expected_outcome": "Capoeira'nın sabit bir duruş değil, sürekli akan ritmik bir denge oyunu olduğunu bedeninle hissedersin.",
      "safety_note": "Çömelme hareketlerinde dizlerin içe dönmemesine dikkat et ve el bileklerini yere koyacağın hareketlerden önce mutlaka ısın."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ginga ve Ritim",
        "goal": "Temel üçgen ginga adımını müzikle eşleştirmek",
        "duration_minutes": 25,
        "activity": "İlk grup dersinde veya evde berimbau ritmi eşliğinde 15 dakika kesintisiz ginga yap."
      },
      {
        "day": 2,
        "title": "Savunma Çömelmeleri",
        "goal": "Cocorinha ve esquiva lateral kaçışlarını öğrenmek",
        "duration_minutes": 15,
        "activity": "Evde aynanın önünde ginga içinden sağa ve sola eğilerek kaçış hareketleri çalış."
      },
      {
        "day": 3,
        "title": "İlk Dairesel Tekme (Meia-lua)",
        "goal": "Esnekliği zorlamadan meia-lua de frente tekmesini atmak",
        "duration_minutes": 25,
        "activity": "Salonda partnerin başının yanından dairesel yarım ay tekmesi ve savunma diyaloğu uygula."
      },
      {
        "day": 4,
        "title": "Aú (Yan Tekerlek) Hazırlığı",
        "goal": "El bileği ve omuz yükünü tanımak",
        "duration_minutes": 15,
        "activity": "Evde düşük seviyede elleri yere koyup ayakları bir yandan diğer yana sıçratma pratiği yap."
      },
      {
        "day": 5,
        "title": "Roda Çemberi ve Müzik",
        "goal": "Berimbau ritimlerini ve temel nakaratları tanımak",
        "duration_minutes": 15,
        "activity": "Capoeira roda videoları izleyip alkış temposunu ve temel Portekizce nakaratı tekrar et."
      },
      {
        "day": 6,
        "title": "Eşli Akış Oyunu",
        "goal": "Tekme ve kaçışı birbirine cevap olarak bağlamak",
        "duration_minutes": 15,
        "activity": "Öğrendiğin ginga-meia lua-cocorinha üçlüsünü kesintisiz akış halinde 10 tur uygula."
      },
      {
        "day": 7,
        "title": "İlk Roda Deneyimi",
        "goal": "Çember içinde 30 saniyelik oyun çıkarmak",
        "duration_minutes": 20,
        "activity": "Hafta sonu dersinde arkadaşlarınla roda çemberine girip sade ve akıcı bir oyun oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Capoeira başlangıç ginga ve temel hareketler — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=capoeira+baslangic+ginga+temel+hareketler",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Capoeira beginner ginga and esquiva tutorial — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=capoeira+beginner+ginga+esquiva+tutorial",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çömelirken veya kaçış yaparken gözünü yerden yana çevirmek yerine göz temasını hep partnerinde tut.",
      "Ginga sırasında ayakları tek bir çizgi üstüne koyup dengeni kaybetmek yerine omuz genişliğini koru.",
      "Akrobasi hareketlerine hemen atlayıp temel ginga akışını atlamak yerine önce ritmini sağlamlaştır."
    ],
    "quit_reasons": [
      {
        "reason": "Amuda kalkma veya takla atma zorunluluğu olduğunu sanıp gözünün korkması",
        "solution": "Capoeira'nın yüzde sekseninin yerde akan ginga, kaçış ve basit tekmelerden oluştuğunu hatırla."
      },
      {
        "reason": "Çıplak ayakla çalışırken ayak tabanlarının su toplaması",
        "solution": "İlk iki hafta deri hassasiyeti geçene kadar ince tabanlı salon ayakkabısı veya spor bandı kullan."
      },
      {
        "reason": "Roda çemberinin ortasına çıkmaktan çekinmek",
        "solution": "İlk birkaç hafta sadece kenarda alkışlayıp ritme eşlik ederek ortama ısın, hazır olunca 20 saniyelik kısa turlarla gir."
      }
    ]
  },
  "aikido": {
    "shortDescription": "Saldırıya güçle çarpışmak yerine gelen enerjiyi dairesel hareketlerle yönlendirip denge bozmayı öğrenirsin. Rekabetten uzak atmosferiyle hem zihnini sakinleştirir hem de beden farkındalığını artırırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.3,
      "physical_movement": 0.85,
      "discovery_curation": 0.2,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 1650,
      "starter_kit": [
        {
          "item": "Aikido dojo aylık temel eğitim ücreti",
          "is_mandatory": true,
          "approx_cost": 1650,
          "note": "Eşli dairesel yönlendirme ve güvenli yuvarlanma dersleri için dojoya katılım gerekir."
        },
        {
          "item": "Pamuklu keikogi antrenman kıyafeti",
          "is_mandatory": false,
          "approx_cost": 1100,
          "note": "İlk birkaç derse eşofmanla çıkıp devam ettiğinde beyaz keikogi alabilirsin."
        },
        {
          "item": "Ahşap bokken ve jo talim sopası",
          "is_mandatory": false,
          "approx_cost": 850,
          "note": "Silahlı temel kesiş (suburi) çalışmalarına geçtiğinde hizalamayı kavramana yardım eder."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tenkan Dönüşü ve Oturarak Öne Yuvarlanma (Mae Ukemi)",
      "duration_minutes": 20,
      "materials_needed": "Tatami minderi veya kalın yoga matı, rahat kıyafet",
      "home_alternative": "Evde kalın bir mat veya halı üzerinde sadece ayakta tenkan dönüşü ve çökerek el çemberi oluşturma provası yapabilirsin.",
      "steps": [
        "Ayakların biri önde diğeri arkada T açısına yakın hanmi duruşunu al ve merkezini rahat bırak.",
        "Ön ayağının parmak ucu üzerinde pivot yaparak arka ayağını 180 derece yarım daire şeklinde arkaya çevir (tenkan).",
        "Bu dönüş sırasında iki elini göbek hizanda (tegatana) tutarak omuzlarının gevşek kaldığını kontrol et.",
        "Minderin üzerine bir dizin yerde diğeri dik olacak şekilde çök ve öndeki kolunla önüne kırılmaz bir daire çiz.",
        "Başını yana doğru hafifçe çevirip kolunun dış kenarından başlayarak sırtının çapraz hattından yumuşakça öne yuvarlan."
      ],
      "success_criterion": "Dönüş sırasında dengenin bozulmaması ve yuvarlanırken sırtının yere küt diye çarpmadan akıcı geçmesi.",
      "expected_outcome": "Aikido'nun güç savaşı yerine açı değiştirme ve dairesel akış üzerine kurulu olduğunu ilk anda deneyimlersin.",
      "safety_note": "Öne yuvarlanmada dirseğini yere batırma; kolunu daire şeklinde sert olmayan ama formunu koruyan bir yay gibi tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Hanmi Duruşu ve Bilek Esnetme",
        "goal": "Aikido'nun temel ayakta duruşunu ve selamını öğrenmek",
        "duration_minutes": 20,
        "activity": "İlk derste nikyo/ikkyo bilek ısınmalarını ve hanmi ayak pozisyonunu uygula."
      },
      {
        "day": 2,
        "title": "Tenkan ve Irimi Adımları",
        "goal": "Saldırı hattından çıkma adımlarını otomatikleştirmek",
        "duration_minutes": 15,
        "activity": "Evde düz bir halı kenarını referans alıp 10 sağ, 10 sol tenkan dönüşü çalış."
      },
      {
        "day": 3,
        "title": "Düşükten Öne Yuvarlanma",
        "goal": "Mae ukemi korkusunu güvenli biçimde yenmek",
        "duration_minutes": 25,
        "activity": "Dojo minderinde oturarak ve çömelerek her iki omuzdan 6'şar yuvarlanma yap."
      },
      {
        "day": 4,
        "title": "Merkez ve Nefes Farkındalığı",
        "goal": "Omuz gerginliğini bırakıp hara merkezini hissetmek",
        "duration_minutes": 15,
        "activity": "Aikido temel nefes ve bükülmeyen kol (unbendable arm) egzersizlerini videodan incele."
      },
      {
        "day": 5,
        "title": "İlk Teknik: Ikkyo",
        "goal": "Partnerin kolunu dairesel kaldırıp indirmeyi denemek",
        "duration_minutes": 25,
        "activity": "Dojoda partnerle shomen-uchi ikkyo tekniğini yavaş ve kesintisiz akışta uygula."
      },
      {
        "day": 6,
        "title": "Geriye Yuvarlanma (Ushiro)",
        "goal": "Geriye doğru zarifçe yuvarlanıp ayağa kalkmak",
        "duration_minutes": 10,
        "activity": "Kalın mat üzerinde oturur pozisyondan omuz üstü geriye yuvarlanma provası yap."
      },
      {
        "day": 7,
        "title": "Ikkyo ve Tenkan Akışı",
        "goal": "Hem uygulayan (tori) hem düşen (uke) rolünü deneyimlemek",
        "duration_minutes": 20,
        "activity": "Partnerle sırayla 5'er kez tenkan yönlendirmeli temel teknik uygula."
      }
    ],
    "learning_resources": [
      {
        "title": "Aikido temel duruş hanmi ve ukemi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=aikido+temel+durus+hanmi+ukemi",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Aikido beginner tenkan and mae ukemi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=aikido+beginner+tenkan+mae+ukemi",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kol kasıyla partneri çekmeye çalışmak yerine kendi vücut ağırlığını ve adımlarını hareket ettir.",
      "Yuvarlanırken çeneni kaldırıp ileri bakmaya devam etmek yerine başını yana çevirip göbeğine bak.",
      "Partnerin kolunu çok erken bırakıp bağlantıyı koparmak yerine hareket bitene kadar hafif teması koru."
    ],
    "quit_reasons": [
      {
        "reason": "Teknikleri hemen kavrayamayıp akıcı hissedememek",
        "solution": "Aikido'nun kas hafızası gerektirdiğini bil ve ilk ay sadece ayak adımlarına (ashisabaki) odaklan."
      },
      {
        "reason": "Yuvarlanma sırasında baş dönmesi yaşamak",
        "solution": "Bir seferde art arda en fazla 3 yuvarlanma yapıp ayağa kalktıktan sonra 10 saniye nefeslen."
      },
      {
        "reason": "Mücadele veya sert darbe olmadığı için yavaş hissetmek",
        "solution": "Farklı hızlardaki kıdemli partnerlerle eşleşerek zamanlama ve mesafe (ma-ai) hassasiyetini test et."
      }
    ]
  },
  "kendo": {
    "shortDescription": "Bambu kılıç shinai ile sesli kiai eşliğinde tek bir anlık vuruşa tüm zihnini ve duruşunu odaklarsın. Geleneksel kılıç disiplinini yüksek tempolu ayak oyunlarıyla birleştirerek kararlılığını ve reflekslerini keskinleştirirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.9,
      "creativity": 0.2,
      "physical_movement": 0.9,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.2,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 1800,
      "starter_kit": [
        {
          "item": "Kendo kulübü başlangıç dönemi aylık üyeliği",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "İlk aylarda zırhsız (bogu olmadan) temel ayak ve kesme mekaniği grup içinde öğretilir."
        },
        {
          "item": "39 numara bambu shinai ve koruyucu kılıf",
          "is_mandatory": true,
          "approx_cost": 1350,
          "note": "Yetişkinler için standart boy bambu talim kılıcıdır; kulüp başlangıçta ödünç de verebilir."
        },
        {
          "item": "Kendo gi ve hakama kıyafet seti",
          "is_mandatory": false,
          "approx_cost": 2800,
          "note": "İlk 1-2 ay eşofmanla çalışabilir, ardından geleneksel lacivert kıyafete geçebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Chudan-no-kamae Gardı ve Düz Baş Kesişi (Joge-buri)",
      "duration_minutes": 20,
      "materials_needed": "Bambu shinai (veya evde hafif oklava/süpürge sapı), yüksek tavanlı boş alan",
      "home_alternative": "Shinai yoksa evde tavan avizelerinden uzak durarak bir oklava ya da kısa sopa ile sadece kol kaldırma ve sol el tutuşunu çalışabilirsin.",
      "steps": [
        "Çıplak ayakla sol ayağını yarım adım geride, sağ ayağını önde ve ikisini de paralel tutarak chudan duruşuna geç.",
        "Sol elini kılıcın en alt ucuna serçe parmağın yarı taşacak biçimde yerleştir, sağ elini ise koruyucu diskin hemen altına gevşekçe koy.",
        "Kılıcın ucunu hayali rakibin boğaz hizasına doğrultup omuzlarını aşağı bırak.",
        "İki kolunla kılıcı başının üzerine 45 derece arkaya kaldırıp nefes vererek göz hizasına kadar düz indir (suburi).",
        "Sol elinin göbek hizasında durmasına dikkat ederek 20 yavaş ve dikey kesme tekrarı yap."
      ],
      "success_criterion": "Kılıcın yanlara sapmadan tam dikey inmesi ve sağ elinin sol elden daha gevşek kalması.",
      "expected_outcome": "Kendo'nun kol gücünden ziyade sol el merkezli hizalama ve tüm vücut senkronizasyonu olduğunu kavrarsın.",
      "safety_note": "Evde pratik yaparken mutlaka tavan yüksekliğini kontrol et; kılıcı asla avize veya duvar yakınında savurma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Kılıç Tutuşu",
        "goal": "Chudan duruşunu ve sol-sağ el görev dağılımını oturtmak",
        "duration_minutes": 25,
        "activity": "Kulüpte veya evde doğru parmak kavrayışı ve selamlama adabını uygula."
      },
      {
        "day": 2,
        "title": "Suriashi Ayak Kaydırma",
        "goal": "Ayakları çaprazlamadan ileri geri kayarak hareket etmek",
        "duration_minutes": 20,
        "activity": "Çıplak ayakla 10 dakika ileri-geri ayak sürüyerek (okuri-ashi) koridor boyunca yürü."
      },
      {
        "day": 3,
        "title": "Joge-buri ve Shomen-uchi",
        "goal": "Dikey baş kesişini doğru duruş yüksekliğiyle birleştirmek",
        "duration_minutes": 30,
        "activity": "Antrenmanda grup eşliğinde 50 tekrar yavaş dikey suburi çalış."
      },
      {
        "day": 4,
        "title": "Kendo Mantığı ve Kiai",
        "goal": "Ki-Ken-Tai-Ichi (ruh, kılıç, beden birliği) kavramını tanımak",
        "duration_minutes": 15,
        "activity": "Başlangıç kendo ayak-el senkronizasyonu videoları izleyip nefes zamanlamasını gözlemle."
      },
      {
        "day": 5,
        "title": "Adımlı Tek Kesiş (Men)",
        "goal": "Sağ ayak basışı ile kılıç vuruşunu aynı ana denk getirmek",
        "duration_minutes": 30,
        "activity": "Kulüp dersinde ileri adım atarak boşluğa veya kıdemli sporcunun shinai'sine men vuruşu dene."
      },
      {
        "day": 6,
        "title": "Sol Aşil ve Ön Kol Bakımı",
        "goal": "Kendo'ya özel yük binen kasları rahatlatmak",
        "duration_minutes": 15,
        "activity": "Sol baldır/aşil esnetmesi yap ve bileklerini sıcak suyla dinlendir."
      },
      {
        "day": 7,
        "title": "100 Suburi Hedefi",
        "goal": "Duruşunu bozmadan ritmik kesme serisi tamamlamak",
        "duration_minutes": 30,
        "activity": "25'erli 4 set halinde toplam 100 temiz suburi kesme pratiğiyle haftayı bitir."
      }
    ],
    "learning_resources": [
      {
        "title": "Kendo başlangıç suburi ve ayak teknikleri — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=kendo+baslangic+suburi+ayak+teknikleri",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Kendo beginner basics chudan suriashi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=kendo+beginner+basics+chudan+suriashi",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Vuruş yaparken kılıcı çekiç gibi bilekten aşağı kırmak yerine kolları öne doğru uzatıp son anda bilekleri sık.",
      "Sağ ayağınla adım attıktan sonra sol ayağını geride unutmak yerine sol ayağını anında sağın arkasına çek.",
      "Sol elini kılıcın ortasına kaydırmak yerine her zaman kabzanın en ucuna sabitle."
    ],
    "quit_reasons": [
      {
        "reason": "İlk aylarda zırh (bogu) giymeden sadece temel adım ve suburi yapmaktan sıkılmak",
        "solution": "Zırhlı dönemde sakatlanmamak için bu dönemin zorunlu motor hafıza inşası olduğunu bil ve her gün vuruş keskinliğini takip et."
      },
      {
        "reason": "Sol ayak tabanı veya aşil tendonunda sertlik hissetmek",
        "solution": "Ders öncesi baldır esnetmesine ekstra 5 dakika ayır ve parkede topuğunu aşırı yükseğe kaldırma."
      },
      {
        "reason": "Kiai bağırışı yaparken kendini tuhaf hissetmek",
        "solution": "Grup içinde sesini yükseltmeye başla; herkes aynı anda bağırdığı için birkaç derste doğal nefes refleksine dönüşür."
      }
    ]
  },
  "denge-tahtasi-rola-bola": {
    "shortDescription": "Silindir bir rulonun üzerindeki ahşap tahtada ayaklarınla sürekli mikro düzeltmeler yaparak merkez kaslarını ve reflekslerini ateşlersin. Evinin salonunda sadece birkaç dakikada sörf ve kaykay dengesine benzer heyecanlı bir oyun alanı kurarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.35,
      "physical_movement": 0.85,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ahşap denge tahtası ve sert silindir rulo seti",
          "is_mandatory": true,
          "approx_cost": 1450,
          "note": "Altında kayma durdurucu stoperleri olan başlangıç dostu setler en güvenli tercihtir."
        },
        {
          "item": "İnce dokuma halı veya kauçuk zemin matı",
          "is_mandatory": false,
          "approx_cost": 380,
          "note": "Silindirin parkede çok hızlı kaymasını yavaşlatır ve alt kata giden sesi azaltır."
        },
        {
          "item": "Bilek ve diz koruyucu set",
          "is_mandatory": false,
          "approx_cost": 420,
          "note": "Tahtayı serbest alanda sürerken düşüş güvenini artırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Duvar Destekli Çıkış ve 15 Saniye Merkezde Kalma",
      "duration_minutes": 15,
      "materials_needed": "Denge tahtası, rulo, ince halı ve destek için boş duvar veya kapı kasası",
      "home_alternative": "Rola bola setin henüz gelmediyse yere koyduğun kalın bir su dolu pet şişe yerine güvenlik için yerde tek ayak gözler kapalı 20 saniye denge alıştırması yapabilirsin.",
      "steps": [
        "İnce halının üzerine ruloyu koy ve tahtayı tam ortasından rulonun üzerine eğik biçimde yerleştir.",
        "Duvarın önünde durup ellerini omuz hizasında duvara yasla.",
        "Yere değen alt tarafa önce bir ayağını bas, ardından diğer ayağını tahtanın üst ucuna omuz genişliğinde yerleştir.",
        "Kalçanı hafifçe ortalayarak tahtayı iki ucu da havada kalacak şekilde denge çizgisine getir ve dizlerini yumuşak bük.",
        "Ellerini duvardan santim santim çekip parmak uçların hazır beklerken 15 saniye dengede kalmayı dene."
      ],
      "success_criterion": "Duvara dokunmadan tahtanın iki ucunu da yere değdirmeden en az 10-15 saniye durabilmen.",
      "expected_outcome": "Rulo hızını panik yapmadan diz büküşünle sönümlemeyi ilk 15 dakikada çözersin.",
      "safety_note": "Tahtanın etrafındaki 1,5 metrelik alanda cam sehpa, keskin köşe veya sert eşya olmadığından emin ol."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duvar Destekli Merkezleme",
        "goal": "Tahtaya güvenli binip inme tekniğini öğrenmek",
        "duration_minutes": 15,
        "activity": "Duvar veya kapı eşiği desteğiyle 10 kez güvenli çıkış ve 10 saniye duruş çalış."
      },
      {
        "day": 2,
        "title": "Desteksiz Denge Saniyeleri",
        "goal": "Eller serbest biçimde 20 saniye kalabilmek",
        "duration_minutes": 15,
        "activity": "Halı üzerinde kollarını yanlara açıp gözünü karşıya dikerek arka arkaya 5 deneme yap."
      },
      {
        "day": 3,
        "title": "Mikro Sağa-Sola Kayış",
        "goal": "Ruloyu kontrollü biçimde tahta boyunca gezdirmek",
        "duration_minutes": 15,
        "activity": "Stoperlere çarpmadan tahtayı kontrollüce 10 cm sağa ve 10 cm sola kaydır."
      },
      {
        "day": 4,
        "title": "Tahta Üzerinde Yarım Squat",
        "goal": "Dengeyi korurken ağırlık merkezini alçaltmak",
        "duration_minutes": 15,
        "activity": "Merkezde durduktan sonra dizlerini hafifçe büküp tekrar doğrulmayı 8 kez dene."
      },
      {
        "day": 5,
        "title": "Hareket ve Güvenlik İzleme",
        "goal": "Sörf duruşu ve dönüş varyasyonlarını görmek",
        "duration_minutes": 10,
        "activity": "Rola bola başlangıç hareketleri ve güvenli atlama videoları izle."
      },
      {
        "day": 6,
        "title": "Top Yakalama Oyunu",
        "goal": "Dikkat dağılırken otomatik dengeyi korumak",
        "duration_minutes": 20,
        "activity": "Tahtada dururken elindeki küçük bir tenis topunu havaya atıp yakalamayı dene."
      },
      {
        "day": 7,
        "title": "1 Dakika Kesintisiz Akış",
        "goal": "Tahtadan inmeden 60 saniyeyi tamamlamak",
        "duration_minutes": 20,
        "activity": "Kronometre açıp tahta uçlarını yere değdirmeden 1 dakikalık dengeni kaydet."
      }
    ],
    "learning_resources": [
      {
        "title": "Denge tahtası rola bola başlangıç — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=denge+tahtasi+balance+board+baslangic",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Balance board rola bola beginner tips — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=balance+board+rola+bola+beginner+tips",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bacakları dimdik kilitleyip sadece üst gövdeyi sağa sola yatırmak yerine dizlerini esnek amortisör gibi kullan.",
      "Tahtanın kontrolünü kaybettiğinde üstünde kalmaya zorlamak yerine her iki ayağınla birden yana sıçrayıp in.",
      "Ayaklarını birbirine çok yakın koymak yerine tahta genişliğine uygun geniş ve sağlam bir duruş seç."
    ],
    "quit_reasons": [
      {
        "reason": "İlk gün tahtanın altından kayıp düşme korkusu yaşamak",
        "solution": "İlk bir hafta halı üstünde ve yanında tutunabileceğin sağlam bir koltuk/duvarla çalış."
      },
      {
        "reason": "Basitçe durmayı öğrendikten sonra yapacak yeni bir şey bulamamak",
        "solution": "Tahta üstünde squat, ayak yönü değiştirme veya gözleri 3 saniye kapatma gibi mini hedefler ekle."
      },
      {
        "reason": "Tahtanın yere vurmasının komşulara ses yapması",
        "solution": "Altına kalın köpük egzersiz matı sererek hem sesi kes hem de düşüşü yumuşat."
      }
    ]
  },
  "tek-tekerlekli-bisiklet": {
    "shortDescription": "Önü arkası olmayan tek bir tekerlek üzerinde pedallarla sürekli öne düşme ve yakalama dengesi kurarsın. İlk birkaç metreyi kendi başına sürdüğün an yaşadığın özgürlük ve şaşkınlık hissi tüm emeğine değer.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.9,
      "creativity": 0.45,
      "physical_movement": 0.95,
      "discovery_curation": 0.2,
      "digital_making": 0.0,
      "relaxation": 0.25,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "20 inç başlangıç tek tekerlekli bisikleti",
          "is_mandatory": true,
          "approx_cost": 4500,
          "note": "20 inç jant boyu manevra ve düşüş kontrolü için en ideal öğrenme ölçüsüdür."
        },
        {
          "item": "Kask, bilek koruyucu ve dizlik seti",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Özellikle bilek koruyucular ilk hafta öne düşmelerde ellerini korur."
        },
        {
          "item": "Bisiklet pompası ve alyan takımı",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Sele yüksekliğini ve lastik basıncını ayarlamak için gerekir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Duvar Boyunca Sele Ağırlığıyla İleri Pedal",
      "duration_minutes": 25,
      "materials_needed": "20 inç tek tekerlekli bisiklet, kask, bileklik ve uzun düz bir duvar veya korkuluk",
      "home_alternative": "Bisikletin henüz yoksa evde düz duvara paralel yürürken ağırlığı merkeze verip pedal temposu gibi ritmik diz çekme provası yapabilirsin.",
      "steps": [
        "Kask ve bilek koruyucularını takıp bisikleti uzun, pürüzsüz bir duvarın veya park korkuluğunun yanına getir.",
        "Bir elinle duvara tutunup pedalları yatay konuma getir, seleyi bacaklarının arasına al ve ilk ayağını alt pedala koy.",
        "Hafifçe yukarı sıçrayıp ikinci ayağını diğer pedala yerleştirirken gövdeni dik tut ve bütün ağırlığını seleye bırak.",
        "Elin duvarı sadece hafifçe takip ederken yarım pedal çevirip dur, sonra tekrar yarım pedal çevirerek ileri gitmeyi hisset.",
        "Duvar boyunca 10 metre gidip dönmeyi 5 kez tekrarlayarak bisikletin altından kaçmasını değil senin onunla gitmeni sağla."
      ],
      "success_criterion": "Duvara yüklenmeden sadece parmak ucunla dokunarak 10 metre boyunca kesintisiz pedal çevirebilmen.",
      "expected_outcome": "Pedalların fren değil denge aracı olduğunu ve selenin seni taşıdığını ilk seansta keşfedersin.",
      "safety_note": "Kayarken düşeceğini hissettiğinde bisikleti tutmaya çalışma; ayaklarını pedaldan indirip öne veya arkaya koşarak in."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sele Ayarı ve Duvara Biniş",
        "goal": "Duvar desteğiyle güvenli binip inmeyi öğrenmek",
        "duration_minutes": 25,
        "activity": "Korkuluk veya duvar boyunca durma, seleye oturma ve öne adım atarak inme pratiği yap."
      },
      {
        "day": 2,
        "title": "Yarım ve Tam Pedal Akışı",
        "goal": "Duvar boyunca duraksamadan 15 metre ilerlemek",
        "duration_minutes": 25,
        "activity": "Elin duvarda hafifçe kayarken ağırlığını seleye verip ritmik pedal çevir."
      },
      {
        "day": 3,
        "title": "Duvardan Kısa Ayrılışlar",
        "goal": "Desteksiz ilk 3-4 pedal çevirişini başarmak",
        "duration_minutes": 25,
        "activity": "Duvardan 45 derece açıyla uzağa doğru pedal çevirip 2-3 metre sonra güvenli adım atarak in."
      },
      {
        "day": 4,
        "title": "Öğrenme Aşamalarını İzleme",
        "goal": "Öne eğilme açısı ve kol dengesini gözlemlemek",
        "duration_minutes": 15,
        "activity": "Tek tekerlekli bisiklet başlangıç hataları ve ilk sürüş videolarını izle."
      },
      {
        "day": 5,
        "title": "5 Metre Hedefi",
        "goal": "Duvardan ayrılıp 5 metre kesintisiz sürmek",
        "duration_minutes": 25,
        "activity": "Bakışını ileri sabitleyip kollarını yanlara açarak 5 metrelik parkuru geçmeye çalış."
      },
      {
        "day": 6,
        "title": "Sağ-Sol Yön Kontrolü",
        "goal": "Kalçayı hafifçe çevirerek yön düzeltmek",
        "duration_minutes": 25,
        "activity": "Açık basketbol sahası gibi düz bir zeminde 10 metreye yakın düz hat denemeleri yap."
      },
      {
        "day": 7,
        "title": "10 Pedal Devri Başarısı",
        "goal": "İlk 10-15 metrelik bağımsız sürüşü tamamlamak",
        "duration_minutes": 20,
        "activity": "Duvardan serbest kalkışla arka arkaya 10 pedal devri çevirip kontrollü iniş yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Tek tekerlekli bisiklet nasıl sürülür — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=tek+tekerlekli+bisiklet+nasil+surulur",
        "language": "TR",
        "verified": true
      },
      {
        "title": "How to ride a unicycle beginner guide — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=how+to+ride+a+unicycle+beginner+guide",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ayaklarının üstünde dikilip seleyi boş bırakmak yerine her zaman kalçanla seleye tam otur.",
      "Panikleyip pedalları aniden durdurmak yerine tekerlek geri kalıyorsa pedala biraz daha hızlı bas.",
      "Ölü noktada pedal basışını kesmek yerine dairenin alt ve üst geçişlerini akıcı döndür."
    ],
    "quit_reasons": [
      {
        "reason": "İlk 3-4 gün hiç ilerleyemiyormuş gibi hissetmek",
        "solution": "Tek tekerlekli bisikletin ilk 10 saatlik eşikten sonra bir anda çözüldüğünü bil; seansları 20 dakikalık kısa turlara böl."
      },
      {
        "reason": "İç bacak ve kasık bölgesinde sele sürtünmesi yaşamak",
        "solution": "Pedli bisiklet şortu giy ve seleyi öne ya da arkaya birkaç derece eğerek rahat açıyı bul."
      },
      {
        "reason": "Çevredeki insanların bakışlarından çekinmek",
        "solution": "İlk hafta akşam saatlerinde sakin bir otopark veya okul bahçesinde pratik yap."
      }
    ]
  },
  "sportif-bardak-dizme": {
    "shortDescription": "Özel hava delikli 12 bardağı iki elini senkronize kullanarak saniyeler içinde piramitlere dizip tekrar toplarsın. El-göz koordinasyonunu, iki el uyumunu ve tepki hızını bir masanın başında rekor kırma heyecanına dönüştürürsün.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.15,
      "physical_movement": 0.65,
      "discovery_curation": 0.1,
      "digital_making": 0.0,
      "relaxation": 0.3,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "12'li sportif hız bardağı (speed stacks) seti",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Altındaki hava tahliye delikleri sayesinde bardaklar birbirine vakumlanmaz ve hızla ayrılır."
        },
        {
          "item": "Zamanlayıcı mat ve dokunmatik kronometre",
          "is_mandatory": false,
          "approx_cost": 950,
          "note": "İlk başta telefon kronometresi yeterli olsa da ilerledikçe resmi süre tutmak için mat kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3-3-3 Temel Piramit Dizme ve Toplama Döngüsü",
      "duration_minutes": 15,
      "materials_needed": "9 adet sportif hız bardağı (veya hava delikli 9 kağıt bardak) ve düz masa",
      "home_alternative": "Henüz setin yoksa 9 adet orta boy karton bardağın tabanına kalem ucuyla birer küçük hava deliği açarak temel 3-3-3 akışını çalışabilirsin.",
      "steps": [
        "Masaya soldan sağa 3'erli üç yığın halinde toplam 9 bardağı yerleştir.",
        "En soldaki yığından başlayarak sağ elinle en üstteki bardağı al ve sağa koy, sol elinle ortadaki bardağı alıp ikisinin ortasına yerleştir (3'lü piramit).",
        "Aynı hareketi ortadaki ve en sağdaki 3'lü yığınlar için de ara vermeden tekrar et.",
        "Tekrar en soldaki piramide dönüp sağ elinle tepe bardağını sağ alttakinin üstüne, sol elinle soldakini alıp hepsini tek yığında topla.",
        "Ortadaki ve sağdaki piramitleri de aynı yönde toplayıp 3-3-3 döngüsünü 5 kez hatasız bitir."
      ],
      "success_criterion": "Hiçbir piramidi devirmeden soldan sağa üç piramidi kurup tekrar aynı sırayla toplayabilmen.",
      "expected_outcome": "İki elin aynı anda farklı ama uyumlu görevler yapma ritmini ilk 15 dakikada yakalarsın.",
      "safety_note": "Masa kenarındaki su bardağı veya elektronik cihazları kenara al ki hızlı kol hareketlerinde devrilmesin."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "3-3-3 Dizilimi",
        "goal": "Sol ve sağ el görevlerini karıştırmadan 3-3-3 döngüsünü öğrenmek",
        "duration_minutes": 10,
        "activity": "Yavaş tempoda hatasız 10 kez 3-3-3 piramit kurup toplama tekrarı yap."
      },
      {
        "day": 2,
        "title": "3-6-3 Geçişi",
        "goal": "6'lı orta piramit tutuşunu (3-2-1 tekniği) kavramak",
        "duration_minutes": 10,
        "activity": "6 bardağı bir seferde sağda 3, solda 2 bardak alarak üç katlı piramide dizmeyi çalış."
      },
      {
        "day": 3,
        "title": "İki El Senkronizasyonu",
        "goal": "Ellerin havada çarpışmasını önlemek",
        "duration_minutes": 10,
        "activity": "3-6-3 döngüsünü önce gözlerin kapalı değil, çok yavaş ritimle temizce uygula."
      },
      {
        "day": 4,
        "title": "1-10-1 Büyük Piramit",
        "goal": "10 bardaklı dört katlı piramidi tanımak",
        "duration_minutes": 10,
        "activity": "10 bardağı 5 sağda 4 solda dağılımıyla kurup iki elle kaydırarak toplamayı öğren."
      },
      {
        "day": 5,
        "title": "Cycle (Tam Döngü) İzleme",
        "goal": "3-6-3, 6-6 ve 1-10-1 geçişlerini görmek",
        "duration_minutes": 10,
        "activity": "Resmi Cycle dizilimi eğitim videolarını izleyip geçiş adımlarını zihninde sıraya koy."
      },
      {
        "day": 6,
        "title": "Kronometreli 3-6-3",
        "goal": "Hata yapmadan ilk kişisel rekorunu kaydetmek",
        "duration_minutes": 10,
        "activity": "Telefon kronometresiyle 3-6-3 diziliminde 5 deneme yapıp en iyi süreni not et."
      },
      {
        "day": 7,
        "title": "İlk Cycle Denemesi",
        "goal": "Tam döngüyü kesintisiz tamamlayabilmek",
        "duration_minutes": 10,
        "activity": "3-6-3, 6-6 ve 1-10-1 aşamalarını peş peşe bağlayarak haftanın kapanış süresini ölç."
      }
    ],
    "learning_resources": [
      {
        "title": "Sportif bardak dizme speed stacking nasıl yapılır — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=sportif+bardak+dizme+nasil+yapilir",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Sport stacking 3-3-3 3-6-3 cycle tutorial — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=sport+stacking+3-3-3+3-6-3+cycle+tutorial",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek elle üç bardağı sırayla koymaya çalışmak yerine iki elini sürekli karşılıklı hareket halinde tut.",
      "Bir hata olduğunda tüm masayı bırakıp baştan başlamak yerine devrilen piramidi anında düzeltip devam etme alışkanlığı edin.",
      "Bardakları çok yukarı kaldırarak zaman kaybetmek yerine masa yüzeyine yakın düz bir hatta kaydır."
    ],
    "quit_reasons": [
      {
        "reason": "6'lı ve 10'lu piramitlerde ellerin sürekli birbirine çarpması",
        "solution": "Hızı tamamen düşürüp her elin hangi sırayla ineceğini 3 gün boyunca yavaş çekimde çalış."
      },
      {
        "reason": "Tek başına masa başında çalışırken rekabet heyecanının azalması",
        "solution": "Her gün 5 dakikalık seanslarda kendi en iyi süreni 0,2 saniye aşağı çekmeye odaklan."
      },
      {
        "reason": "Kalitesiz bardakların birbirine sıkışıp oyunu bozması",
        "solution": "Hava delikli orijinal veya pürüzsüz yüzeyli bir sportif bardak seti kullan."
      }
    ]
  },
  "yo-yo": {
    "shortDescription": "Rulman ve ip fiziğini bileğinin hafif bir savuruşuyla yöneterek havada asılı kalan akıcı numaralar üretirsin. Cebine sığan bu klasik beceri oyuncağıyla gün içindeki kısa molalarda odaklanıp yeni bir numara çözmenin keyfini yaşarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.65,
      "physical_movement": 0.55,
      "discovery_curation": 0.2,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Rulmanlı başlangıç yo-yosu (responsive)",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "Çektiğinde eline geri dönen (responsive) rulmanlı model temel numaralar için en doğrusudur."
        },
        {
          "item": "10'lu yedek polyester yo-yo ipi paketi",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "İpler sürtünmeden aşınıp düğümlenebildiği için yedek ip seti mutlaka yanında olmalıdır."
        },
        {
          "item": "İleri seviye metal unresponsive yo-yo ve rulman yağı",
          "is_mandatory": false,
          "approx_cost": 1100,
          "note": "Bind hareketini öğrendikten sonra uzun ip numaraları için geçiş yapabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Güçlü Düz Atış (Sleeper) ve Walk the Dog Temeli",
      "duration_minutes": 15,
      "materials_needed": "Rulmanlı başlangıç yo-yosu ve boş bir halı alanı",
      "home_alternative": "İpin yoksa bileğini omuzdan değil dirsek-bilek hattından avuç içi yukarı bakacak şekilde hızlıca aşağı açma hareketini boş elle prova edebilirsin.",
      "steps": [
        "İp ilmeğini sağ (veya baskın) elinin orta parmağının ikinci boğumuna tak.",
        "Yo-yo'yu avuç için yukarı bakacak biçimde tut, ipin makaranın üstünden parmağına doğru çıktığından emin ol.",
        "Dirseğini hafifçe kırıp pazını sıkarak bileğinle ileri-aşağı doğru kararlı bir atış yap ve avucunu aşağı çevir.",
        "Yo-yo ipin ucunda dönerken (sleeper) 3 saniye boyunca sabit kalışını izle.",
        "Bileğini yukarı doğru hafifçe çekerek yo-yo'yu avucuna geri çağır ve bu atışı 10 kez düzgün yakalamayla tekrarla."
      ],
      "success_criterion": "Yo-yo'nun ipin ucunda yana yatmadan en az 5 saniye dönmesi ve tek bir çekişle avucuna geri dönmesi.",
      "expected_outcome": "Düz eksenli atışın tüm numaraların temeli olduğunu kavrayıp sleeper kontrolünü kazanırsın.",
      "safety_note": "Yo-yo halı üzerinde atılmalı ve çevrede kırılabilir eşya veya cam kapı bulunmamalıdır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İp Boyu ve Sleeper Atışı",
        "goal": "Düzgün ve yalpalamayan bir sleeper atışı oturtmak",
        "duration_minutes": 15,
        "activity": "İpi boyuna göre ayarla ve halı üzerinde 20 temiz sleeper atıp yakalama çalış."
      },
      {
        "day": 2,
        "title": "Forward Pass (İleri Fırlatma)",
        "goal": "Yo-yo'yu yatay ileri atıp yakalamayı öğrenmek",
        "duration_minutes": 15,
        "activity": "Avuç içi geriye bakacak şekilde ileri atış ve tek hamlede geri çağırma tekrarı yap."
      },
      {
        "day": 3,
        "title": "Breakaway Yan Atış",
        "goal": "Tüm ip numaralarının başlangıcı olan yan atışı öğrenmek",
        "duration_minutes": 15,
        "activity": "Omuz hizasından yan tarafa daire çizerek atıp yukarı çekerek yakalamayı çalış."
      },
      {
        "day": 4,
        "title": "Rock the Baby",
        "goal": "İpten üçgen beşik oluşturup yo-yo'yu içinde sallamak",
        "duration_minutes": 15,
        "activity": "Güçlü bir sleeper sonrası ipte üçgen kurup yo-yo'yu 3 kez sallayıp geri çağır."
      },
      {
        "day": 5,
        "title": "İp Gerilimi ve Rulman Bakımı",
        "goal": "Düğüm çözmeyi ve temel ip numaralarını izlemek",
        "duration_minutes": 10,
        "activity": "String tension düzeltme yöntemlerini ve trapeze numarası videolarını izle."
      },
      {
        "day": 6,
        "title": "Trapeze İlk Denemeler",
        "goal": "Breakaway atışı sonrası yo-yo'yu ipin üstüne oturtmak",
        "duration_minutes": 20,
        "activity": "Yan atış yapıp diğer elinin işaret parmağına dolayarak yo-yo'yu ipe oturtmayı dene."
      },
      {
        "day": 7,
        "title": "Üç Numara Kombosu",
        "goal": "Sleeper, Rock the Baby ve Forward Pass'i peş peşe yapmak",
        "duration_minutes": 15,
        "activity": "Öğrendiğin üç temel numarayı hata yapmadan arka arkaya sergile."
      }
    ],
    "learning_resources": [
      {
        "title": "Yo-yo başlangıç hareketleri sleeper ve teknikler — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=yo-yo+baslangic+hareketleri+sleeper",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Yoyo beginner tricks sleeper breakaway trapeze — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=yoyo+beginner+tricks+sleeper+breakaway+trapeze",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yo-yo'yu aşağı bırakır gibi yavaşça bırakmak yerine bileğinle keskin bir kırbaç gibi at.",
      "İp düğümlendiğinde zorlayıp koparmak yerine yo-yo'yu ortadan açıp düğümü dikkatlice çıkar.",
      "İpin çok yıprandığını görmezden gelip kırılmasını beklemek yerine tiftiklenen ipi hemen yenisiyle değiştir."
    ],
    "quit_reasons": [
      {
        "reason": "Yo-yo'nun her atışta eline dönmemesi veya hemen yan yatması",
        "solution": "Atış elinin düzlüğünü ayna karşısında kontrol et ve responsive rulmanlı model kullandığından emin ol."
      },
      {
        "reason": "İpin sürekli karışıp düğüm olması",
        "solution": "Her 10 atışta bir ip gerginliğini (tension) boşaltmayı alışkanlık haline getir."
      },
      {
        "reason": "Trapeze gibi ipe oturtma hareketlerini bir türlü tutturamamak",
        "solution": "İşaret parmağını yo-yo'ya olabildiğince yakın (2-3 cm mesafede) tutarak ip hedefini büyüt."
      }
    ]
  },
  "kendama": {
    "shortDescription": "Ahşap bir gövdeye iple bağlı topu üç çanağa ve sivri uca dizlerinle yaylanarak yakalamaya çalışırsın. Hiçbir ekrana bakmadan sadece ahşabın sesine, zamana ve vücut ritmine odaklandığın bağımlılık yapıcı bir denge oyunudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.6,
      "physical_movement": 0.6,
      "discovery_curation": 0.15,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kayın ağacından tutuş kaplamalı başlangıç kendaması",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Mat veya kauçuk tutuşlu (sticky paint) tama topuna sahip modeller ilk dengeleri kolaylaştırır."
        },
        {
          "item": "Yedek kendama ipi ve rulman/boncuk seti",
          "is_mandatory": false,
          "approx_cost": 100,
          "note": "İp yıprandığında kolayca değiştirip oynamaya devam etmeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Büyük Çanak (Big Cup), Küçük Çanak ve Spike Temeli",
      "duration_minutes": 15,
      "materials_needed": "Kendama ve ayağa kalkabileceğin küçük bir boş alan",
      "home_alternative": "Kendaman henüz gelmediyse bir tenis topunu ve plastik bir bardağı kullanarak dizlerinle yaylanıp topu bardağın içine yastıklayarak yakalama alıştırması yapabilirsin.",
      "steps": [
        "Kendamayı kalem tutar gibi ama başparmak ve işaret parmağın çanakların altından kavrayacak şekilde (ken grip) tut.",
        "Sallanan topun ip gerilimini durdurup tamamen sabit kalmasını bekle.",
        "Dizlerini hafifçe bük, ardından dizlerini açarken topu dikey olarak büyük çanak (big cup) hizasına yükselt.",
        "Top çanağa temas ettiği anda dizlerini tekrar hafifçe kırarak topu zıplatmadan yakala.",
        "Büyük çanakta 5 kez art arda yakaladıktan sonra aynısını küçük çanağa ve taban çanağına (base cup) uygula."
      ],
      "success_criterion": "Dizlerinle yastıklama yaparak büyük çanak ve küçük çanakta topu sektirmeden 5 kez yakalaman.",
      "expected_outcome": "Kendamanın el değil diz sporu olduğunu anlayıp tok ve tatmin edici ahşap sesini ilk 15 dakikada yakalarsın.",
      "safety_note": "Topu çok sert savurma; ip kopması veya elden kaçma ihtimaline karşı televizyon ve cam eşyalardan bir adım uzakta oyna."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ken Grip ve Big Cup",
        "goal": "Diz yastıklamasıyla büyük çanakta sabit yakalama",
        "duration_minutes": 15,
        "activity": "Sallantıyı durdurup büyük çanağa arka arkaya 10 başarılı yakalama yap."
      },
      {
        "day": 2,
        "title": "Moshikame (Çanaklar Arası Geçiş)",
        "goal": "Büyük çanak ile taban çanağı arasında ritim kurmak",
        "duration_minutes": 15,
        "activity": "Topu büyük çanaktan zıplatıp elini çevirerek base cup'a al ve tekrar büyük çanağa dön."
      },
      {
        "day": 3,
        "title": "Düz Çekişle Spike",
        "goal": "Topu döndürmeden sivri uca (spike) geçirmek",
        "duration_minutes": 15,
        "activity": "Topun deliği yere bakarken dizlerinle düz yukarı çekip spike üzerine oturtmayı çalış."
      },
      {
        "day": 4,
        "title": "Dünya Turu (Around the World)",
        "goal": "Küçük çanak, büyük çanak, taban ve spike serisi yapmak",
        "duration_minutes": 15,
        "activity": "Dört hedefi tek bir seri halinde arka arkaya bağlamayı dene."
      },
      {
        "day": 5,
        "title": "Tama Grip ve Airplane İzleme",
        "goal": "Topu tutup kendamayı havada çevirmeyi anlamak",
        "duration_minutes": 10,
        "activity": "Airplane ve Lighthouse hareketlerinin başlangıç videolarını izle."
      },
      {
        "day": 6,
        "title": "Airplane İlk Denemeler",
        "goal": "Top eldeyken ahşap gövdeyi tek tur döndürüp uca geçirmek",
        "duration_minutes": 15,
        "activity": "Tama topunu tutup gövdeyi kontrollü bir yayla yukarı çekerek spike'a oturtmayı dene."
      },
      {
        "day": 7,
        "title": "Kendi Mini Akışın",
        "goal": "En az 3 hareketlik temiz bir kombo tamamlamak",
        "duration_minutes": 15,
        "activity": "Big cup, small cup ve spike geçişini arka arkaya üç kez hatasız uygula."
      }
    ],
    "learning_resources": [
      {
        "title": "Kendama nasıl oynanır temel hareketler — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=kendama+nasil+oynanir+temel+hareketler",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Kendama beginner tricks cup and spike — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=kendama+beginner+tricks+cup+spike",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ayakların yere çakılıyken sadece kolunu yukarı aşağı sallamak yerine tüm hareketi dizlerinden başlat.",
      "Top henüz sallanırken aceleyle yukarı çekmek yerine her deneme öncesi ipin durmasını bekle.",
      "İlk günden zor denge numaralarına atlamak yerine çanak yastıklamasını mükemmel hale getir."
    ],
    "quit_reasons": [
      {
        "reason": "Spike deliğine bir türlü isabet ettiremeyip sinirlenmek",
        "solution": "Delik dönmesin diye önce küçük bir dönme (earth turn) olmadan düz çekişi sadece 5 dakika yavaşça çalış."
      },
      {
        "reason": "Sürekli topu ahşaba çarpıp ses çıkarmaktan çekinmek",
        "solution": "Öğlen saatlerinde veya altında yumuşak bir halı varken pratik yap."
      },
      {
        "reason": "Üç çanağı öğrendikten sonra motivasyonun düşmesi",
        "solution": "Topu elinde tutup ahşabı fırlattığın tama-grip numaralarına geçerek oyunu tazele."
      }
    ]
  },
  "kampcilik": {
    "shortDescription": "Sırt çantanı hazırlayıp doğanın ortasında kendi küçük yaşam alanını kurarak şehir gürültüsünden tamamen koparsın. Çadır kurma, ateşsiz pratik yemek hazırlama ve yıldızların altında uyanma deneyimiyle kendine yetme duygunu güçlendirirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.45,
      "mental_focus": 0.5,
      "creativity": 0.35,
      "physical_movement": 0.75,
      "discovery_curation": 0.85,
      "digital_making": 0.0,
      "relaxation": 0.9,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "2 kişilik 3 mevsim kubbe çadır",
          "is_mandatory": true,
          "approx_cost": 2600,
          "note": "Tek başına konaklarken eşyalarını da içine koyabileceğin ferah ve kurulumu kolay bir boyut sunar."
        },
        {
          "item": "Isı yalıtımlı köpük mat ve sentetik uyku tulumu",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "Gece soğuğu yukarıdan değil yerden gelir; mat olmadan tulum tek başına ısıtmaz."
        },
        {
          "item": "Kafa feneri ve taşınabilir kamp ocağı seti",
          "is_mandatory": false,
          "approx_cost": 950,
          "note": "Karanlıkta iki elin serbest kalır ve ateş yakmanın yasak olduğu alanlarda sıcak içecek hazırlarsın."
        },
        {
          "item": "Katlanır kamp sandalyesi",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Uzun doğa akşamlarında belini yormadan manzara izlemek için büyük konfor sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Gündüz Gözüyle İlk Çadır Kurulumu ve Uyku Sistemi Hazırlığı",
      "duration_minutes": 25,
      "materials_needed": "Çadır, poller, kazıklar, altlık branda, uyku matı ve uyku tulumu",
      "home_alternative": "Doğaya çıkamıyorsan çadırını evin salonunda veya balkon/bahçede pollerini takarak kurup tüm parçaların eksiksiz olduğunu test edebilirsin.",
      "steps": [
        "Taş, kozalak ve eğimden arındırılmış düz bir zemin seçip varsa zemin koruyucu brandayı ser.",
        "İç çadırı serip fiberglas veya alüminyum polleri çapraz kanallardan geçirerek kubbe formunu kaldır.",
        "Dış su geçirmez tenteyi rüzgar yönünü gözeterek üzerine ört ve köşe gergi iplerini 45 derece açıyla kazıkla.",
        "İçeriye köpük veya şişme matını serip uyku tulumunu havalanması için yatmadan en az 30 dakika önce aç.",
        "Giriş fermuarını her zaman kapalı tutarak içeri sinek ve nem girmesini engelle."
      ],
      "success_criterion": "Çadırın dış tenteyle iç tentenin birbirine değmeden gergin durması ve uyku alanının kuru kalması.",
      "expected_outcome": "Alanda panik yapmadan 15 dakika içinde kendi güvenli barınağını kurabilme becerisi kazanırsın.",
      "safety_note": "Çadırı asla dere yatağına veya kuru/çürümüş yaşlı ağaç dallarının tam altına kurma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ekipman Kontrolü ve Liste",
        "goal": "Eksiksiz temel kamp kontrol listesi hazırlamak",
        "duration_minutes": 25,
        "activity": "Barınma, uyku, aydınlatma ve su başlıklarından oluşan kişisel kontrol listeni oluştur."
      },
      {
        "day": 2,
        "title": "Evde Kuru Çadır Kurulumu",
        "goal": "Parçaları karanlıkta bile tanıyacak kadar pratik kazanmak",
        "duration_minutes": 25,
        "activity": "Çadırı salonda veya parkta kur, mat ve tulumu içine yerleştirip tekrar kılıfına sığdır."
      },
      {
        "day": 3,
        "title": "Rota ve Alan Araştırması",
        "goal": "İlk gece için güvenli bir kamping noktası seçmek",
        "duration_minutes": 20,
        "activity": "Şehre 1-2 saat uzaklıktaki tesisli kamp alanlarının yorumlarını ve hava durumunu incele."
      },
      {
        "day": 4,
        "title": "Soğuk Zincir ve Pratik Menü",
        "goal": "Ateş gerektirmeyen veya tek ocaklı basit yemek planlamak",
        "duration_minutes": 20,
        "activity": "Sandviç, yulaf, termos sıcak su ve pratik akşam yemeği malzemelerini hazırla."
      },
      {
        "day": 5,
        "title": "Çanta Yerleşimi ve Düğüm",
        "goal": "Ağırlığı dengeli dağıtıp temel kazık bağını öğrenmek",
        "duration_minutes": 20,
        "activity": "Kamp çantası hazırlama ve gerdirme düğümü (taut-line hitch) videoları izleyip iple dene."
      },
      {
        "day": 6,
        "title": "İlk Gece Kampı: Kurulum",
        "goal": "Gün batmadan çadırı kurup geceye hazırlanmak",
        "duration_minutes": 90,
        "activity": "Kamp alanına varıp hava kararmadan çadırını kur, çevre yürüyüşü yap ve sıcak akşam yemeğini hazırla."
      },
      {
        "day": 7,
        "title": "Sabah Toplama ve İz Bırakma",
        "goal": "Çadırı kurutup doğayı bulduğundan temiz bırakmak",
        "duration_minutes": 80,
        "activity": "Sabah çiyini havalandır, alanı tek bir çöp kalmayacak şekilde kontrol edip eve dön."
      }
    ],
    "learning_resources": [
      {
        "title": "Yeni başlayanlar için kampçılık rehberi — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=yeni+baslayanlar+icin+kampcilik+rehberi",
        "language": "TR",
        "verified": true
      },
      {
        "title": "Beginner camping checklist tent setup — YouTube'da ara",
        "url": "https://www.youtube.com/results?search_query=beginner+camping+checklist+tent+setup",
        "language": "EN",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk kamp için ıssız ve tesis dışı ormanlık alanlara gitmek yerine tesisli alanlarda tecrübe kazan.",
      "Gece üşüyünce çadırın tüm havalandırma pencerelerini kapatmak; nefes nemi içeride yoğuşup seni daha çok üşütür.",
      "Yanına gereğinden fazla yedek eşya alıp ağır çanta taşımak yerine katmanlı ve çok amaçlı kıyafet seç."
    ],
    "quit_reasons": [
      {
        "reason": "İlk gece sert zemin veya soğuk yüzünden uyuyamamak",
        "solution": "Kalın bir şişme veya yalıtımlı mat edin ve yatmadan önce temiz, kuru termal çorap ile bere tak."
      },
      {
        "reason": "Böcek ve doğa seslerinden tedirgin olmak",
        "solution": "Çadır sinekliğini her giriş çıkışta hemen kapatıp gece kulak tıkacı kullanarak konforunu artır."
      },
      {
        "reason": "Kamp dönüşü ıslak çadırı kurutma ve temizleme işinin gözde büyümesi",
        "solution": "Eve gelir gelmez çadırı balkona veya kapıya serip 2 saatte kurut; ıslak paketlemediğin sürece bakım çok kolaydır."
      }
    ]
  },
  "oryantiring": {
    "shortDescription": "Elinde ayrıntılı bir harita ve pusulayla doğadaki ya da parklardaki hedefleri en hızlı ve akıllı rotayla bulmaya çalışabilirsin. Bedenini hareket ettirirken zihnini de sürekli karar almaya zorlayan tempolu bir yön bulma sporudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.25,
      "physical_movement": 0.9,
      "discovery_curation": 0.75,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Şeffaf tabanlı plaka pusula",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Harita üzerine koyup kuzeyi sabitlemek için şeffaf cetvelli model seç."
        },
        {
          "item": "Güvenlik düdüğü ve şeffaf harita kılıfı",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Yağmurda ve terde haritanın ıslanmasını önler, acil durumda ses duyurur."
        },
        {
          "item": "Bilek destekli arazi koşu ayakkabısı",
          "is_mandatory": false,
          "approx_cost": 2600,
          "note": "Toprak ve nemli patikalarda kaymayı azaltır; başlangıçta mevcut spor ayakkabın yeter."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mahalle Parkında Üç Noktalı Pusula ve Harita Turu",
      "duration_minutes": 25,
      "materials_needed": "Plaka pusula, parkın yazdırılmış krokisi, keçeli kalem, spor ayakkabı",
      "home_alternative": "Basılı harita ve pusula yoksa parkın girişindeki bilgi panosunun karşısında durup sağındaki ve solundaki beş nesneyi krokide sırayla işaretle.",
      "steps": [
        "Park krokisinin üst kenarını pusula iğnesinin gösterdiği kuzey yönüyle aynı hizaya getir.",
        "Haritada kolay tanınan bir çeşme, köprü ve büyük ağaç kavşağına üç daire çiz.",
        "Başlangıç noktanı belirle ve birinci daireye giden en net patikayı parmağınla takip et.",
        "Yürürken haritayı çevirerek her dönüşte pusula çizgilerinin kuzeyde kalmasını sağla.",
        "Üç noktaya sırayla ulaşıp başlangıca döndüğünde toplam süreni not et."
      ],
      "success_criterion": "Üç hedef noktayı haritadan şaşmadan ve geri dönüp yol sormadan sırayla bulmak.",
      "expected_outcome": "Harita yönlendirme (haritayı kuzeye hizalama) refleksini kazandıran ilk mini parkur deneyimi.",
      "safety_note": "Gözünü sadece haritaya dikip yürümek yerine her adımda zemin taşlarına ve ağaç köklerine bak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Harita Sembollerini Tanıma",
        "goal": "IOF harita renklerini ve eşyükselti çizgilerini okumak",
        "duration_minutes": 20,
        "activity": "Örnek bir oryantiring haritasında sarı açık alan, yeşil sık orman ve kahverengi tepe çizgilerini incele."
      },
      {
        "day": 2,
        "title": "Pusula ile Kuzeyi Sabitleme",
        "goal": "Haritayı vücuduna göre doğru döndürmeyi öğrenmek",
        "duration_minutes": 25,
        "activity": "Evin veya sokağın basit bir krokisini çizip odadan odaya haritayı çevirerek yürü."
      },
      {
        "day": 3,
        "title": "Adım Sayımı Kalibrasyonu",
        "goal": "100 metrede kaç çift adım attığını ölçmek",
        "duration_minutes": 25,
        "activity": "Düz bir yürüyüş yolunda 50 metrelik mesafeyi normal ve hızlı tempoda adımlayıp sayını kaydet."
      },
      {
        "day": 4,
        "title": "Yakalama Noktası Planlama",
        "goal": "Zor hedef öncesi büyük işaret seçmek",
        "duration_minutes": 25,
        "activity": "Park haritasında iki nokta arasına doğrudan değil, belirgin bir patika kavşağı üzerinden rota çiz."
      },
      {
        "day": 5,
        "title": "Başparmak Takibi Pratiği",
        "goal": "Haritada bulunduğun yeri kaybetmemek",
        "duration_minutes": 30,
        "activity": "Başparmağını haritada anlık konumunun üstünde kaydırarak 20 dakikalık tempolu park yürüyüşü yap."
      },
      {
        "day": 6,
        "title": "Kısa Hız ve Karar Etabı",
        "goal": "Hızlı hareket ederken harita okuma dengesini kurmak",
        "duration_minutes": 30,
        "activity": "Kendi belirlediğin 5 noktalı bir mini parkuru hafif koşu temposunda tamamla."
      },
      {
        "day": 7,
        "title": "Hafta Sonu Açık Parkur",
        "goal": "Gerçek bir yerel kulüp etkinliğini veya büyük park rotasını bitirmek",
        "duration_minutes": 35,
        "activity": "Yerel bir oryantiring kulübünün başlangıç parkuruna ya da şehir ormanındaki tam turuna katıl."
      }
    ],
    "learning_resources": [
      {
        "title": "Oryantiring nasıl yapılır harita okuma (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=oryantiring%20nasil%20yapilir%20harita%20okuma",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Orienteering basics map and compass (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=orienteering%20basics%20map%20and%20compass",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Haritayı sürekli kuzeyi yukarı bakacak şekilde tutup döndürmediğin için sağ-sol dönüşlerde ters yöne gitmek.",
      "Hedef noktasına dümdüz dalıp daha hızlı olan patika ve açık alan seçeneğini görmemek.",
      "Başparmağı haritada takip etmediğin için bir anlık dalgınlıkta nerede olduğunu tamamen kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk parkurda kaybolup diğer katılımcıların gerisinde kalmaktan çekinmek.",
        "solution": "Süreyi değil tüm hedefleri doğru sırayla bulmayı hedefleyen başlangıç (kısa/kolay) parkurlarla başla."
      },
      {
        "reason": "Harita üzerindeki sembollerin ve eşyükselti çizgilerinin karmaşık gelmesi.",
        "solution": "İlk ay sadece ana yol, açık alan ve su kaynaklarını okuyup detay sembolleri zamana bırak."
      },
      {
        "reason": "Etkinliklerin şehir merkezine uzak ormanlarda yapılması.",
        "solution": "Büyükşehirlerdeki park oryantiringi (sprint) buluşmalarını takip edip kendi park egzersizlerini yap."
      }
    ]
  },
  "geocaching": {
    "shortDescription": "Şehrin tam ortasında ya da doğa patikalarında GPS koordinatlarıyla gizlenmiş küçük kutuları bularak günlük yürüyüşlerini bir hazine avına çevirebilirsin. Fark etmeden geçtiğin sokak köşelerine ve manzara noktalarına meraklı bir gözle bakmanı sağlar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.65,
      "creativity": 0.35,
      "physical_movement": 0.75,
      "discovery_curation": 0.95,
      "digital_making": 0.1,
      "relaxation": 0.55,
      "social_connection": 0.6
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ücretsiz Geocaching harita uygulaması (mevcut telefonunla)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Ücretsiz hesapla çevrendeki temel zorluktaki pek çok kutuyu görebilirsin."
        },
        {
          "item": "Cebe sığan küçük tükenmez kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Kutuların içindeki küçük kütük (logbook) kağıdına tarih ve rumuz yazmak için evde bulunan bir kalem yeter."
        },
        {
          "item": "Kutulara bırakmak için minik takas objeleri ve yedek kütük kağıdı",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "Orta boy kutulardan bir hatıra alırsan yerine aynı değerde küçük bir şey bırakırsın."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yakın Çevredeki İlk Geleneksel Kutuyu Bulma",
      "duration_minutes": 25,
      "materials_needed": "Şarjı dolu telefon, küçük kalem, rahat yürüyüş ayakkabısı",
      "home_alternative": "Bulunduğun ilçede aktif kutu yoksa bir arkadaşınla parkta 5 metrelik bir koordinatı işaretleyip birbirinize ipuçlu bir mini kutu saklayın.",
      "steps": [
        "Haritadan boyutu 'Small' veya 'Regular' olan, zorluğu 1.5 ve altı yeşil bir kutu seç.",
        "Son kayıtların yakın tarihli olduğunu kontrol et ve şifreli ipucunu çöz.",
        "Koordinata 15 metre kala ekranı indirip kutu boyutuna uygun oyuk, bank altı veya duvar dibini incele.",
        "Kutuyu bulduğunda içindeki kâğıda rumuzunu ve günün tarihini yaz.",
        "Kutuyu kesinlikle bulduğun yer ve açıyla gizleyip uygulamada 'Found it' kaydı gir."
      ],
      "success_criterion": "İlk kutuyu zarar vermeden çıkarıp kütüğü imzalamak ve aynı noktaya görünmeyecek şekilde geri koymak.",
      "expected_outcome": "Şehir içinde fark edilmeyen gizli bir kütük noktasına imzanı attığın ilk keşif başarısı.",
      "safety_note": "Özel mülk duvarlarına tırmanma ve elini göremediğin derin karanlık yarıkların içine sokmadan önce ışıkla kontrol et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Hesap ve Harita İncelemesi",
        "goal": "Kutu türlerini ve zorluk puanlarını tanımak",
        "duration_minutes": 15,
        "activity": "Semtindeki kutuların boyut, arazi ve son kayıt tarihlerini incele."
      },
      {
        "day": 2,
        "title": "İlk Yeşil Kutu Keşfi",
        "goal": "Düşük zorluklu bir geleneksel kutu bulmak",
        "duration_minutes": 25,
        "activity": "Yürüyüş mesafendeki en kolay kutuyu bulup kütüğünü imzala."
      },
      {
        "day": 3,
        "title": "Mikro Kutu Avı",
        "goal": "Nano ve mikro boyutlu gizlemeleri tanımak",
        "duration_minutes": 20,
        "activity": "Şehir içinde manyetik ya da film kutusu boyutundaki bir mikro kutuyu ara."
      },
      {
        "day": 4,
        "title": "Kayıt Kültürü ve İpuçları",
        "goal": "Topluluk dilini ve şifreli ipuçlarını okumak",
        "duration_minutes": 15,
        "activity": "ROT13 ipucu yapısını ve TFTC, DNF gibi yaygın kısaltmaları öğren."
      },
      {
        "day": 5,
        "title": "Çok Aşamalı (Multi) Rotalar",
        "goal": "İpuçlarından yeni koordinat hesaplamayı denemek",
        "duration_minutes": 25,
        "activity": "İki veya üç duraklı bir multi-cache ya da gizem kutusunun ilk adımını çöz."
      },
      {
        "day": 6,
        "title": "Kendi Kutu Tasarımın",
        "goal": "Su geçirmez bir kutunun nasıl hazırlanacağını planlamak",
        "duration_minutes": 15,
        "activity": "Evde kilitli küçük bir kap ve kalemle örnek bir saha kutusu tasarla (henüz saklamadan)."
      },
      {
        "day": 7,
        "title": "Hafta Sonu Park Yürüyüşü",
        "goal": "Bir rotada art arda iki kutu tamamlamak",
        "duration_minutes": 25,
        "activity": "Yeni bir sahil veya koru rotasında en az iki kutuyu peş peşe bul."
      }
    ],
    "learning_resources": [
      {
        "title": "Geocaching nedir nasıl oynanır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=geocaching%20nedir%20nasil%20oynanir",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Geocaching tips for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=geocaching%20tips%20for%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çevredeki insanlar izlerken kutuyu çıkarıp yerini açık etmek ve kutunun kaybolmasına yol açmak.",
      "Uzun süredir bulunamamış eski bir kutuya gidip ilk denemede heves kırmak.",
      "Kutuyu bulduktan sonra kapağını tam kapatmadığın için kütük kağıdının ıslanmasına sebep olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yakın çevredeki birkaç kutuyu bulduktan sonra etrafın boş kaldığını düşünmek.",
        "solution": "Seyahat ettiğin semtlere, sahillere veya farklı etkinlik türlerine (bulmaca ve multi kutulara) yönel."
      },
      {
        "reason": "İlk birkaç denemede kutuyu bulamayıp (DNF) hayal kırıklığı yaşamak.",
        "solution": "İlk 5 avında yalnızca 'Regular' veya 'Small' boyutlu ve son hafta bulunmuş kutuları seç."
      },
      {
        "reason": "Tek başına sokakta bir şeyler ararken garip hissetmek.",
        "solution": "Bir arkadaşını yanına al ya da yerel topluluk buluşmalarına (CITO/Event) katıl."
      }
    ]
  },
  "yelken": {
    "shortDescription": "Motor sesi olmadan yalnızca rüzgârın yönünü okuyarak ve halatlara hâkim olarak su üzerinde süzülmenin özgürlüğünü hissedebilirsin. Denge, strateji ve ekip uyumunu denizle buluşturan köklü bir su sporudur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.85,
      "creativity": 0.3,
      "physical_movement": 0.8,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 2500,
      "starter_kit": [
        {
          "item": "Temel başlangıç yelken eğitimi (tekne ve can yeleği dahil)",
          "is_mandatory": true,
          "approx_cost": 6500,
          "note": "İlk aşamada tekne satın almak yerine kulüp veya okul teknesiyle güvenli başlangıç yap."
        },
        {
          "item": "Kaymaz tabanlı deniz ayakkabısı ve parmaksız yelken eldiveni",
          "is_mandatory": true,
          "approx_cost": 1400,
          "note": "Islak güvertede tutunmayı sağlar ve halat çekişlerinde avuç içini korur."
        },
        {
          "item": "Rüzgâr geçirmez ince denizci yağmurluğu",
          "is_mandatory": false,
          "approx_cost": 2200,
          "note": "Deniz üzerindeki rüzgâr serinliğine ve sıçrayan dalgalara karşı korur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İzbarço Bağı ve Rüzgâr Seyir Açıları Simülasyonu",
      "duration_minutes": 20,
      "materials_needed": "1 metrelik ince halat (veya kalın ayakkabı bağcığı), boş kâğıt ve kalem",
      "home_alternative": "Tekneye çıkmadan önce evdeki bir sandalye arkalığını koçboynuzu, halatı da ıskota yerine koyarak bağlantı refleksini geliştirebilirsin.",
      "steps": [
        "Halatın ucunda küçük bir sabit halka oluşturup 'tavşan delikten çıkar, ağacın etrafından döner, deliğe geri girer' kuralıyla izbarço bağını 5 kez at.",
        "Boş kâğıdın tepesine rüzgârın geldiği yönü gösteren büyük bir ok çiz.",
        "Okun tam karşısını 'girilmez bölge (kafa rüzgârı)', 45 derece yanlarını 'orsa', 90 derece yanlarını 'apaz' ve altını 'pupa' olarak işaretle.",
        "Her seyir açısında yelkenin rüzgârı yakalaması için kaç derece açılması gerektiğini küçük çizgilerle göster.",
        "Gözlerini kapatıp halatı tek elle çözerek bağın sıkışmadığını kontrol et."
      ],
      "success_criterion": "İzbarço bağını bakmadan 15 saniyede atabilmek ve 4 ana seyir yönünü tereddütsüz söyleyebilmek.",
      "expected_outcome": "İlk deniz dersinde eğitmen komutlarını anında uygulamanı sağlayacak temel denizci refleksi.",
      "safety_note": "Denize çıktığında can yeleğini eksiksiz bağla ve bumbanın savrulma alanını asla gözden kaçırma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Denizci Bağları ve Halat Kontrolü",
        "goal": "Temel bağları hızlı ve güvenli atmak",
        "duration_minutes": 20,
        "activity": "İzbarço, camadan ve koçboynuzu bağlarını arka arkaya 10 kez tekrar et."
      },
      {
        "day": 2,
        "title": "Rüzgâr Okuma ve Seyir Açıları",
        "goal": "Rüzgâr yönünü su yüzeyinden ve bayraktan okumak",
        "duration_minutes": 25,
        "activity": "Açık alanda ya da sahilde rüzgâr estiğinde yüzünle rüzgâr açısını kestirmeye çalış ve seyir diyagramı çiz."
      },
      {
        "day": 3,
        "title": "Tekne Parçaları ve Güvenlik",
        "goal": "Ana yelken, flok, bumba, ıskota ve mandarı tanımak",
        "duration_minutes": 30,
        "activity": "Bir yelkenli tekne şeması üzerinde tüm donanım parçalarının görevini sesli anlat."
      },
      {
        "day": 4,
        "title": "Tramola ve Kavança Mantığı",
        "goal": "Yelkenle dönüş manevralarının adımlarını kavramak",
        "duration_minutes": 35,
        "activity": "Masa üstünde iki kalemle rüzgâr yönüne göre tramola ve kavança dönüş sırasını canlandır."
      },
      {
        "day": 5,
        "title": "Yelken Trim Temelleri",
        "goal": "Rüzgâr tüycüklerine (tell-tale) göre yelken açısı ayarlamak",
        "duration_minutes": 40,
        "activity": "Eğitim videolarından yelkenin pırpırlaması ve dolması arasındaki farkı incele."
      },
      {
        "day": 6,
        "title": "Kulüp ve Tekne Ziyareti",
        "goal": "Gerçek tekne üzerinde donanım görmek",
        "duration_minutes": 45,
        "activity": "Yakındaki bir yelken kulübüne gidip başlangıç teknelerini ve eğitim programını yerinde gör."
      },
      {
        "day": 7,
        "title": "İlk Su Üstü Deneme Seyri",
        "goal": "Eğitmen eşliğinde dümen ve ıskota tutmak",
        "duration_minutes": 60,
        "activity": "Bir eğitmen veya ekip teknesiyle sakin havada ilk temel seyir ve dönüş pratiğini yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Yelken başlangıç eğitimi rüzgar yönleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=yelken%20baslangic%20egitimi%20ruzgar%20yonleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Sailing basics for beginners points of sail (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=sailing%20basics%20for%20beginners%20points%20of%20sail",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tekne yan yatınca (bayılınca) panikleyip yelkeni boşlamak yerine dümeni sertçe çevirmek.",
      "Kavança dönüşünde bumbanın ani geçişine karşı ıskotayı toplamadan dönüşe başlamak.",
      "Rüzgâr yönünü su yüzeyindeki kırışıklıklardan izlemeyi unutup yalnızca pusulaya bakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yelken sporunun ancak kendi yatını alınca yapılabileceğini düşünmek.",
        "solution": "Kulüplerin paylaşımlı dingi veya yat ekipleriyle kendi teknen olmadan da yıl boyu seyir yapabilirsin."
      },
      {
        "reason": "Deniz tutması veya ilk rüzgârlı günde tekne yatmasından korkmak.",
        "solution": "Önce sakin 6–10 knot rüzgârlı sabahlarda ve kapalı koylarda eğitim alarak güven kazan."
      },
      {
        "reason": "Hava şartları yüzünden planlanan antrenmanların ertelenmesi.",
        "solution": "Rüzgârsız günlerde bağ, harita okuma ve yarış kuralları çalışarak deniz dışı becerini geliştir."
      }
    ]
  },
  "ruzgar-sorfu": {
    "shortDescription": "Ayaklarının altındaki sörf tahtasıyla elindeki yelkeni tek vücut gibi dengeleyip rüzgârla hızlanmanın heyecanını yaşayabilirsin. Hem merkez kaslarını çalıştıran hem de denizin ortasında saf odaklanma sağlayan dinamik bir su sporudur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.25,
      "physical_movement": 0.95,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 1800,
      "starter_kit": [
        {
          "item": "Başlangıç rüzgâr sörfü dersi ve geniş tahta ekipman kirası",
          "is_mandatory": true,
          "approx_cost": 4200,
          "note": "İlk hafta 180–220 litre hacimli geniş okul tahtaları ve hafif eğitim yelkeni kiralamak şarttır."
        },
        {
          "item": "Neopren deniz patiği ve UV korumalı likra tişört",
          "is_mandatory": true,
          "approx_cost": 1300,
          "note": "Tahta üzerinde kaymayı ve güneş-rüzgâr yanıklarını önler."
        },
        {
          "item": "Bel trapezi (harness)",
          "is_mandatory": false,
          "approx_cost": 3200,
          "note": "İlk birkaç kursu kol gücünle atlatıp planya aşamasına geçtiğinde alınır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Karada Simülasyon ve Güvenli Yelken Kaldırma Duruşu",
      "duration_minutes": 20,
      "materials_needed": "Spor matı veya düz zemin, 1.5 metrelik bir sopa/paspas sapı, kaymaz çorap veya yalınayak",
      "home_alternative": "Evin salonunda tahta genişliğinde bir dikdörtgeni yere bantla işaretleyip üzerinde yelken kaldırma ve temel duruşu doğrudan deneyebilirsin.",
      "steps": [
        "Yere yaklaşık 80 cm genişliğinde bir dikdörtgen alan çiz ve merkezine ayaklarını omuz hizasında koy.",
        "Dizlerini hafif kırıp kalçanı alçalt, hayali ipi tutarken kollarını düz kilitle ve ağırlığını hafifçe geriye ver.",
        "Sopayı göğüs hizana dik getirip ön elini direğe yakın, arka elini biraz daha geriye yerleştir ('7' duruşu).",
        "Ön kolunu düz tutarken arka elini kendine çekip bırakarak rüzgâr alma ve boşlama hareketini tekrarla.",
        "Aynı pozisyonda yavaşça direğin önünden küçük adımlarla dönerek 180 derece yön değiştirme alıştırması yap."
      ],
      "success_criterion": "Belini bükmeden bacak ağırlığıyla dengede kalabilmek ve el değiştirme sırasını şaşırmamak.",
      "expected_outcome": "Suya indiğinde kas yorgunluğunu yarıya indiren doğru duruş ve yelken kaldırma alışkanlığı.",
      "safety_note": "Suda suya düşerken daima yelkenden ellerini bırakıp tahtanın yanına doğru kontrollü düş; direğin veya bumbanın altına girmemeye dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş ve Çekirdek Dengesi",
        "goal": "Tahta üstü denge ve doğru yelken kaldırma mekaniğini öğrenmek",
        "duration_minutes": 20,
        "activity": "Evde bacak bükme ve düz kolla geriye yaslanma duruşunu 4 set halinde çalış."
      },
      {
        "day": 2,
        "title": "Rüzgâr Penceresi ve Seyir",
        "goal": "Yelkeni rüzgâra göre nereye yatırınca döndüğünü anlamak",
        "duration_minutes": 25,
        "activity": "Direği öne yatırıp rüzgâr altı, geriye yatırıp rüzgâr üstü dönüş şemasını çizip prova et."
      },
      {
        "day": 3,
        "title": "Ayak Hareketleri ve El Geçişi",
        "goal": "Dönüşlerde tahtayı batırmadan küçük adımlar atmak",
        "duration_minutes": 30,
        "activity": "Yerde çizdiğin tahta şablonunda 180 derece dönüş (tack) adımlarını 15 kez tekrar et."
      },
      {
        "day": 4,
        "title": "Kıyı Ekipmanı Tanıma",
        "goal": "Tahta, salma, fin ve yelken kurulumunu görmek",
        "duration_minutes": 35,
        "activity": "Bir sörf merkezine gidip eğitim tahtasının parçalarını ve rig kurulumunu incele."
      },
      {
        "day": 5,
        "title": "Sakin Suda Yelken Kaldırma",
        "goal": "Düşmeden yelkeni sudan alıp ilk metreyi gitmek",
        "duration_minutes": 40,
        "activity": "Eğitmen gözetiminde hafif rüzgârda tahtaya çıkıp iki yana 50'şer metre seyir yap."
      },
      {
        "day": 6,
        "title": "İlk Kontrollü Dönüş",
        "goal": "Başladığın kıyı noktasına geri dönebilmek",
        "duration_minutes": 45,
        "activity": "Direk önünden dönerek rüzgâr üstüne kaybetmeden başlangıç sahiline geri gel."
      },
      {
        "day": 7,
        "title": "Bağımsız Kısa Seyir Turu",
        "goal": "Kesintisiz 10 dakika dengede gidip dönmek",
        "duration_minutes": 55,
        "activity": "Güvenli koy içinde arka arkaya birkaç gidiş-dönüş turu yaparak rüzgârı hisset."
      }
    ],
    "learning_resources": [
      {
        "title": "Rüzgar sörfü nasıl yapılır başlangıç (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=ruzgar%20sorfu%20nasil%20yapilir%20baslangic",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Windsurfing beginner tutorial uphaul tack (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=windsurfing%20beginner%20tutorial%20uphaul%20tack",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yelkeni kollarınla çekmeye çalışıp 10 dakikada ön kollarını kilitlemek.",
      "Yelkeni kendine doğru aşırı çekip rüzgârı kaçırmak ve tahtayı yana devirmek.",
      "Dönüş yaparken gözünü tahtanın burnundan ayırmayıp dengeyi kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk derste suya çok düşüp kollarının hemen yorulması.",
        "solution": "Kollarını değil vücut ağırlığını arkaya vererek asıl; 2. günden itibaren harcadığın güç yarıya düşer."
      },
      {
        "reason": "Ekipman taşımanın ve kurmanın zahmetli görünmesi.",
        "solution": "Başlangıçta malzeme satın alma, kıyıdaki kulüplerde hazır kurulu ekipman kirala."
      },
      {
        "reason": "Kendi şehrinde uygun rüzgârlı koy bulamamak.",
        "solution": "Hafta sonu kampları veya rüzgâr sezonu olan yaz tatillerine yoğunlaştırmış mini programlar planla."
      }
    ]
  },
  "dalga-sorfu": {
    "shortDescription": "Okyanus ya da deniz dalgalarının enerjisini okuyup doğru anda kürek çekerek dalganın yüzünde kaymanın tarifsiz akışını deneyimleyebilirsin. Sabır, zamanlama ve doğanın ritmine uyum sağlamayı öğreten tutkulu bir spordur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.8,
      "creativity": 0.35,
      "physical_movement": 0.95,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.6
    },
    "budget_fix": {
      "monthly_recurring_min": 1500,
      "starter_kit": [
        {
          "item": "Başlangıç dalga sörfü dersi ve köpük sörf tahtası (soft-top) kirası",
          "is_mandatory": true,
          "approx_cost": 3200,
          "note": "İlk aşamada kalın ve yumuşak yüzeyli 8–9 feet köpük tahtalar düşme darbesini azaltır."
        },
        {
          "item": "Likra sörf tişörtü ve ayak tasması (leash) kirası/uyumu",
          "is_mandatory": true,
          "approx_cost": 800,
          "note": "Göğüs sürtünmesini önler ve tahtanın senden uzaklaşmamasını sağlar."
        },
        {
          "item": "Serin sular için 3/2 mm neopren wetsuit",
          "is_mandatory": false,
          "approx_cost": 4500,
          "note": "Karadeniz gibi dalga sezonunun serin olduğu kıyılarda su içinde konfor sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Zemin Üzerinde Akıcı Pop-Up ve Duruş Tekniği",
      "duration_minutes": 20,
      "materials_needed": "Yoga matı veya halı, bant",
      "home_alternative": "Evin ortasındaki bir matı sörf tahtası genişliğinde varsayıp merkez çizgisi işaretleyerek gerçek suya girmeden kas hafızanı kurabilirsin.",
      "steps": [
        "Matın üzerine yüzüstü uzan ve çeneni hafif yukarı kaldırarak ileriye bak.",
        "Altı kez derin ve uzun kol hareketiyle kürek çekme simülasyonu yap.",
        "Ellerini kaburga hizasında yere bastırıp göğsünü kaldır ('kobra' duruşu).",
        "Dizlerini yere değdirmeden kalçanı çevirerek iki ayağını omuz genişliğinde yan duruşa zıplat.",
        "Dizlerin bükülü, ağırlık merkezin alçak ve iki kolun iki yana açık şekilde 5 saniye sabit kal."
      ],
      "success_criterion": "Dizlerin yere hiç değmeden tek hamlede merkez çizgiye dengeli yan duruşa geçebilmek.",
      "expected_outcome": "İlk kırılmış beyaz dalgada (whitewater) sörf tahtasının üzerinde ayakta kayabilmeni sağlayacak pop-up refleksi.",
      "safety_note": "Düştüğünde her zaman kollarınla başını koru, tahtanı asla diğer sörfçülerin önüne bırakma ve rip akıntısı işaretlerini eğitmenden öğren."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duruş Ayarı (Regular/Goofy)",
        "goal": "Öne hangi ayağının geleceğini belirleyip zemin pop-up çalışmak",
        "duration_minutes": 20,
        "activity": "Öne çıkan ayağını test edip mat üzerinde 15 yavaş pop-up tekrarı yap."
      },
      {
        "day": 2,
        "title": "Kürek Çekme ve Omuz Dayanıklılığı",
        "goal": "Tahtada gövdeyi kaldırma ve ritmik kürek çekme gücü kazanmak",
        "duration_minutes": 25,
        "activity": "Yüzüstü sırt ekstansiyonu, şınav ve simüle kürek çekme setleri uygula."
      },
      {
        "day": 3,
        "title": "Dalga ve Rip Akıntısı Okuma",
        "goal": "Kırılan beyaz dalga ile kırılmamış dalga farkını görmek",
        "duration_minutes": 30,
        "activity": "Dalga tahmin haritaları ve rip akıntısından çıkış yönlerini gösteren videoları izle."
      },
      {
        "day": 4,
        "title": "Sörf Etiği ve Güvenlik",
        "goal": "Öncelik kuralını ve güvenli düşme refleksini öğrenmek",
        "duration_minutes": 35,
        "activity": "Denizde çarpışmayı önleyen öncelik kurallarını ve tasma kullanımını not al."
      },
      {
        "day": 5,
        "title": "Sığ Suda Köpük Dalga Yakalama",
        "goal": "Diz hizasında suda ilk tahta üstü kayışı yapmak",
        "duration_minutes": 40,
        "activity": "Bir eğitmenle sığ sahilde kırılmış dalgalarda yüzüstü kayma ve zamanlama çalış."
      },
      {
        "day": 6,
        "title": "İlk Ayakta Kayış Denemeleri",
        "goal": "Köpük dalgada ayağa kalkıp kıyıya kadar dengede gitmek",
        "duration_minutes": 45,
        "activity": "Bel hizası sularda 8–10 dalga yakalayıp pop-up sonrası alçak duruşunu koru."
      },
      {
        "day": 7,
        "title": "Tam Bir Başlangıç Seansı",
        "goal": "Bağımsız dalga seçip keyifli bir seansı tamamlamak",
        "duration_minutes": 55,
        "activity": "Güvenli kum tabanlı sahilde kendi seçtiğin dalgalarla 55 dakikalık pratik yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Dalga sörfü başlangıç dersi pop up (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=dalga%20sorfu%20baslangic%20dersi%20pop%20up",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Beginner surfing pop up tutorial whitewater (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=beginner%20surfing%20pop%20up%20tutorial%20whitewater",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Pop-up sırasında tahtanın kenarlarını tutarak parmaklarını sıkıştırmak ve dengeyi bozmak.",
      "Ayağa kalktıktan sonra bacaklarını tamamen düzleştirip gövdeni dikmek.",
      "Kıyıdan gelen kırılmış dalgaya çok geç kürek çekmeye başlamak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk günlerde sürekli düşüp tuzlu su yutmanın yorucu gelmesi.",
        "solution": "Küçük ve yumuşak kırılan yaz dalgalarıyla başlayıp her seansı 60 dakikayla sınırla."
      },
      {
        "reason": "Yaşadığın yerde her gün uygun dalga oluşmaması.",
        "solution": "Dalga tahmin uygulamalarını izleyip uygun günlerde kıyıya çık, dalgasız günlerde denge tahtasıyla çalış."
      },
      {
        "reason": "Kendi başına açılmanın güvensiz hissettirmesi.",
        "solution": "Kıyıdaki sörf okullarının grup seanslarına katılarak güvenli bölgede kal."
      }
    ]
  },
  "tuplu-dalis": {
    "shortDescription": "Su altında yalnızca kendi nefesinin sesini dinleyerek yerçekimsizmiş gibi süzülebilir, batıkların ve resif canlılarının sessiz dünyasına misafir olabilirsin. Kontrollü nefes, farkındalık ve doğaya saygıyı birleştiren eşsiz bir keşif deneyimidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.15,
      "physical_movement": 0.7,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 2000,
      "starter_kit": [
        {
          "item": "Deneme dalışı veya 1 yıldız temel dalış kursu paketi (tüm ağır ekipman dahil)",
          "is_mandatory": true,
          "approx_cost": 8500,
          "note": "Tüp, regülatör, BCD yelek ve elbise dalış merkezince sağlanır; önce sertifika eğitimi al."
        },
        {
          "item": "Yüz yapına uygun kişisel silikon dalış maskesi ve şnorkel",
          "is_mandatory": true,
          "approx_cost": 1600,
          "note": "Su sızdırmayan kişisel maske dalış konforunun yarısıdır; kayışsız vakum testiyle seç."
        },
        {
          "item": "Dalış bilgisayarı (saat)",
          "is_mandatory": false,
          "approx_cost": 7500,
          "note": "Başlangıç kursunda eğitmen veya kiralık bilgisayar yeter; sertifika sonrası alınır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kulak Eşitleme ve Sualtı El İşaretleri Hazırlığı",
      "duration_minutes": 20,
      "materials_needed": "Dalış maskesi (varsa), ayna, sualtı el işaretleri listesi",
      "home_alternative": "Evde masken yoksa sadece ayna karşısında el işaretlerini ve burun sıkıp nazikçe kulak eşitleme hissini (yutkunma veya hafif hava basıncı) deneyebilirsin.",
      "steps": [
        "Maskeyi kayışını geçirmeden yüzüne bastır ve burnundan hafifçe nefes çek; ellerini bıraktığında yüzünde vakumla kalıyorsa kalıp uygundur.",
        "Burnunu iki parmağınla kapatıp ağzın kapalıyken çok hafifçe hava iterek kulak zarının 'tık' diye eşitlendiğini hisset.",
        "Ayna karşısında 6 temel el işaretini (OK, Sorun Var, Yukarı, Aşağı, Eşitleme Yapamıyorum, Hava Durumu) sırayla uygula.",
        "3 saniye yavaş burunsuz ağızdan nefes alıp 4 saniye yavaş nefes verme ritmini 2 dakika boyunca sürdür.",
        "Aşağıdaki kontrol sorusuyla acil durumda 'asla nefes tutma' altın kuralını zihnine kaydet."
      ],
      "success_criterion": "El işaretlerini düşünmeden gösterebilmek ve yavaş, kesintisiz ağız nefesi ritmini koruyabilmek.",
      "expected_outcome": "İlk deneme dalışı veya havuz eğitiminde su altına indiğinde tamamen rahat ve hazırlıklı olman.",
      "safety_note": "Tüplü dalışta en önemli kural su altında asla nefesini tutmamaktır; ayrıca soğuk algınlığı veya burun tıkanıklığı varken kesinlikle dalma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dalış Kuralları ve Basınç",
        "goal": "Su altında basınç değişimi ve nefes tutmama kuralını kavramak",
        "duration_minutes": 20,
        "activity": "Başlangıç dalış teorisinden Boyle yasası ve kulak eşitleme mantığını oku."
      },
      {
        "day": 2,
        "title": "Sualtı İletişim Dili",
        "goal": "Temel 12 dalış el işaretini ezberlemek",
        "duration_minutes": 25,
        "activity": "İşaretleri bir arkadaşınla sessiz iletişim oyunu şeklinde prova et."
      },
      {
        "day": 3,
        "title": "Ekipman Bileşenlerini Tanıma",
        "goal": "Tüp, regülatör, ahtapot, manometre ve BCD görevlerini öğrenmek",
        "duration_minutes": 30,
        "activity": "Bir başlangıç kurs içeriğinden ekipman montaj sırasını adım adım takip et."
      },
      {
        "day": 4,
        "title": "Yavaş Nefes ve Kalp Ritmi",
        "goal": "Sualtı hava tüketimini azaltacak derin sakin nefes alışkanlığı kurmak",
        "duration_minutes": 35,
        "activity": "Ağızdan yavaş ve derin nefes alıp verme egzersizi ile sakinleşme pratiği yap."
      },
      {
        "day": 5,
        "title": "Maske Seçimi ve Kurumu",
        "goal": "Doğru kişisel maske seçimi ve buğu önleme yöntemini bilmek",
        "duration_minutes": 40,
        "activity": "Bir dalış mağazasında veya okulunda yüzüne oturan maske kalıbını test et."
      },
      {
        "day": 6,
        "title": "Sağlık Formu ve Okul Planlaması",
        "goal": "Yetkili bir dalış merkezi seçip tıbbi uygunluk beyanını incelemek",
        "duration_minutes": 45,
        "activity": "TSSF/CMAS veya PADI/SSI yetkili dalış okullarını araştırıp deneme veya 1 yıldız takvimini netleştir."
      },
      {
        "day": 7,
        "title": "İlk Sığ Su veya Deneme Dalışı",
        "goal": "Eğitmenle birebir kontrollü ilk sualtı nefesini deneyimlemek",
        "duration_minutes": 60,
        "activity": "Sığ su ya da havuz çalışmasında regülatörle nefes alma ve yüzerlilik hissini yaşa."
      }
    ],
    "learning_resources": [
      {
        "title": "Tüplü dalış nasıl yapılır ilk dalış (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=tuplu%20dalis%20nasil%20yapilir%20ilk%20dalis",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Scuba diving basics for beginners hand signals (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=scuba%20diving%20basics%20for%20beginners%20hand%20signals",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kulak ağrısı başlayana kadar bekleyip sonra zorla eşitlemeye çalışmak.",
      "Sualtında kollarınla yüzmeye çalışıp havayı çabuk tüketmek (yalnızca palet kullanmalısın).",
      "Deniz dibine veya mercanlara dokunup hem ekosisteme hem kendine zarar vermek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk deneme dalışında maskeye su girmesi veya derinlik korkusu yaşamak.",
        "solution": "Açık deniz yerine önce 1.5 metrelik berrak sığ suda veya havuzda yavaşça alış."
      },
      {
        "reason": "Tüm dalış ekipmanlarının çok pahalı olduğunu sanmak.",
        "solution": "Ağır ekipmanları satın almak zorunda değilsin; gittiğin her dalış merkezinden kiralayabilirsin."
      },
      {
        "reason": "Sadece yaz tatillerinde dalış yapılabilmesi.",
        "solution": "Yurt içi dalış kulüplerinin hafta sonu turlarına katılarak düzenli dalış arkadaşı grubu kur."
      }
    ]
  },
  "snorkelle-sualti-gozlemi": {
    "shortDescription": "Ağır tüpler veya uzun eğitimler olmadan yalnızca bir maske ve şnorkelle kıyı şeridindeki kayalıkların renkli yaşamını izleyebilirsin. Su yüzeyinde süzülürken balıkları, deniz çayırlarını ve ışığın su altındaki oyunlarını yakından keşfetmenin en erişilebilir yoludur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.55,
      "creativity": 0.15,
      "physical_movement": 0.7,
      "discovery_curation": 0.9,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Silikon etekli temperli cam maske ve kuru valfli şnorkel",
          "is_mandatory": true,
          "approx_cost": 1250,
          "note": "Ucuz plastik yerine yumuşak silikon maske ve su girişini kesen kuru valfli şnorkel seç."
        },
        {
          "item": "Kısa esnek şnorkel paleti",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Akıntıya karşı yorulmadan dengede kalmanı ve sessizce ilerlemeni sağlar."
        },
        {
          "item": "Uzun kollu UV korumalı yüzme tişörtü (rashguard)",
          "is_mandatory": false,
          "approx_cost": 750,
          "note": "Su yüzeyinde sırtın güneş yanığından korunmasını sağlar; krem denizi kirletmez."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sığ Kıyı Kayalıklarında 5 Canlı Türü Tanıma Turu",
      "duration_minutes": 25,
      "materials_needed": "Buğusu alınmış maske, şnorkel, palet (veya yüzme ayakkabısı)",
      "home_alternative": "Denize ulaşamadığın günlerde yaşadığın bölgenin yaygın kıyı balıkları rehberini açıp karagöz, sarpa, lapin ve deniz kestanesi görsellerini ayırt etmeyi çalış.",
      "steps": [
        "Maskenin içine ince bir kat buğu önleyici sürüp deniz suyuyla hafifçe çalkala.",
        "Bel hizası suda durup maskeyi tak, şnorkelin ağızlığını dişlerinle sıkmadan dudaklarınla kavra.",
        "Yüzünü suya bırakıp kollarını yanlara sal, yavaş ve derin ağız nefesi alırken gövdenin su üstünde kendiliğinden kaldığını hisset.",
        "Kayalık kıyı şeridini takip ederek ellerini kullanmadan yalnızca nazik palet vuruşlarıyla ilerle.",
        "Gördüğün en az beş farklı sualtı canlısını veya bitkisini (balık, yengeç, deniz yıldızı, Posidonia çayırı) zihnine veya kıyıya çıkınca not defterine kaydet."
      ],
      "success_criterion": "20 dakika boyunca maske buğulanmadan ve nefes kesilmeden su üstünde sakin kalıp canlıları gözlemlemek.",
      "expected_outcome": "Her sahil ziyaretini canlı bir akvaryum keşfine dönüştüren stressiz sualtı gözlemi.",
      "safety_note": "Kayalıklara yakın yüzerken dalgaların seni keskin taşlara veya deniz kestanelerine itmemesi için en az bir kol boyu mesafe bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Maske Bakımı ve Uyum",
        "goal": "Sızdırmazlık ve buğu önleme hazırlığını tamamlamak",
        "duration_minutes": 15,
        "activity": "Maskenin iç camını temizle, yüzüne vakumla oturup oturmadığını ve kayış ayarını test et."
      },
      {
        "day": 2,
        "title": "Akdeniz ve Ege Canlı Rehberi",
        "goal": "Kıyı sularında sık görülen 10 balık ve omurgasız türünü tanımak",
        "duration_minutes": 20,
        "activity": "Karagöz, melanur, papağan balığı, deniz hıyarı ve mürekkep balığı fotoğraflarını incele."
      },
      {
        "day": 3,
        "title": "Şnorkel Nefesi ve Tahliye",
        "goal": "Şnorkel içine giren suyu paniklemeden boşaltmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Sığ suda veya havuzda şnorkeli bilerek suyla doldurup tek güçlü nefesle temizleme pratiği yap."
      },
      {
        "day": 4,
        "title": "Sessiz Palet Tekniği",
        "goal": "Balıkları ürkütmeden su yüzeyinde ilerlemek",
        "duration_minutes": 25,
        "activity": "Dizleri kırmadan kalçadan uzun ve su dışına sıçratmayan palet vuruşlarını dene."
      },
      {
        "day": 5,
        "title": "Kayalık Kenarı Gözlemi",
        "goal": "Kumluk ve kayalık habitat farkını görmek",
        "duration_minutes": 30,
        "activity": "Sabah sakinliğinde bir kayalık kenarında 30 dakika boyunca yavaşça süzül."
      },
      {
        "day": 6,
        "title": "Doğa Gözlem Notları",
        "goal": "Görülen türlerin davranışlarını ayırt etmek",
        "duration_minutes": 30,
        "activity": "Bir kayanın çevresinde beslenen balık sürüsünü hareket etmeden 5 dakika boyunca izle."
      },
      {
        "day": 7,
        "title": "Yeni Koy Keşif Turu",
        "goal": "Tam donanımla keyifli bir kıyı şeridi gözlemi yapmak",
        "duration_minutes": 40,
        "activity": "Berrak ve sakin bir koyda kıyı boyunca ilerleyip gördüğün tüm türlerin listesini çıkar."
      }
    ],
    "learning_resources": [
      {
        "title": "Şnorkel maske nasıl kullanılır buğu önleme (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=%C5%9Fnorkel%20maske%20nasil%20kullanilir%20bugu%20onleme",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Snorkeling tips for beginners breathing clearing (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=snorkeling%20tips%20for%20beginners%20breathing%20clearing",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Full-face (tam yüz) ucuz maskelerle derin nefes alıp karbondioksit birikmesi yaşamak (klasik maske ve ayrı şnorkel daha güvenlidir).",
      "Kolları ve bacakları çok hızlı çırpıp suyu bulandırarak tüm balıkları kaçırmak.",
      "Gözlük kayışını aşırı sıkarak yüzünde iz bırakıp silikonun su sızdırmasına yol açmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk denemede şnorkelden su yutup korkmak.",
        "solution": "Başını suya daldırmadan önce bel hizasında durup kuru valfli şnorkelle 5 dakika nefes alışkanlığı kazan."
      },
      {
        "reason": "Sualtında sadece gri taşlar görüp sıkılmak.",
        "solution": "Kumluk plajların ortası yerine deniz çayırlarıyla kayalıkların buluştuğu sabah saatlerini seç."
      },
      {
        "reason": "Deniz mevsiminin kısa olması.",
        "solution": "İnce bir kısa wetsuit veya şort-üst neopren ile bahar aylarında da sualtı gözlemini uzat."
      }
    ]
  },
  "binicilik": {
    "shortDescription": "Yüzlerce kiloluk bir atla yalnızca duruşun, bacak temasın ve sessiz işaretlerinle ortak bir ritim yakalayabilirsin. Denge, özgüven ve bir canlıyla kurulan güçlü empati duygusunu bir araya getiren asil bir açık hava sporudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.15,
      "physical_movement": 0.85,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 3000,
      "starter_kit": [
        {
          "item": "Başlangıç manej binicilik ders paketi (4–5 ders)",
          "is_mandatory": true,
          "approx_cost": 4800,
          "note": "Eğitmen ve lonj ipi gözetiminde temel dengeyi kurmadan tek başına araziye çıkma."
        },
        {
          "item": "Kişisel güvenlik kaskı (tog)",
          "is_mandatory": true,
          "approx_cost": 1900,
          "note": "Baş ölçüne tam oturan kask ilk derslerde ödünç alınsa da hijyen ve güvenlik için kişisel olması idealdir."
        },
        {
          "item": "Topuklu bilekli binici botu veya çizmesi",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "Hafif topuk, ayağının üzenginin içinden tamamen kayıp sıkışmasını engeller."
        },
        {
          "item": "Diz içi destekli binici pantolonu (külot) ve eldiven",
          "is_mandatory": false,
          "approx_cost": 1500,
          "note": "İlk aşamada esnek dikişsiz tayt/eşofmanla da idare edilebilir; sürtünmeyi azaltır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Atla Tanışma, Tımar ve İlk Lonj Adeta Duruş Çalışması",
      "duration_minutes": 25,
      "materials_needed": "Kask (kulüpten veya kişisel), topuklu kapalı ayakkabı, esnek pantolon",
      "home_alternative": "Manej öncesinde evde bir sandalyenin tersine oturup topuklarını aşağı basarak, sırtını dikleştirip omuzlarını gevşeterek temel binici duruşunu (kulak-omuz-kalça-topuk hizası) çalışabilirsin.",
      "steps": [
        "Atın kör noktası olan tam önüne veya arkasına geçmeden, sol omuz hizasından yumuşak bir sesle yaklaş ve boynunu okşa.",
        "Eğitmen eşliğinde fırçayla atın sırt ve omuz bölgesini tarayarak dokunma bağını kur.",
        "Binek taşından destek alarak sol ayağını üzengiye geçir ve eyere nazikçe otur.",
        "Kulak, omuz, kalça ve topuğun aynı dikey çizgide hizalandığından emin olup topuklarını hafifçe aşağı bastır.",
        "Eğitmenin lonj ipiyle yönlendirdiği adeta yürüyüşte 10 dakika boyunca ellerini beline koyup atın salınımını kalçanla hisset."
      ],
      "success_criterion": "Dizginlerden destek almadan atın adeta yürüyüşünde omuzları gevşek ve topukları aşağıda dengede durabilmek.",
      "expected_outcome": "Atla ilk güven bağını kurduğun ve eyer üzerindeki temel denge hattını kavradığın başlangıç seansı.",
      "safety_note": "Kasksız ve kapalı topuklu ayakkabısız asla ata binme; dizginleri eline dolama ve ahır koridorunda ani gürültü yapma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "At Davranışları ve Güvenlik",
        "goal": "Atın görüş açısı, kulak işaretleri ve güvenli yaklaşımı öğrenmek",
        "duration_minutes": 20,
        "activity": "Atların beden dilini (kulakların öne ve geriye yatması anlamını) araştır."
      },
      {
        "day": 2,
        "title": "Binici Duruşu ve Esneme",
        "goal": "İç bacak ve kalça esnekliğini hazırlamak",
        "duration_minutes": 20,
        "activity": "Kalça açıcı germe hareketleri ve topuk aşağıda denge egzersizleri yap."
      },
      {
        "day": 3,
        "title": "Donanım ve Eyer Parçaları",
        "goal": "Eyer, kolan, üzengi, kantarma ve dizgin görevlerini tanımak",
        "duration_minutes": 25,
        "activity": "İngiliz tipi binicilik eyer takımı bileşenlerini görsel üzerinden incele."
      },
      {
        "day": 4,
        "title": "Kulüp ve Ahır Ziyareti",
        "goal": "Güvenilir bir manej ve eğitim ortamı seçmek",
        "duration_minutes": 25,
        "activity": "Çevrendeki bir binicilik tesisini gezip eğitim alanlarını ve atların bakımını gözlemle."
      },
      {
        "day": 5,
        "title": "Tımar ve İlk Biniş (Lonj)",
        "goal": "Eğitmen kontrolünde adeta yürüyüşte denge kurmak",
        "duration_minutes": 30,
        "activity": "İlk 30 dakikalık lonj dersinde atı hazırlama ve adeta dengede kalma çalışması yap."
      },
      {
        "day": 6,
        "title": "Hafif Tırıs Ritim Alıştırması",
        "goal": "İkinci derste otur-kalk tırıs temposunu yakalamak",
        "duration_minutes": 30,
        "activity": "Lonjda eğitmen komutuyla '1-2' ritminde eyerden hafifçe kalkıp oturmayı dene."
      },
      {
        "day": 7,
        "title": "Yönlendirme ve Durdurma",
        "goal": "Dizgin ve baldır yardımlarıyla basit yön vermeyi kavramak",
        "duration_minutes": 40,
        "activity": "Manej içinde dönüş, duruş ve yeniden yürüyüş komutlarını pekiştiren dersini tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Binicilik başlangıç dersleri duruş ve tırıs (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=binicilik%20baslangic%20dersleri%20durus%20ve%20tiris",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Horseback riding for beginners posture posting trot (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=horseback%20riding%20for%20beginners%20posture%20posting%20trot",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Öne doğru kambur eğilip yere bakarak ağırlık merkezini atın boynuna yığmak.",
      "Üzengiyi parmak ucu yerine ayağın tam ortasına geçirip düşme anında takılma riski oluşturmak.",
      "Atı durdurmak veya döndürmek için dizginleri sertçe çekmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk derslerden sonra iç bacak kaslarının çok ağrıması.",
        "solution": "Haftada bir dersle başlayıp aralarda hafif yürüyüş ve esneme yaparak kasların adaptasyonuna süre tanı."
      },
      {
        "reason": "Manej derslerinin yüksek bütçe gerektirmesi.",
        "solution": "Çoklu ders paketlerinden yararlan veya at bakımına yardımcı olunan kulüp gönüllülüklerini araştır."
      },
      {
        "reason": "Hızlı tempoya geçince kontrolü kaybetme korkusu.",
        "solution": "Kendini tamamen rahat hissedene kadar lonj ipiyle kontrollü daire içinde kalmaktan çekinme."
      }
    ]
  },
  "alp-kayagi": {
    "shortDescription": "Karlı dağ yamaçlarından aşağı kayarken ağırlığını doğru yöne verip temiz dönüşler çizmenin hızını ve kış güneşinin ferahlığını yaşayabilirsin. Bacak gücü, soğukkanlılık ve ritmik dengeyi birleştiren klasik bir kış sporudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.2,
      "physical_movement": 0.95,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 3500,
      "starter_kit": [
        {
          "item": "Başlangıç seviye kayak dersi (1–2 saat birebir veya küçük grup)",
          "is_mandatory": true,
          "approx_cost": 2500,
          "note": "İlk gün profesyonel eğitimle kar sapanı ve frenlemeyi öğrenmek sakatlanma riskini önler."
        },
        {
          "item": "Kayak takımı, baton ve bot günlük kirası",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "İlk birkaç sezonda kendi takımını taşımak yerine pist başında boyuna göre kiralamak çok daha pratiktir."
        },
        {
          "item": "Su geçirmez kayak eldiveni ve kar gözlüğü (goggle)",
          "is_mandatory": true,
          "approx_cost": 1600,
          "note": "Kiralanmayan kişisel ekipmanlardır; rüzgâr ve UV yansımasına karşı gözlerini korur."
        },
        {
          "item": "Kayak kaskı ve termal içlik katmanı",
          "is_mandatory": false,
          "approx_cost": 2100,
          "note": "Kaskı kayak kiralama yerinden ekleyebilir, terletmeyen termal içlikle soğuğu kesersin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kayak Öncesi Kar Sapanı ve Ağırlık Aktarımı Hazırlığı",
      "duration_minutes": 20,
      "materials_needed": "Spor ayakkabı veya kalın çorap, iki sopa/şemsiye (baton temsili)",
      "home_alternative": "Evde kaymaz bir halının üzerinde kayak botu varmış gibi kaval kemiklerini öne yaslayarak kar sapanı ve sağ-sol ağırlık aktarımını doğrudan çalışabilirsin.",
      "steps": [
        "Ayak uçlarını birbirine yaklaştırıp topuklarını dışa açarak geniş bir 'V' (pizza dilimi) şekli oluştur.",
        "Dizlerini hafifçe öne kırıp kaval kemiklerini ileri bastırarak atletik öne eğimli duruşa geç.",
        "Sağa dönmek için ağırlığını tamamen sol ayağına, sola dönmek için sağ ayağına ver (dış kayak kuralı).",
        "Gözlerini ayak uçlarına değil, 10 metre ilerideki hayali pist hattına odakla.",
        "Yana doğru oturur gibi yumuşak düşüş yapıp ayaklarını paralel tutarak ellerinle yerden kalkma hareketini dene."
      ],
      "success_criterion": "Geriye yaslanmadan, dizler bükülü şekilde sağ-sol ağırlık değişimini akıcı yapabilmek.",
      "expected_outcome": "İlk pist gününde bebek pistinde kontrollü yavaşlayıp durabilmeni sağlayan temel kas koordinasyonu.",
      "safety_note": "Pistte kasksız kayma, hızını her zaman durabileceğin seviyede tut ve durduğun zaman pist ortasında değil kenarda bekle."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kar Sapanı ve Duruş",
        "goal": "Frenleme pozisyonu ve öne eğimli ağırlık merkezini öğrenmek",
        "duration_minutes": 20,
        "activity": "Evde ayna karşısında atletik kayak duruşu ve kar sapanı (pizza) pratiği yap."
      },
      {
        "day": 2,
        "title": "Bacak Güçlendirme Hazırlığı",
        "goal": "Pistte bacak yanmasını azaltacak temel kuvveti kurmak",
        "duration_minutes": 25,
        "activity": "Duvar oturuşu (wall sit), squat ve yan denge sıçramalarıyla 25 dakika antrenman yap."
      },
      {
        "day": 3,
        "title": "Dış Kayakla Dönüş Mantığı",
        "goal": "Sağa dönerken neden sol bacağa basıldığını kavramak",
        "duration_minutes": 30,
        "activity": "Eğitim videolarından kar sapanı dönüşü ve paralel geçiş tekniklerini izle."
      },
      {
        "day": 4,
        "title": "Giyim ve Katman Planı",
        "goal": "Terletmeyen ve rüzgâr geçirmeyen 3 katmanlı giyim hazırlamak",
        "duration_minutes": 35,
        "activity": "Termal içlik, polar ara katman ve su geçirmez dış katman kombinasyonunu kontrol et."
      },
      {
        "day": 5,
        "title": "Pist Kuralları ve Telesiyej",
        "goal": "FIS pist öncelik kurallarını ve teleferiğe biniş-inişi öğrenmek",
        "duration_minutes": 40,
        "activity": "Öndeki kayakçıya öncelik kuralını ve telesiyejden kalkış tekniğini incele."
      },
      {
        "day": 6,
        "title": "İlk Bebek Pisti Dersi",
        "goal": "Gerçek karda kayıp kar sapanıyla tam durmak",
        "duration_minutes": 45,
        "activity": "Bir kayak merkezinin başlangıç pistinde eğitmenle ilk kontrollü inişlerini yap."
      },
      {
        "day": 7,
        "title": "İlk Mavi Pist İnişi",
        "goal": "Geniş 'S' dönüşleriyle hızı kontrol ederek uzun bir pisti bitirmek",
        "duration_minutes": 60,
        "activity": "Kolay (yeşil/mavi) bir pistten düşmeden veya kontrollü duraklamalarla baştan sona in."
      }
    ],
    "learning_resources": [
      {
        "title": "Kayak nasıl yapılır başlangıç kar sapanı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kayak%20nasil%20yapilir%20baslangic%20kar%20sapani",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Beginner ski lesson snowplow turns posture (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=beginner%20ski%20lesson%20snowplow%20turns%20posture",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Korkup arkaya yaslanarak kayakların ön kontrolünü tamamen kaybetmek.",
      "Düz inerken hızlanıp fren yapmaya çok geç başlamak.",
      "İlk gün arkadaşlarınla doğrudan dik kırmızı veya siyah pistlere çıkmaya çalışmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk gün sık düşüp bacakların ertesi gün tutulması.",
        "solution": "Önceki hafta evde wall sit ve squat yap; pistte ise her 2 inişte bir kısa su molası ver."
      },
      {
        "reason": "Kış tatili ve skipass maliyetlerinin yüksek gelmesi.",
        "solution": "Sezon başı veya hafta içi günübirlik kulüp turlarını değerlendirip ekipmanı kirala."
      },
      {
        "reason": "Kayak botlarının ayağı aşırı sıkması ve rahatsızlık vermesi.",
        "solution": "Kiralarken kendi ayak numaranı doğru söyle, ince tek kat çorap giy ve alt klipsleri aşırı sıkma."
      }
    ]
  },
  "snowboard": {
    "shortDescription": "İki ayağın tek bir tahtaya bağlıyken karlı yamaçlardan sörf yapar gibi yan yan süzülerek hem akışı hem heyecanı yakalayabilirsin. İlk günlerin ardından ritmini bulduğunda yumuşak dönüşlerle dağların tadını çıkarmanı sağlar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.8,
      "creativity": 0.3,
      "physical_movement": 0.95,
      "discovery_curation": 0.4,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 3500,
      "starter_kit": [
        {
          "item": "Temel snowboard dersi (2 saatlik başlangıç eğitimi)",
          "is_mandatory": true,
          "approx_cost": 2600,
          "note": "Kenar takılmasını (catch an edge) önlemenin mantığını bir eğitmenle öğrenmek ilk günü kurtarır."
        },
        {
          "item": "Snowboard tahtası, bağlama ve bot kirası",
          "is_mandatory": true,
          "approx_cost": 1900,
          "note": "Boyuna (çene-burun arası) ve baskın ayağına (Regular/Goofy) göre ayarlanır."
        },
        {
          "item": "Bilek koruyucu, kask kirası ve kar gözlüğü (goggle)",
          "is_mandatory": true,
          "approx_cost": 1700,
          "note": "Düşüşlerde bilek incinmesini önlemek için bileklik başlangıçta çok kritiktir."
        },
        {
          "item": "Dolgulu koruma şortu (impact shorts)",
          "is_mandatory": false,
          "approx_cost": 1400,
          "note": "İlk günlerde topuk kenarı düşüşlerinde kuyruk sokumu ağrısını ciddi ölçüde azaltır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Regular/Goofy Tespiti ve Topuk-Parmak Kenarı Dengesi",
      "duration_minutes": 20,
      "materials_needed": "Halı veya yoga matı, çorap",
      "home_alternative": "Evin zemininde ayaklarını omuz genişliğinden biraz fazla açarak snowboard duruşuna geçip kenar basma hissini doğrudan çalışabilirsin.",
      "steps": [
        "Çorapla parlak zeminde kayıyormuş gibi dur veya arkadaşın seni hafifçe öne itsin; öne attığın ayağın ön ayağın olsun (sol ise Regular, sağ ise Goofy).",
        "Mat üzerine yan dur, dizlerini kırıp kollarını tahtanın iki ucuna paralel aç.",
        "Parmak uçlarını yukarı kaldırıp tüm ağırlığını topuk kenarına vererek 10 saniye 'yaprak düşüşü' dengesinde kal.",
        "Sonra yavaşça dizlerini öne itip topuklarını kaldırarak parmak ucu kenarına geç ve 10 saniye bekle.",
        "Düşme simülasyonunda elleri açık yere koymak yerine yumruk yapıp sırt veya ön kol üzerine alçaktan çömelerek düş."
      ],
      "success_criterion": "Ön ayağını netleştirmek ve kolları açmadan çömelerek güvenli düşüş pozisyonunu refleks haline getirmek.",
      "expected_outcome": "İlk pist saatinde düşme korkusunu yenerek topuk kenarında kayma ('falling leaf') hareketini hızla kavraman.",
      "safety_note": "Snowboarda başlarken kask ve bilek koruyucu takmadan piste çıkma; pist ortasında oturarak bağlama takma, kenara çekil."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Baskın Ayak ve Temel Duruş",
        "goal": "Regular/Goofy yönünü ve geniş diz bükülü duruşu oturtmak",
        "duration_minutes": 20,
        "activity": "Ön ayağını belirle ve ayna karşısında kambur durmadan omuz-tahta paralelliği çalış."
      },
      {
        "day": 2,
        "title": "Güvenli Düşme ve Kalkma",
        "goal": "Bilekleri koruyarak düşmeyi ve diz üstünden kalkmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Yumuşak bir mat üstünde el açmadan yuvarlanma ve çömelerek kalkma pratiği yap."
      },
      {
        "day": 3,
        "title": "Topuk ve Parmak Kenarı Mantığı",
        "goal": "Kenar takılmasının neden oluştuğunu ve nasıl önlendiğini anlamak",
        "duration_minutes": 30,
        "activity": "Topuk kenarı (heel edge) ve parmak kenarı (toe edge) geçiş videolarını izle."
      },
      {
        "day": 4,
        "title": "Tek Bağlama İle Kayma (Skating)",
        "goal": "Telesiyejden inişte arka ayak boşken denge korumak",
        "duration_minutes": 35,
        "activity": "Evde tek ayak üzerinde dengede kalıp diğer ayakla itme hareketini simüle et."
      },
      {
        "day": 5,
        "title": "Merkez Bacak ve Gövde Gücü",
        "goal": "Baldır ve karın kaslarını pist yüküne hazırlamak",
        "duration_minutes": 40,
        "activity": "Baldır kaldırma (calf raise), plank ve squat egzersizlerinden oluşan 40 dakikalık hazırlık yap."
      },
      {
        "day": 6,
        "title": "İlk Bebek Pisti Dersi",
        "goal": "Topuk kenarında frenleyerek 'yaprak düşüşü' ile inmek",
        "duration_minutes": 45,
        "activity": "Eğitmen eşliğinde eğimi az pistte topuk kenarı freni ve yan yan kayışı çalış."
      },
      {
        "day": 7,
        "title": "İlk Bağlantılı Dönüşler",
        "goal": "Topuktan parmak kenarına geçerek 'S' çizmeye başlamak",
        "duration_minutes": 60,
        "activity": "Geniş ve sakin bir başlangıç pistinde ilk kenar değiştirme dönüşlerini dene."
      }
    ],
    "learning_resources": [
      {
        "title": "Snowboard nasıl yapılır başlangıç dersi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=snowboard%20nasil%20yapilir%20baslangic%20dersi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Snowboarding for beginners heel toe edge turns (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=snowboarding%20for%20beginners%20heel%20toe%20edge%20turns",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ön ayağından ağırlığı çekip arka bacakla tahtayı süpürmeye çalışarak kontrolden çıkmak.",
      "Dönüş sırasında tahtayı düzleştirip karşı kenarı kara saplamak.",
      "İlk kez çıkarken arkadaşların yanında ders almadan doğrudan piste girmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk 2 gün çok sık düşüp kalça ve bileklerin ağrıması.",
        "solution": "Snowboard öğrenme eğrisi ilk iki gün diktir ama 3. günde hızla açılır; ilk 3 gün bileklik ve koruma şortu kullan."
      },
      {
        "reason": "Her iniş öncesi oturup bağlama takmanın yorucu gelmesi.",
        "solution": "Parmak kenarına dönüp diz üstünden ayağa kalkmayı öğrendiğinde enerjinin yarısını korursun."
      },
      {
        "reason": "Kayak merkezine ulaşımın zor olması.",
        "solution": "Sezon boyu düzenlenen kulüp ve üniversite otobüs turlarına katılarak lojistiği kolaylaştır."
      }
    ]
  },
  "magaracilik": {
    "shortDescription": "Yeraltının milyonlarca yılda şekillenen sarkıtlı koridorlarında kafa fenerinin ışığıyla ilerleyerek tamamen farklı bir gezegene adım atabilirsin. Sabır, ekip güveni ve doğa tarihine dokunma hissini birleştiren keşif dolu bir tutkudur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.15,
      "physical_movement": 0.85,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.3,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 800,
      "starter_kit": [
        {
          "item": "Dayanıklı dağcılık/mağara kaskı ve su geçirmez kafa feneri",
          "is_mandatory": true,
          "approx_cost": 2100,
          "note": "Karanlıkta kafa darbesini önler; yanında mutlaka ikinci bir yedek fener ve pil taşı."
        },
        {
          "item": "Çamur tutmayan dayanıklı tulum/iş pantolonu ve tırtıklı taban bot",
          "is_mandatory": true,
          "approx_cost": 1400,
          "note": "Islak ve çamurlu kayalarda kaymaz tutuş ve sürtünmeye karşı koruma sağlar."
        },
        {
          "item": "Yerel mağaracılık kulübü başlangıç etkinliği/eğitimi katılım payı",
          "is_mandatory": true,
          "approx_cost": 900,
          "note": "İpsiz yatay mağaralara dahi daima yetkili kulüp ekibiyle ve eğitimle girilmelidir."
        },
        {
          "item": "Tek ip tekniği (SRT) emniyet kemeri ve jumar seti",
          "is_mandatory": false,
          "approx_cost": 7500,
          "note": "Dikey inişli mağaralara geçmeden önce kulüp eğitiminde ekipmanla tanıştıktan sonra alınır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kulüp Öncesi Ekipman Kontrolü ve 3 Nokta Temas Tırmanışı",
      "duration_minutes": 20,
      "materials_needed": "Kafa feneri (veya el feneri), kask veya sağlam bere, dayanıklı eldiven",
      "home_alternative": "Evde loş bir ortamda kafa feneriyle sırt çantanı üç ışık kaynağı kuralına göre hazırlamayı ve karanlıkta el yordamı olmadan çanta içi düzeni kurmayı çalışabilirsin.",
      "steps": [
        "Sırt çantanda üç ayrı kaynak olacak şekilde ana feneri, yedek feneri ve pilleri su geçirmez poşete yerleştir.",
        "Bir parktaki ya da doğa yürüyüşündeki alçak büyük bir kaya üzerinde eller ve ayaklarla 'daima 3 nokta temas' (aynı anda sadece 1 el veya 1 ayak hareket eder) yürüyüşünü dene.",
        "Karanlık bir odada feneri başkalarının gözüne tutmadan yalnızca bastığın yerin 2 metre önüne odaklama alıştırması yap.",
        "Mağaracılıkta hiçbir sarkıta dokunulmaması (el yağının mineral oluşumunu durdurması) kuralını ekip ilkelerine ekle.",
        "Yakındaki yerel mağaracılık kulübüne ilk tanışma toplantısı için mesaj gönder."
      ],
      "success_criterion": "Çantanı 3 ışık kaynağı ve termal katmanla eksiksiz hazırlayıp kulüp tanışma etkinliğine katılmaya hazır olmak.",
      "expected_outcome": "İlk kulüp gezisine bilinçli, donanımlı ve doğa koruma kurallarına hâkim bir aday olarak başlaman.",
      "safety_note": "Asla tek başına veya eğitimsiz olarak vahşi mağaralara girme; yağışlı havalarda yeraltı su baskını riskine karşı kulüp rehberliğine uy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Mağara Türleri ve Güvenlik",
        "goal": "Yatay ve dikey mağaralar arasındaki farkı ve 'asla yalnız girme' kuralını öğrenmek",
        "duration_minutes": 20,
        "activity": "Türkiye'deki mağaracılık federasyonu ve kulüplerin temel güvenlik ilkelerini oku."
      },
      {
        "day": 2,
        "title": "Kıyafet ve Işık Sistemi",
        "goal": "Pamuksuz katmanlı giyim ve 3 ışık kaynağını planlamak",
        "duration_minutes": 25,
        "activity": "Termal içlik, dizlik, eldiven ve fener listesi çıkar."
      },
      {
        "day": 3,
        "title": "Mağara Etiği ve Ekosistem",
        "goal": "Sarkıt, dikit ve yarasa kolonilerini koruma bilincini kazanmak",
        "duration_minutes": 30,
        "activity": "Mağaralarda iz bırakmama ve kış uykusundaki yarasalara yaklaşmama kurallarını incele."
      },
      {
        "day": 4,
        "title": "Temel Düğüm ve İp Bilgisi",
        "goal": "Sekizli ve tam kazık bağlarını tanımak",
        "duration_minutes": 35,
        "activity": "Bir parça ipte sekizli (figure-8) düğümü atma pratiği yap."
      },
      {
        "day": 5,
        "title": "Esneklik ve Çekirdek Antrenmanı",
        "goal": "Eğilme, sürünme ve basamak çıkma dayanıklılığını artırmak",
        "duration_minutes": 40,
        "activity": "Kalça mobilitesi, plank ve kontrollü step-up egzersizleriyle 40 dakika çalış."
      },
      {
        "day": 6,
        "title": "Kulüp Semineri veya Turistik Gezi",
        "goal": "Kulüple iletişime geçmek veya güvenli bir tabiat mağarasında ortamı tanımak",
        "duration_minutes": 45,
        "activity": "Yerel kulübün tanıtım toplantısına katıl ya da ışıklı bir mağarada jeolojik oluşumları incele."
      },
      {
        "day": 7,
        "title": "İlk Rehberli Yatay Mağara",
        "goal": "Deneyimli kulüp liderleriyle ilk doğal yeraltı yürüyüşünü yapmak",
        "duration_minutes": 60,
        "activity": "Kulübün başlangıç seviyesindeki yatay bir mağara gezisinde temel yürüyüş ve gözlemi deneyimle."
      }
    ],
    "learning_resources": [
      {
        "title": "Mağaracılık nasıl başlanır temel eğitim (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=ma%C4%9Farac%C4%B1l%C4%B1k%20nasil%20baslanir%20temel%20egitim",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Caving for beginners safety gear basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=caving%20for%20beginners%20safety%20gear%20basics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek bir telefon feneriyle veya yedeksiz fenerle yeraltına inmeye kalkışmak.",
      "Kot pantolon ve pamuklu tişört giyip içeride sırılsıklam olarak hızla üşümek.",
      "Dışarıya gidiş planını ve tahmini çıkış saatini dışarıdaki sorumlu kişiye bildirmemek."
    ],
    "quit_reasons": [
      {
        "reason": "Dar tünellerin klostrofobik geleceğinden korkmak.",
        "solution": "İlk etkinliklerini büyük galerili yatay mağaralarda yaparak yeraltı hissine kademeli alış."
      },
      {
        "reason": "Ekipman ve SRT eğitimlerinin uzun sürmesi.",
        "solution": "Kulüpler ortak ip ve emniyet malzemelerini ilk dönem ödünç verir; tek seferde almana gerek yoktur."
      },
      {
        "reason": "Çıkışta tüm kıyafetlerin yoğun çamur olması.",
        "solution": "Çantada mutlaka kalın çöp torbası, ıslak havlu ve tamamen temiz dönüş kıyafeti bulundur."
      }
    ]
  },
  "kanyon-gecisi": {
    "shortDescription": "Suyun binlerce yılda oyduğu dar kaya duvarlarının arasından yürüyerek, yüzerek ve küçük şelalelerden iplerle inerek el değmemiş geçitleri aşabilirsin. Macera, serinlik ve takım dayanışmasını dorukta yaşatan heyecan verici bir doğa sporudur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.2,
      "physical_movement": 0.95,
      "discovery_curation": 0.85,
      "digital_making": 0.0,
      "relaxation": 0.3,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 1500,
      "starter_kit": [
        {
          "item": "Rehberli başlangıç kanyon geçişi ve neopren/kask/emniyet kirası",
          "is_mandatory": true,
          "approx_cost": 3400,
          "note": "İlk kanyon geçişleri mutlaka lisanslı rehber ve ortak teknik ekipmanla yapılır."
        },
        {
          "item": "Su tahliyeli yüksek tutuşlu kanyon/outdoor ayakkabısı",
          "is_mandatory": true,
          "approx_cost": 1600,
          "note": "Islak ve yosunlu kayada kaymayan taban kanyon geçişinin en önemli güvenliğidir."
        },
        {
          "item": "Su geçirmez kanyon çantası (dry bag)",
          "is_mandatory": false,
          "approx_cost": 1100,
          "note": "Yedek atıştırmalık, düdük ve ilk yardım kitini kuru tutmak için ilerleyen turlarda alınır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kanyon Güvenliği, Düdük İletişimi ve Kaya Adımlama",
      "duration_minutes": 20,
      "materials_needed": "Düdük, kaymaz tabanlı yürüyüş ayakkabısı, kâğıt-kalem",
      "home_alternative": "Evde bir kapı pervazı veya spor alanı önünde güvenli ip inişi duruşunu (ayaklar omuz genişliğinde hafif eğimli duvara basılı, bir el fren pozisyonunda) zihninde canlandırabilirsin.",
      "steps": [
        "Şelale gürültüsünde sesin duyulmadığını hatırlayıp 3 temel düdük kodunu (1 uzun: Dur, 2 kısa: İp serbest/Tamam, 3 kısa: Yardım/Dikkat) yaz.",
        "Bir dere kenarı veya engebeli park taşlarında ağırlığını bir ayağından diğerine yavaşça aktararak üç nokta temasla dengeli yürü.",
        "Ayakların omuz genişliğinde ve dizlerin bükülü iken geriye yaslanıp ip inişi (abseil) denge duruşunu duvar önünde prova et.",
        "Neopren elbise, kask, emniyet kemeri (harness) ve sekizli/pirana iniş aletinin kullanım sırasını incele.",
        "Bölgendeki başlangıç seviyesine uygun (ipsiz yürüyüşlü veya kısa inişli) kanyon rotalarını listele."
      ],
      "success_criterion": "Düdük komutlarını şaşırmamak ve kaygan zeminde ağırlık merkezini alçak tutarak kontrollü adım atabilmek.",
      "expected_outcome": "İlk kanyon geçişi gününde rehberin komutlarına anında uyum sağlayan hazırlıklı bir takım üyesi olman.",
      "safety_note": "Ani yağmur uyarısı olan günlerde kanyonlara kesinlikle girilmez; derinliği bilinmeyen hiçbir suya atlama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kanyon Zorluk Dereceleri",
        "goal": "Su debisi, dikey iniş ve yüzme gereksinimini anlamak",
        "duration_minutes": 20,
        "activity": "Uluslararası kanyon derecelendirme sistemini (v1a1'den v4a4'e) incele."
      },
      {
        "day": 2,
        "title": "Düdük Kodları ve Güvenlik",
        "goal": "Su sesinde iletişim kurmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Düdük komutlarını ve akarsuda güvenli yüzme pozisyonunu (ayaklar önde sırtüstü) çalış."
      },
      {
        "day": 3,
        "title": "Ekipman ve Neopren Seçimi",
        "goal": "Kask, kemer, iniş aleti ve tahliyeli ayakkabı özelliklerini bilmek",
        "duration_minutes": 30,
        "activity": "Kanyon çantası hazırlama listesi oluştur ve su geçirmeyen malzeme seçimini öğren."
      },
      {
        "day": 4,
        "title": "Bacak ve Bilek Stabilitesi",
        "goal": "Islak kaya yürüyüşü için denge kaslarını güçlendirmek",
        "duration_minutes": 35,
        "activity": "Tek ayak üstünde denge, lunge ve şınav egzersizlerinden oluşan 35 dakikalık kondisyon yap."
      },
      {
        "day": 5,
        "title": "İp İnişi (Abseil) Tekniği",
        "goal": "Fren elini asla bırakmama kuralını kavramak",
        "duration_minutes": 40,
        "activity": "Kanyon inişinde sekizli/pirana kilitleme ve fren eli pozisyonunu video analizle incele."
      },
      {
        "day": 6,
        "title": "Rehberli Grup ve Hava Kontrolü",
        "goal": "Lisanslı kulüp veya tur seçip hava-debi tahmini kontrol etmek",
        "duration_minutes": 45,
        "activity": "Güvenilir bir kanyon grubuna ulaşıp başlangıç parkur şartlarını ve su seviyesini teyit et."
      },
      {
        "day": 7,
        "title": "İlk Başlangıç Kanyon Geçişi",
        "goal": "Rehber eşliğinde su yürüyüşü ve güvenli kısa gölet geçişi yapmak",
        "duration_minutes": 60,
        "activity": "Başlangıç seviyesindeki bir kanyonda rehber gözetiminde ilk geçiş deneyimini tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Kanyon geçişi canyoning nasıl yapılır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kanyon%20gecisi%20canyoning%20nasil%20yapilir",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Canyoning basics safety rappelling waterfall (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=canyoning%20basics%20safety%20rappelling%20waterfall",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kaygan nehir taşlarında hızlı yürümeye çalışıp bilek burkmak.",
      "İp inişinde korkup fren elini yukarı kaldırmak veya tamamen bırakmak.",
      "Yağmur sonrası su debisi yükselmiş kanyona kontrolsüz girmek."
    ],
    "quit_reasons": [
      {
        "reason": "Soğuk su ve yüksek şelale inişlerinin ürkütücü gelmesi.",
        "solution": "Yaz aylarında akan ılık, ipsiz yürünebilir kolay kanyonlarla (ör. başlangıç yürüyüş rotalarıyla) başla."
      },
      {
        "reason": "Doğru ekipman ve rehber bulmanın zor olması.",
        "solution": "Dağcılık kulüplerinin veya profesyonel kanyon derneklerinin tanıtım etkinliklerine katıl."
      },
      {
        "reason": "Parkur sonundaki yokuş yukarı dönüş yürüyüşünün yorucu olması.",
        "solution": "Çantanı gereksiz eşyayla doldurma ve hafta içi düzenli tempolu yürüyüş yap."
      }
    ]
  },
  "yamac-parasutu": {
    "shortDescription": "Sırtında yalnızca hafif bir kanat ve kuşamla bir tepeden koşarak havalanabilir, termal hava akımlarının üzerinde kuşlar gibi süzülebilirsin. Rüzgârı okuma becerisi, soğukkanlılık ve gökyüzünden dünyayı izleme özgürlüğünü sunar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.95,
      "creativity": 0.2,
      "physical_movement": 0.75,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 2000,
      "starter_kit": [
        {
          "item": "THK/FAI onaylı P2 başlangıç yer eğitimi ve ilk uçuşlar kursu (kanat dahil)",
          "is_mandatory": true,
          "approx_cost": 14500,
          "note": "Eğitimin ilk aylarında okulun güvenli başlangıç (EN-A) kanatlarıyla uçulur; asla eğitimsiz kanat alma."
        },
        {
          "item": "Bilek destekli yüksek boğazlı yürüyüş botu",
          "is_mandatory": true,
          "approx_cost": 3200,
          "note": "İniş ve kalkış koşularında ayak bileğini burkulmalara karşı korur."
        },
        {
          "item": "İnce uçuş eldiveni ve rüzgâr kesen ceket",
          "is_mandatory": false,
          "approx_cost": 1600,
          "note": "Havada yüksek rüzgâr soğuğuna ve iplerin el kesmesine karşı konfor sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kalkış Koşusu ve Fren Kontrolü Kuru Provası",
      "duration_minutes": 20,
      "materials_needed": "Bilek destekli ayakkabı, açık bir park veya çim alan",
      "home_alternative": "Uçuş tepesine çıkmadan önce düz bir parkta göğsünden geriye doğru hayali bir çekme kuvveti varmış gibi öne eğilip koşarak kalkış duruşunu çalışabilirsin.",
      "steps": [
        "Rüzgârın yüzüne estiği yönü belirle ve o yöne doğru dön.",
        "Kollarını yana ve hafif öne uzatıp göğsünü ileri vererek 10 adım dengeli, devrilmeyen kalkış koşusu yap.",
        "Koşarken yere bakmak yerine 30 metre ilerideki hayali ufuk çizgisine odaklan.",
        "İki elinle omuz hizasında tuttuğun hayali fren iplerini simetrik olarak bel hizana kadar indirip iniş 'flare' duruşunu prova et.",
        "Yetkili bir THK veya FAI/IPPI onaylı uçuş okulunun P2 başlangıç müfredatını inceleyip deneme yer eğitimi günü planla."
      ],
      "success_criterion": "Zıplamadan öne eğimli koşu formunu koruyabilmek ve simetrik fren hareketini akıcı uygulamak.",
      "expected_outcome": "İlk yer eğitimi gününde eğitmen komutlarını anında uygulayıp kanadı tepeye kolayca getirebilmen.",
      "safety_note": "Yamaç paraşütü asla kendi kendine videodan öğrenilecek bir spor değildir; mutlaka sertifikalı eğitmen ve telsiz kontrolüyle başla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kanat Anatomisi ve Güvenlik",
        "goal": "EN-A eğitim kanadı, harness, yedek paraşüt ve kolonları tanımak",
        "duration_minutes": 25,
        "activity": "Başlangıç seviyesindeki kanat parçalarını ve 5 aşamalı kalkış öncesi kontrolü oku."
      },
      {
        "day": 2,
        "title": "Temel Aerodinamik ve Rüzgâr",
        "goal": "Kaldırma kuvveti, stall (perdövites) ve rüzgâr limiti kavramlarını anlamak",
        "duration_minutes": 30,
        "activity": "Paraşütün neden uçtuğunu ve frenlerin fazla çekilmesinin etkisini teorik olarak incele."
      },
      {
        "day": 3,
        "title": "Kalkış ve İniş Koşusu Mekaniği",
        "goal": "Koşu sırasında dikey kalma ve zıplamama refleksini kurmak",
        "duration_minutes": 35,
        "activity": "Açık alanda öne eğimli kalkış koşusu ve simetrik flare duruşu pratiği yap."
      },
      {
        "day": 4,
        "title": "Hava Tahmini Okuma",
        "goal": "Rüzgâr yönü, hızı ve hamle (gust) değerlerini yorumlamak",
        "duration_minutes": 40,
        "activity": "Hava durumu uygulamalarından rüzgâr katmanlarını ve güvenli uçuş penceresini incele."
      },
      {
        "day": 5,
        "title": "Okul Seçimi ve Başvuru",
        "goal": "Onaylı bir başlangıç eğitimi ve sağlık şartlarını doğrulamak",
        "duration_minutes": 45,
        "activity": "Bölgendeki sertifikalı uçuş okullarının P2 eğitim takvimini ve saha koşullarını araştır."
      },
      {
        "day": 6,
        "title": "Uçuş Tepesi Gözlemi",
        "goal": "Gerçek kalkış ve iniş operasyonunu yerden izlemek",
        "duration_minutes": 55,
        "activity": "Yakındaki bir uçuş tepesine veya eğitim tepesine gidip pilotların yer çalışmasını izle."
      },
      {
        "day": 7,
        "title": "İlk Yer Eğitimi (Kuşam ve Kanat)",
        "goal": "Eğitmenle kanadı yerden kaldırıp rüzgârda dengede tutmak",
        "duration_minutes": 65,
        "activity": "Düz eğitim alanında eğitmen gözetiminde kanat serme, çekme ve baş üstünde dengeleme çalışması yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Yamaç paraşütü başlangıç eğitimi yer çalışması (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=yama%C3%A7%20para%C5%9F%C3%BCt%C3%BC%20baslangic%20egitimi%20yer%20calismasi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Paragliding ground handling launch basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=paragliding%20ground%20handling%20launch%20basics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kalkış koşusunda ayakları hemen toplayıp kuşamın içine oturmaya çalışmak.",
      "Kanat bir tarafa yatınca ayaklarla kanadın altına doğru adım atmak yerine yalnızca el çekmek.",
      "Eğitim bitmeden ikinci el yüksek performanslı bir kanat satın almak."
    ],
    "quit_reasons": [
      {
        "reason": "Rüzgâr çıkmadığı veya aşırı estiği için eğitim tepesinde uzun süre beklemek.",
        "solution": "Beklemeyi boş geçirme; arkadaşlarının kalkışını gözlemleyip rüzgâr döngülerini takip et."
      },
      {
        "reason": "Kalkış öncesi heyecan ve yükseklik tedirginliği.",
        "solution": "Eğitim tepelerinde 10–30 metrelik alçak süzülüşlerle başlayacağın için yükseğe kademeli alışırsın."
      },
      {
        "reason": "Bireysel ekipman yatırımının yüksek görünmesi.",
        "solution": "P2 ve P3 sürecinin büyük kısmında okul kanatlarını kullanıp düzenli uçacağına emin olunca kanat al."
      }
    ]
  }
};
