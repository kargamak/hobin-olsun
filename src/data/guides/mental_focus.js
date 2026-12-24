// mental_focus başlangıç rehberleri, 7 günlük programlar ve kaynaklar (92 hobi)
export const MENTAL_FOCUS_GUIDES = {
  "chess-strategy": {
    "shortDescription": "Tahtada rakibin neyi tehdit ettiğini görüp kendi hamleni sınarsın. Üç taşlık bir konum bile sana bir mat fikrini deneme ve neden işe yaradığını anlama fırsatı verir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 1,
      "creativity": 0.6,
      "physical_movement": 0,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.6
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Satranç tahtası",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki takımı kullan veya kâğıda 8 × 8 kare çiz."
        },
        {
          "item": "Taş işaretleri",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Kâğıt parçalarına renk ve taş adı yazman yeter."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç taşla bir hamlede matı göster",
      "duration_minutes": 10,
      "materials_needed": "Koordinatlı tahta, beyaz şah, beyaz vezir ve siyah şah.",
      "home_alternative": "Kâğıda bir tahta çiz. Soldan sağa a–h, aşağıdan yukarıya 1–8 yaz. Taş yerine üç etiket kullan.",
      "steps": [
        "Beyaz şahı f6, beyaz veziri g6, siyah şahı h8 karesine yerleştir.",
        "Beyaz veziri g6’dan g7’ye sür.",
        "Vezirin siyah şahı çaprazdan tehdit ettiği hattı parmağınla göster.",
        "Siyah şahın g8, h7 ve g7 karelerine gidip gidemediğini tek tek kontrol et."
      ],
      "success_criterion": "g8 ve h7’yi vezirin tuttuğunu, g7’deki veziri de beyaz şahın koruduğunu gösterebiliyorsun.",
      "expected_outcome": "Şah tehdidinden yasal kaçış kalmadığı için mat olan bir konum.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Köşede mat",
        "goal": "Matın üç kaçış karesini tanı.",
        "duration_minutes": 20,
        "activity": "İlk konumu kur. Matı gösterdikten sonra tahtayı boşaltıp aynı konumu hafızadan tekrar oluştur."
      },
      {
        "day": 2,
        "title": "Ayna konumu",
        "goal": "Aynı fikri diğer köşede gör.",
        "duration_minutes": 25,
        "activity": "Beyaz şahı c6’ya, beyaz veziri b6’ya, siyah şahı a8’e koy. Beyazla tek hamlede mat bul."
      },
      {
        "day": 3,
        "title": "Patı ayırt et",
        "goal": "Şah tehdidinin önemini kavra.",
        "duration_minutes": 25,
        "activity": "İlk konumu bu kez sıra siyahtaymış gibi incele. Siyah şah tehdit altında olmadığı halde yasal hamlesi bulunmadığını göster. Bu beraberliğe pat denir."
      },
      {
        "day": 4,
        "title": "At çatalı",
        "goal": "Tek hamlede iki tehdit gör.",
        "duration_minutes": 25,
        "activity": "Beyaz şah a1, beyaz at d5, siyah şah e8, siyah kale h7 konumunu kur. Atı f6’ya götürüp tehdit ettiği iki taşı göster."
      },
      {
        "day": 5,
        "title": "Rakibin cevabı",
        "goal": "Taktiği bir hamle ilerlet.",
        "duration_minutes": 25,
        "activity": "Dünkü çataldan sonra siyah şahı e7’ye kaçır. Beyaz atla kaleyi al. Sonra şah için başka bir yasal kaçış dene."
      },
      {
        "day": 6,
        "title": "İpucusuz çözüm",
        "goal": "Mat ve çatalı kendin seç.",
        "duration_minutes": 35,
        "activity": "İlk, ikinci ve dördüncü günün başlangıç konumlarını ayrı kâğıtlara yaz. Karıştırıp her birinde hamleni taşı oynatmadan söyle."
      },
      {
        "day": 7,
        "title": "Bir konumu anlat",
        "goal": "Çözümün gerekçesini kur.",
        "duration_minutes": 25,
        "activity": "Bir konumu seçip hamleyi ve rakibin seçeneklerini sesli anlat. Bir arkadaşın varsa taşları onun yönetmesine izin ver."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: satranç bir hamlede mat ve pat",
        "url": "https://www.youtube.com/results?search_query=satran%C3%A7+bir+hamlede+mat+ve+pat",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner chess knight fork puzzles",
        "url": "https://www.youtube.com/results?search_query=beginner+chess+knight+fork+puzzles",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Lichess – Satranç öğren",
        "url": "https://www.youtube.com/results?search_query=Lichess%20%E2%80%93%20Satran%C3%A7%20%C3%B6%C4%9Fren%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her şah çekişi mat sanmak.",
      "Bir taşı alırken rakibin cevabını atlamak.",
      "Çatala bakarken kendi şahının güvenliğini unutmak."
    ],
    "quit_reasons": [
      {
        "reason": "Bütün tahtayı takip edemiyorum.",
        "solution": "Üç taşlık konuma dön. Önce yalnızca siyah şahın komşu karelerini incele."
      },
      {
        "reason": "Hamleyi ezberliyorum.",
        "solution": "Konumu sağdan sola aynala ve kare adlarını kullanmadan tehdidi anlat."
      },
      {
        "reason": "Yanlış çözünce hevesim kaçıyor.",
        "solution": "Hamleni tahtada bırak. Rakip için tek bir kurtuluş hamlesi bulmayı o turun hedefi yap."
      }
    ]
  },
  "bonsai-cultivation": {
    "shortDescription": "Bir ağacı her gün aynı açıdan izleyince dün kapalı olan tomurcuğu bile fark edersin. Bonsaiye başlarken ilk işin, ağacının neye ihtiyaç duyduğunu okumak.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.7,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Drenaj delikli saksıda küçük Ficus microcarpa",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Tahmini TL bedeli saksı dahil. İlk hafta gübre veya tel gerekmez."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ficusunun ilk gözlem çizimini yap",
      "duration_minutes": 10,
      "materials_needed": "Saksıda ficus, kâğıt, kalem",
      "home_alternative": "Gövdeyi izleme alıştırmasını evdeki odunsu bir saksı bitkisiyle dene.",
      "steps": [
        "Saksıyı gövdeyi en rahat gördüğün yöne çevir.",
        "Gövdenin topraktan tepeye uzanan çizgisini kâğıda geçir.",
        "Ana dalların gövdeden çıktığı yerleri çizimine ekle.",
        "Toprağın üst kısmına dokunup hissettiğin nemi çizimin altına yaz."
      ],
      "success_criterion": "Çizimine bakarak en alttaki ana dalı ağaç üzerinde gösterebiliyorsun.",
      "expected_outcome": "Sonraki gözlemlerinle karşılaştırabileceğin bir gövde krokisi ve nem notu.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ağacın portresi",
        "goal": "Gövde yapısını tanı",
        "duration_minutes": 15,
        "activity": "İlk gözlem çizimini yap ve bir dalı sonraki günler için işaretle."
      },
      {
        "day": 2,
        "title": "Pencere ışığı",
        "goal": "Aydınlık bir yer seç",
        "duration_minutes": 15,
        "activity": "Sabah ve öğleden sonra aynı yerde yapraklara düşen ışığı kısa notlarla kaydet."
      },
      {
        "day": 3,
        "title": "Toprağın altı",
        "goal": "Sulama kararını gözleme dayandır",
        "duration_minutes": 15,
        "activity": "Yüzey ile hemen altındaki nemi karşılaştır. Üst kısım kurumaya başladıysa suyu alttan akana kadar ver ve tabağı boşalt."
      },
      {
        "day": 4,
        "title": "Dört cephe",
        "goal": "Dalların derinliğini gör",
        "duration_minutes": 20,
        "activity": "Saksının dört yanından küçük siluetler çiz ve sonunda ağacı eski yönüne getir."
      },
      {
        "day": 5,
        "title": "Dal uçları",
        "goal": "Genç büyümeyi ayırt et",
        "duration_minutes": 15,
        "activity": "Üç dal ucuna yakından bak. Yaprakların rengini ve boyunu karşılaştır."
      },
      {
        "day": 6,
        "title": "Kâğıtta biçim",
        "goal": "Bir tasarım fikrini dene",
        "duration_minutes": 20,
        "activity": "En sevdiğin silueti iki kez çiz. İkinci çizimde tek bir dalı kapatarak görünüşün nasıl değiştiğine bak."
      },
      {
        "day": 7,
        "title": "Haftalık kayıt",
        "goal": "Bakım düzenini kur",
        "duration_minutes": 20,
        "activity": "İlk çizimin yanına bugünkü gözlemini ekle. Gelecek hafta nemi ve seçtiğin dalı kontrol edeceğin günleri belirle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ficus bonsai sulama ve ışık",
        "url": "https://www.youtube.com/results?search_query=ficus+bonsai+sulama+ve+%C4%B1%C5%9F%C4%B1k",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ficus bonsai care for beginners",
        "url": "https://www.youtube.com/results?search_query=ficus+bonsai+care+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Bonsai Empire – Ficus bakım rehberi",
        "url": "https://www.bonsaiempire.com/tree-species/ficus",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Toprak hâlâ nemliyken takvime bakıp sulamak.",
      "Saksı tabağında su biriktirmek.",
      "Ağacın gelişimini tanımadan birkaç ana dalı birden kesmek."
    ],
    "quit_reasons": [
      {
        "reason": "Boyu hiç değişmiyor gibi geliyor.",
        "solution": "Aynı dal ucundaki yaprak sayısını haftada bir kaydet."
      },
      {
        "reason": "Hangi dalı keseceğime karar veremiyorum.",
        "solution": "Dalın üzerini çiziminde kapatıp silueti karşılaştır. Budama bekleyebilir."
      },
      {
        "reason": "Bakım sırasını unutuyorum.",
        "solution": "Kalemi saksının yakınına koy ve sabah ilk gözlemini tek kelimeyle kaydet."
      }
    ]
  },
  "rubiks-speedcubing": {
    "shortDescription": "Karışık bir küpte önce tek bir kenarı takip edersin. Parçanın nereye gideceğini görmeye başladığında hız çalışmak da anlam kazanır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 1,
      "creativity": 0.3,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "3×3 hız küpü",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Tahmini TL bedeli. Başlangıçta ayrı kronometre gerekmez."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bir papatya yaprağını beyaz artıya taşı",
      "duration_minutes": 10,
      "materials_needed": "Beyaz ve sarı merkezleri karşılıklı bir 3×3 küp",
      "home_alternative": "Ödünç aldığın sıradan bir 3×3 küple aynı hareketleri deneyebilirsin.",
      "steps": [
        "Küpü sarı merkez üstte kalacak şekilde tut.",
        "İki renkli beyaz bir kenarı yüzleri çevirerek beyaz etiketi yukarı bakacak biçimde sarı merkezin yanına getir.",
        "Üst yüzü, kenarın yan rengi aynı renkteki merkezle buluşana kadar çevir.",
        "Eşleşen merkezin bulunduğu yan yüzü yarım tur döndür."
      ],
      "success_criterion": "Beyaz kenar altta beyaz merkeze değiyor ve yan rengi kendi merkeziyle eşleşiyor.",
      "expected_outcome": "Beyaz artının doğru yerleşmiş ilk kolu.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bir kenarın yolu",
        "goal": "İki renkli parçayı izle",
        "duration_minutes": 15,
        "activity": "İlk görevi iki farklı beyaz kenarla dene."
      },
      {
        "day": 2,
        "title": "Sarı papatya",
        "goal": "Dört beyaz kenarı üstte topla",
        "duration_minutes": 15,
        "activity": "Her yeni yaprak için üst yüzde boş bir yer açarak sarı merkezin çevresini doldur."
      },
      {
        "day": 3,
        "title": "Dört kollu artı",
        "goal": "Yan renkleri hizala",
        "duration_minutes": 20,
        "activity": "Papatyanın yapraklarını tek tek merkezleriyle eşleştirip yarım turla alta indir."
      },
      {
        "day": 4,
        "title": "Köşenin adresi",
        "goal": "Üç renkli parçanın yerini bul",
        "duration_minutes": 15,
        "activity": "Her beyaz köşe için diğer iki rengin merkezlerini bul ve köşenin gireceği yuvayı göster."
      },
      {
        "day": 5,
        "title": "İlk köşe",
        "goal": "Bir yerleştirme dizisini öğren",
        "duration_minutes": 20,
        "activity": "Başlangıç rehberindeki ilk kat köşesi örneğini küpünde yavaşça uygula. Her dönüşte aynı köşeyi izle."
      },
      {
        "day": 6,
        "title": "Temiz dönüş",
        "goal": "Takılmadan çevirmeyi dene",
        "duration_minutes": 15,
        "activity": "Üst yüzü işaret parmağınla çeyrek tur it. Her seferinde yüzleri hizalayarak iki yönde beşer tekrar yap."
      },
      {
        "day": 7,
        "title": "İlk süre kaydı",
        "goal": "Kendine başlangıç ölçüsü koy",
        "duration_minutes": 20,
        "activity": "Küpü üç kez karıştır. Her denemede doğru beyaz artıya ulaşma süreni ve nerede duraksadığını yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: rubik küp papatya beyaz artı",
        "url": "https://www.youtube.com/results?search_query=rubik+k%C3%BCp+papatya+beyaz+art%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner cube daisy white cross",
        "url": "https://www.youtube.com/results?search_query=beginner+cube+daisy+white+cross",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: CubeSkills – Başlangıç çözüm yöntemi",
        "url": "https://www.youtube.com/results?search_query=CubeSkills%20%E2%80%93%20Ba%C5%9Flang%C4%B1%C3%A7%20%C3%A7%C3%B6z%C3%BCm%20y%C3%B6ntemi%20rehber",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Beyaz artıyı kurarken yan renkleri kontrol etmemek.",
      "Bir hareket dizisinin ortasında küpün tutuş yönünü değiştirmek.",
      "Yüzler hizalanmadan sonraki dönüşü zorlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Hareket harfleri aklımda kalmıyor.",
        "solution": "Önce yalnızca R (sağ yüz) ve U (üst yüz) işaretlerini küpte göster."
      },
      {
        "reason": "Karıştırınca nereden başlayacağımı unutuyorum.",
        "solution": "Sarı merkezi üste al ve gözünle bir beyaz kenar seç."
      },
      {
        "reason": "Sürem moralimi bozuyor.",
        "solution": "Bir oturum boyunca süre yerine doğru hizaladığın kenarları say."
      }
    ]
  },
  "calligraphy-lettering": {
    "shortDescription": "Kalemin geniş kenarını aynı açıda tutup yönünü değiştirdiğinde tek uçtan hem ince hem kalın iz çıkarırsın. İlk harfinden önce bu farkı elinde hissedersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.9,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Geniş kesik uçlu kaligrafi kalemi",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Tahmini TL bedeli. Tek renk ve tek uç yeter."
        },
        {
          "item": "Düz yüzeyli yazı kâğıdı",
          "is_mandatory": true,
          "approx_cost": 70,
          "note": "Tahmini TL bedeli. Evdeki kâğıt mürekkebi dağıtmıyorsa onu kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Aynı uçla iki çizgi kalınlığı çıkar",
      "duration_minutes": 10,
      "materials_needed": "Kesik uçlu kalem, bir yaprak kâğıt",
      "home_alternative": "İki kurşun kalemi yan yana lastikle bağla. Uçların bıraktığı iki iz arasındaki açıklık, çizginin genişliğini gösterir.",
      "steps": [
        "Kalemin geniş kenarını satıra yaklaşık 45 derece açıyla yerleştir.",
        "Ucu döndürmeden soldan sağa kısa bir çizgi çek.",
        "Aynı tutuşla geniş kenarın doğrultusunda çapraz bir çizgi çek.",
        "Bu çizgi çiftini yan yana beş kez tekrarla."
      ],
      "success_criterion": "Beş çiftin en az üçünde çapraz çizgi yatay çizgiden daha ince görünüyor.",
      "expected_outcome": "Kalem açısının izini gösteren küçük bir alıştırma şeridi.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ucun izi",
        "goal": "İnce ve kalın izi tanı",
        "duration_minutes": 20,
        "activity": "İlk çizgi şeridini yap. Kalemi biraz daha dik açıya getirip ikinci şeridi altına ekle."
      },
      {
        "day": 2,
        "title": "Satır arası",
        "goal": "Gövde yüksekliğini sabitle",
        "duration_minutes": 25,
        "activity": "İki paralel kılavuz çiz. Aralarına eşit yükseklikte on dik çizgi yerleştir."
      },
      {
        "day": 3,
        "title": "Kemer",
        "goal": "Düz çizgiden kavise geç",
        "duration_minutes": 25,
        "activity": "İki kılavuz arasına bir sıra küçük n yaz. En rahat çıkan kemeri daire içine al."
      },
      {
        "day": 4,
        "title": "Oval",
        "goal": "Kapalı biçimleri dengele",
        "duration_minutes": 25,
        "activity": "Küçük o harfini iki kavisle kur. İç boşluğu en dengeli duran üçünü seç."
      },
      {
        "day": 5,
        "title": "Harf aralığı",
        "goal": "Boşlukları gözle ayarla",
        "duration_minutes": 25,
        "activity": "Yan yana üç kez ‘on’ yaz. Her denemede harflerin arasını biraz değiştir."
      },
      {
        "day": 6,
        "title": "Bir isim",
        "goal": "Harfleri tek satırda birleştir",
        "duration_minutes": 30,
        "activity": "Seçtiğin kısa bir ismi önce kurşun kalemle yerleştir, ardından üç ayrı satırda kaligrafi kalemiyle yaz."
      },
      {
        "day": 7,
        "title": "Kitap ayracı",
        "goal": "Yazına kullanım alanı bul",
        "duration_minutes": 30,
        "activity": "Bir kâğıt şeridine sevdiğin bir sözcüğü yaz. Mürekkep kuruyunca ayracı kitabına koy."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kesik uçlu kalemle temel çizgiler",
        "url": "https://www.youtube.com/results?search_query=kesik+u%C3%A7lu+kalemle+temel+%C3%A7izgiler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: broad edge calligraphy basic strokes",
        "url": "https://www.youtube.com/results?search_query=broad+edge+calligraphy+basic+strokes",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi – Kaligrafi",
        "url": "https://tr.wikipedia.org/wiki/Kaligrafi",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kalın iz almak için uca fazla bastırmak.",
      "Kavis çizerken kalemi parmaklar arasında döndürmek.",
      "Elini kurumamış satırın üzerinden geçirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Harflerim birbirini tutmuyor.",
        "solution": "Aynı kılavuz içinde yalnızca üç harf yazıp yüksekliklerini karşılaştır."
      },
      {
        "reason": "Mürekkep kenarlara yayılıyor.",
        "solution": "Evdeki farklı kâğıtlara tek çizgi çekip kenarı en net olanı seç."
      },
      {
        "reason": "Bir sayfa tekrar sıkıcı geliyor.",
        "solution": "Alıştırmayı sevdiğin birinin adındaki tek harfe indir."
      }
    ]
  },
  "astronomy-stargazing": {
    "shortDescription": "Gökyüzünde önce üç parlak nokta seçip aralarındaki şekli tanırsın. Ertesi akşam aynı şekli kendi krokinle bulmak için teleskoba ihtiyacın yok.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.3,
      "physical_movement": 0.15,
      "discovery_curation": 1,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Evden kâğıt ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Çıplak gözle gözlem ve kroki ücretsiz."
        },
        {
          "item": "El dürbünü",
          "is_mandatory": false,
          "approx_cost": 1600,
          "note": "Tahmini TL bedeli. İlk haftayı dürbünsüz tamamlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Gökyüzündeki üç noktayı haritana geçir",
      "duration_minutes": 15,
      "materials_needed": "Açık gökyüzü, kâğıt, kalem",
      "home_alternative": "Işıkları kapatıp pencereden bak. Hava kapalıysa basılı bir gök haritasında üç yıldızın şeklini çalış.",
      "steps": [
        "Açık bir gecede görüş alanındaki sabit bir çatıyı veya ağacı kâğıdın altına çiz.",
        "Bu işaretin üzerinde görebildiğin üç parlak nokta seç.",
        "Aralarındaki uzaklık oranlarını gözeterek noktaları kâğıda koy.",
        "Krokinin kenarına gözlem saatini ve tarihi yaz."
      ],
      "success_criterion": "Kâğıttan başını kaldırdığında üç noktayı aynı sırayla yeniden bulabiliyorsun.",
      "expected_outcome": "Kendi görüş alanına ait tarihli bir gece göğü krokisi.",
      "safety_note": "Pencereden veya balkondan sarkma. Dürbünü ya da teleskobu asla Güneş’e doğrultma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üç ışık",
        "goal": "Bir şekli tanı",
        "duration_minutes": 15,
        "activity": "İlk gök krokini çiz ve noktaların en parlağını halkaya al."
      },
      {
        "day": 2,
        "title": "Görüş alanı",
        "goal": "Gözlem yerini tanı",
        "duration_minutes": 15,
        "activity": "Ufukta görüşünü kesen binaları ve doğrudan gözüne gelen lambaları işaretle."
      },
      {
        "day": 3,
        "title": "Parlaklık sırası",
        "goal": "Işıkları gözle karşılaştır",
        "duration_minutes": 15,
        "activity": "Aynı bölgede seçtiğin üç noktayı parlaktan soluğa sırala."
      },
      {
        "day": 4,
        "title": "Haritanın yönü",
        "goal": "Krokiyi gök haritasına bağla",
        "duration_minutes": 20,
        "activity": "Bulunduğun enlem ve aya uygun basılı gök haritasını baktığın yöne göre tut. Tanıdık bir desen ara."
      },
      {
        "day": 5,
        "title": "Bir karış gök",
        "goal": "Açısal aralığı kıyasla",
        "duration_minutes": 15,
        "activity": "Kolunu uzat. İki parlak nokta arasına yan yana kaç parmağının sığdığını defterine yaz."
      },
      {
        "day": 6,
        "title": "İki ayrı saat",
        "goal": "Göreli konum değişimini gör",
        "duration_minutes": 20,
        "activity": "Aynı yerden bir saat arayla iki on dakikalık kroki çiz. Çatıyı her ikisinde aynı yere koy."
      },
      {
        "day": 7,
        "title": "Krokiden göğe",
        "goal": "Tanıdığın bölgeyi yeniden bul",
        "duration_minutes": 20,
        "activity": "İlk krokiyle göğe bak. Bulduğun desene yakın dördüncü bir noktayı farklı bir simgeyle ekle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: çıplak gözle gökyüzü gözlemi",
        "url": "https://www.youtube.com/results?search_query=%C3%A7%C4%B1plak+g%C3%B6zle+g%C3%B6ky%C3%BCz%C3%BC+g%C3%B6zlemi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: naked eye stargazing for beginners",
        "url": "https://www.youtube.com/results?search_query=naked+eye+stargazing+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Skymaps – Ücretsiz aylık gökyüzü haritaları",
        "url": "https://skymaps.com/downloads.html",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gece göğüne bakarken sık sık parlak telefon ekranını açmak.",
      "Başka bir mevsime ait yıldız haritasıyla yön bulmaya çalışmak.",
      "Hareket eden bir uçağı krokiye sabit nokta olarak almak."
    ],
    "quit_reasons": [
      {
        "reason": "Şehirde çok az yıldız görüyorum.",
        "solution": "Yakındaki lambayı bir duvarın arkasına alıp en parlak iki noktadan başla."
      },
      {
        "reason": "Bu hafta hava kapalı.",
        "solution": "Basılı haritada açık bir gece için tek bir hedef belirleyip şeklini çiz."
      },
      {
        "reason": "Takımyıldız adlarını karıştırıyorum.",
        "solution": "Önce tanıdığın desene kendi adını ver. Haritadaki adını sonraki gözlemde ekle."
      }
    ]
  },
  "creative-writing": {
    "shortDescription": "Cebinden çıkan eski bir fişi bile bir öykünün başlangıcına çevirebilirsin. Mikro kurguda birinin ne istediğini ve o istek uğruna yaptığı tek seçimi yazarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.9,
      "creativity": 1,
      "physical_movement": 0,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Evden kalem ve boş kâğıt",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Eski bir zarfın arkası ilk öyküne yeter."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bir eşyanın el değiştirdiği dört cümle yaz",
      "duration_minutes": 10,
      "materials_needed": "Kalem, kâğıt, yakındaki bir eşya",
      "home_alternative": "Kâğıdın yoksa dört cümleyi sesli kurup birine anlat.",
      "steps": [
        "İlk cümlede birinin geri almak istediği eşyayı göster.",
        "İkinci cümlede eşyayı şu an kimin tuttuğunu yaz.",
        "Üçüncü cümlede eşyanın verilmesini zorlaştıran bir ayrıntı ekle.",
        "Son cümlede karakterin seçimini bir hareketle göster."
      ],
      "success_criterion": "Dört cümleni okuyan biri eşyayı kimin istediğini ve sonunda kimin elinde kaldığını söyleyebilir.",
      "expected_outcome": "Bir istek, bir engel ve bir seçim içeren ilk mikro öykün.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Elden ele",
        "goal": "Kısa bir sahneyi bitir",
        "duration_minutes": 20,
        "activity": "Dört cümlelik eşya öykünü yaz. Sonuna öyküdeki bir nesneden başlık koy."
      },
      {
        "day": 2,
        "title": "Sesi yakala",
        "goal": "Duyusal ayrıntı seç",
        "duration_minutes": 25,
        "activity": "Bir odada duyduğun beş sesi yaz. İçlerinden birini karakterinin karar anına ekle."
      },
      {
        "day": 3,
        "title": "Karşı sandalye",
        "goal": "Bakış açısını değiştir",
        "duration_minutes": 25,
        "activity": "Dünkü sahneyi eşyayı elinde tutan kişinin ağzından en fazla 80 sözcükle anlat."
      },
      {
        "day": 4,
        "title": "Söylenmeyen",
        "goal": "Diyalogla niyet sezdir",
        "duration_minutes": 25,
        "activity": "İki kişi arasında altı replik yaz. İkisi de eşyanın adını söylemeden ne istediklerini belli etsin."
      },
      {
        "day": 5,
        "title": "Başka bir seçim",
        "goal": "Sonun etkisini tart",
        "duration_minutes": 25,
        "activity": "Aynı sahneye biri cömert, diğeri bencil iki karar yaz. İlk cümleyle daha iyi buluşanı seç."
      },
      {
        "day": 6,
        "title": "Metni sıkıştır",
        "goal": "Tekrarı ayıkla",
        "duration_minutes": 30,
        "activity": "Bir taslağını sesli oku. Anlamı koruyarak sözcük sayısını yaklaşık beşte bir azalt."
      },
      {
        "day": 7,
        "title": "Temiz kopya",
        "goal": "Okunabilir bir öykü tamamla",
        "duration_minutes": 30,
        "activity": "En sevdiğin sürümü temize çek. Yüksek sesle okurken takıldığın bir cümleyi yeniden kur."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: küçürek öykü yazma alıştırmaları",
        "url": "https://www.youtube.com/results?search_query=k%C3%BC%C3%A7%C3%BCrek+%C3%B6yk%C3%BC+yazma+al%C4%B1%C5%9Ft%C4%B1rmalar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: flash fiction writing exercises",
        "url": "https://www.youtube.com/results?search_query=flash+fiction+writing+exercises",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia – Flash fiction",
        "url": "https://en.wikipedia.org/wiki/Flash_fiction",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Karakter harekete geçmeden bütün geçmişini anlatmak.",
      "Davranışla gösterdiğin duyguyu hemen ardından açıklamak.",
      "İlk cümleyi düzeltirken son cümleye hiç ulaşamamak."
    ],
    "quit_reasons": [
      {
        "reason": "Boş sayfaya bakakalıyorum.",
        "solution": "Masadaki bir nesneyi seç ve onu en son kimin sakladığını yaz."
      },
      {
        "reason": "Yazdığım şey sıradan geliyor.",
        "solution": "En sıradan hareketi bırak, yalnızca o karakterin fark edeceği bir ayrıntı ekle."
      },
      {
        "reason": "Metnimi paylaşmaya çekiniyorum.",
        "solution": "İlk sürümü kendine sakla. Ertesi gün yalnızca en sevdiğin cümleyi sesli oku."
      }
    ]
  },
  "go-board-game": {
    "shortDescription": "Go’da bir taşın yanında kalan boş noktaları sayarak oyunu okumaya başlarsın. Küçük bir tahtada tek hamlenin bütün bir grubu nasıl etkilediğini görebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 1,
      "creativity": 0.65,
      "physical_movement": 0.05,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kâğıttan tahta ve iki renk pul",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Tahtayı çiz. Eski kâğıttan kopardığın küçük parçaların yarısını kalemle boya."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ortadaki taşı dört yandan çevrele",
      "duration_minutes": 10,
      "materials_needed": "Kâğıt, kalem, bir açık ve dört koyu pul",
      "home_alternative": "Pul yerine düğme veya iki çeşit kuru bakliyat kullan.",
      "steps": [
        "Kâğıda birbirini kesen beş yatay ve beş dikey çizgi çiz.",
        "Ortadaki kesişime bir açık pul koy.",
        "Açık pulun üst, alt ve sol komşu kesişimlerine birer koyu pul yerleştir.",
        "Son koyu pulu sağdaki komşu kesişime koy."
      ],
      "success_criterion": "Açık taşın çizgiyle doğrudan bağlı boş komşusu kalmadığını görüp onu tahtadan kaldırabiliyorsun.",
      "expected_outcome": "Bir taşın son nefesinin, yani son boş komşu noktasının, nasıl kapandığını gösteren örnek.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Son nefes",
        "goal": "Taş almayı kavra",
        "duration_minutes": 20,
        "activity": "İlk düzeni kur. Son koyu taşı geri alıp açık taşın kalan nefesini göster."
      },
      {
        "day": 2,
        "title": "Kenar ve köşe",
        "goal": "Konuma göre nefes say",
        "duration_minutes": 25,
        "activity": "Tek bir taşı sırayla ortaya, kenara ve köşeye koy. Her konumdaki boş komşuları işaretle."
      },
      {
        "day": 3,
        "title": "Birlikte yaşayan taşlar",
        "goal": "Grubun ortak nefeslerini say",
        "duration_minutes": 25,
        "activity": "Yan yana iki açık taş koy. Grubun boş komşularını say. Ardından taşları çapraz yerleştirip bağlantıyı karşılaştır."
      },
      {
        "day": 4,
        "title": "Atariyi fark et",
        "goal": "Tek nefesi kalan grubu tanı",
        "duration_minutes": 25,
        "activity": "İki taşlı bir grubu tek nefesi kalana kadar çevrele. Bu duruma atari denir. Açık renkle kurtaran hamleyi dene."
      },
      {
        "day": 5,
        "title": "İlk taşı alan",
        "goal": "Rakibin tehdidini izle",
        "duration_minutes": 30,
        "activity": "Bir arkadaşınla 5×5 tahtada sırayla taş koy. İlk taş alan turu kazansın. Yalnızsan iki rengi dönüşümlü oyna."
      },
      {
        "day": 6,
        "title": "Küçük tahta",
        "goal": "Açık alanı ve bağlantıyı birlikte gör",
        "duration_minutes": 30,
        "activity": "Dokuz yatay ve dokuz dikey çizgili bir tahta hazırla. Siyahla başlayarak iki renk için onar hamle oyna."
      },
      {
        "day": 7,
        "title": "Hamleyi geri sar",
        "goal": "Tek bir kararı incele",
        "duration_minutes": 25,
        "activity": "Kısa bir taş alma turu oyna. Son üç hamleyi yeniden kurup kaybeden taraf için başka bir hamleyi dene."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: go oyunu nefes ve taş alma",
        "url": "https://www.youtube.com/results?search_query=go+oyunu+nefes+ve+ta%C5%9F+alma",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: go game liberties and capture beginners",
        "url": "https://www.youtube.com/results?search_query=go+game+liberties+and+capture+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "British Go Association – Go oynamayı öğren",
        "url": "https://www.britgo.org/intro/intro2.html",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Taşı çizgilerin kesişimi yerine karenin içine koymak.",
      "Çapraz boşluğu nefes olarak saymak.",
      "Bağlı bir grubun nefesleri varken içinden tek taş kaldırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Büyük tahtada nereye bakacağımı şaşırıyorum.",
        "solution": "5×5 alanda yalnızca son oynanan taşın çevresini incele."
      },
      {
        "reason": "Puan hesabında takılıyorum.",
        "solution": "Başlangıç alıştırması olarak ilk taş alındığında biten kısa turlar oyna."
      },
      {
        "reason": "Birlikte oynayacak kimsem yok.",
        "solution": "Tek nefesli bir grup kur. Sırayla grubu kurtaran ve onu alan hamleyi dene."
      }
    ]
  },
  "card-magic": {
    "shortDescription": "Bir destenin sırasını nasıl okuyacağını bilirsen seçilen kartı sakin bir hareketle bulabilirsin. İlk numaranda seni taşıyan şey hızdan çok dikkat ve zamanlama.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.75,
      "physical_movement": 0.15,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Standart iskambil destesi",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Tahmini TL bedeli. İşaretsiz, sıradan bir deste yeter."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Seçilen kartı komşusundan bul",
      "duration_minutes": 10,
      "materials_needed": "Bir deste iskambil kâğıdı ve masa",
      "home_alternative": "On iki eşit kâğıt parçasının önüne farklı sayılar yaz. Arkalarını boş bırakıp küçük bir deste yap.",
      "steps": [
        "Yüzü aşağı duran destenin en alt kartına gizlice bakıp onu ipucu kartın olarak aklında tut.",
        "Destenin ortasından seçilen bir kartı yüzü aşağı olarak en üste koydur.",
        "Üstten bir paket kaldırıp altta kalan paketi onun üzerine koyarak desteyi bir kez kestir.",
        "Kartları üstten birer birer açıp ipucu kartından hemen sonra gelen kartı göster."
      ],
      "success_criterion": "Gösterdiğin kart, arkadaşının seçip üste bıraktığı kartla aynı.",
      "expected_outcome": "Tek kesmeyle çalışan ve tek başına da prova edebileceğin kısa bir kart bulma numarası.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İki komşu",
        "goal": "Kart sırasını gözünle doğrula",
        "duration_minutes": 15,
        "activity": "İlk numarayı açık prova et. Kesmeden önce ve sonra ipucu kartıyla seçilen kartın yerini incele."
      },
      {
        "day": 2,
        "title": "Tek kesme",
        "goal": "Paketleri karıştırmadan yer değiştir",
        "duration_minutes": 15,
        "activity": "İki belirgin kart kullanarak desteyi beş kez farklı yükseklikten kes. Her denemeye başlangıç düzeninden dön."
      },
      {
        "day": 3,
        "title": "Rahat tutuş",
        "goal": "Kartları eşit tempoda aç",
        "duration_minutes": 15,
        "activity": "On kartı başparmağınla tek tek masaya aç. İki kart birlikte kaydığında tutuşunu gevşetip yeniden dene."
      },
      {
        "day": 4,
        "title": "İpucunu hatırla",
        "goal": "Kartın hem değerini hem türünü akılda tut",
        "duration_minutes": 15,
        "activity": "Alt karta bir kez bak. Desteyi kapatıp prova cümleni söyledikten sonra kartın adını hatırla. Beş kartla tekrarla."
      },
      {
        "day": 5,
        "title": "Kendi cümlen",
        "goal": "Yönergeyi anlaşılır kıl",
        "duration_minutes": 20,
        "activity": "Seçme, üste bırakma ve kesme için birer kısa cümle yaz. Ellerini kullanırken bunları sesli söyle."
      },
      {
        "day": 6,
        "title": "Bir seyirci",
        "goal": "Numarayı baştan sona sun",
        "duration_minutes": 20,
        "activity": "Bir arkadaşına tek gösteri yap. Hangi yönergede tereddüt ettiğini sonrasında sor. Yalnızsan seyircinin hamlelerini de sen uygula."
      },
      {
        "day": 7,
        "title": "Final anı",
        "goal": "Kartı göstermeden önce durakla",
        "duration_minutes": 20,
        "activity": "Üç tam prova yap. İpucu kartını görünce temponu koru ve seçilen kartı açmadan hemen önce kısa bir durak ver."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: anahtar kart tekniği iskambil",
        "url": "https://www.youtube.com/results?search_query=anahtar+kart+tekni%C4%9Fi+iskambil",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: key card trick for beginners",
        "url": "https://www.youtube.com/results?search_query=key+card+trick+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia – Card manipulation",
        "url": "https://en.wikipedia.org/wiki/Card_manipulation",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kart geri konduktan sonra desteyi kestirmek yerine karıştırmak.",
      "İpucu kartının değerini hatırlayıp türünü unutmak.",
      "İpucu kartını görünce durup onu seçilen kart sanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kartlar elimden kayıyor.",
        "solution": "Önce on iki kartla ve paketleri masaya bırakarak çalış."
      },
      {
        "reason": "Konuşunca sırayı unutuyorum.",
        "solution": "Prova sırasında masaya ‘seç, üste koy, kes’ yazılı küçük bir not bırak."
      },
      {
        "reason": "İzlenirken acele ediyorum.",
        "solution": "Seyirciden kartını hatırlamasını iste. O sırada nefes alıp desteyi masaya bırak."
      }
    ]
  },
  "mindfulness-meditation": {
    "shortDescription": "Bir nefes boyunca oturduğun yeri, duyduğun sesi ya da karnının hareketini fark edebilirsin. Aklın başka yere gittiğini yakaladığın an, pratiğin bir parçasını zaten yaptın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.95,
      "creativity": 0.15,
      "physical_movement": 0.05,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.05
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Evdeki sandalye",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Ayakların yere değiyorsa minder aramana gerek yok."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dikkatinin geri döndüğü anı yakala",
      "duration_minutes": 5,
      "materials_needed": "Rahatça oturabileceğin bir yer.",
      "home_alternative": "Yatağın kenarına oturup ayak tabanlarının yere temasını izleyebilirsin.",
      "steps": [
        "Rahat bir oturuş bul.",
        "Nefesini en belirgin hissettiğin noktayı seç.",
        "Birkaç doğal nefes boyunca o noktadaki hareketi izle.",
        "Daldığını fark ettiğinde dikkatini seçtiğin noktaya getir."
      ],
      "success_criterion": "Nefesinle ilgili tek bir somut ayrıntı söyleyebiliyorsun.",
      "expected_outcome": "Sonraki oturuşta dönebileceğin tanıdık bir his.",
      "safety_note": "Nefese odaklanmak seni huzursuz ederse gözlerini açıp odadaki bir nesneye bakabilirsin."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Oturuşunu bul",
        "goal": "Rahat bir konum seç",
        "duration_minutes": 10,
        "activity": "Arada kalkarak iki kısa oturuş dene. Hangisinde daha rahat nefes aldığını fark et."
      },
      {
        "day": 2,
        "title": "Sesleri dinle",
        "goal": "Dikkatini tek bir duyuya ver",
        "duration_minutes": 15,
        "activity": "Üç kısa turda önce yakın, sonra uzak, son olarak kendiliğinden öne çıkan sesleri dinle."
      },
      {
        "day": 3,
        "title": "İlk lokma",
        "goal": "Bir alışkanlığının ayrıntılarını gör",
        "duration_minutes": 15,
        "activity": "Bir ara öğünde ilk lokmanın kokusunu, dokusunu ve çiğnedikçe değişen tadını izle."
      },
      {
        "day": 4,
        "title": "Adımlarını hisset",
        "goal": "Hareket ederken odaklan",
        "duration_minutes": 20,
        "activity": "Bildiğin kısa bir yolda yürü. Ara sıra dikkatini ayağının yerden ayrıldığı ana getir."
      },
      {
        "day": 5,
        "title": "Düşünceyi fark et",
        "goal": "Daldığın anı tanı",
        "duration_minutes": 15,
        "activity": "İki kısa oturuşta aklına bir plan geldiğinde içinden bir kez ‘plan’ de ve nefesine dön."
      },
      {
        "day": 6,
        "title": "Sessiz oturuş",
        "goal": "Kendi ritmini bul",
        "duration_minutes": 20,
        "activity": "Beşer dakika otur, aralarda biraz yürü. Bakışını önünde rahat bir noktada tut."
      },
      {
        "day": 7,
        "title": "Kendi pratiğini seç",
        "goal": "Tekrarlamak istediğin çalışmayı bul",
        "duration_minutes": 20,
        "activity": "Haftadan iki çalışmayı yeniden dene. Yarın hangisine vakit ayırmak istediğini belirle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: oturarak farkındalık meditasyonu başlangıç",
        "url": "https://www.youtube.com/results?search_query=oturarak+fark%C4%B1ndal%C4%B1k+meditasyonu+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner zazen chair sitting",
        "url": "https://www.youtube.com/results?search_query=beginner+zazen+chair+sitting",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia | Zazen",
        "url": "https://en.wikipedia.org/wiki/Zazen",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Zihnini tamamen susturmaya çalışmak",
      "Nefesini zorla derinleştirmek",
      "Rahat etmek için pozisyon değiştirmeyi hata saymak"
    ],
    "quit_reasons": [
      {
        "reason": "Aklım sürekli dağılıyor.",
        "solution": "Her fark edişi bir tekrar say. Bir kez geri dönmen bile pratik."
      },
      {
        "reason": "Otururken sıkılıyorum.",
        "solution": "Koridorda on adım boyunca ayaklarının temasını izle."
      },
      {
        "reason": "Sessiz oda bulamıyorum.",
        "solution": "Duyduğun seslerden birini bugünkü odak noktan seç."
      }
    ]
  },
  "sudoku-logic-puzzles": {
    "shortDescription": "Bir rakamı neden tam o kareye yazabildiğini bulmak hoşuna gidiyorsa Sudoku sana göre. Önce küçük bir ızgarada kesin hamleleri görür, sonra aynı bakışı daha sıkışık bulmacalara taşırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 1,
      "creativity": 0.25,
      "physical_movement": 0,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kullanılmış kâğıt ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdekilerle aşağıdaki örneği çözebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dört satırlık ilk Sudoku’nu tamamla",
      "duration_minutes": 8,
      "materials_needed": "Kâğıt ve kalem.",
      "home_alternative": "Bir zarfın arkasına dört satır çizmen yeter.",
      "steps": [
        "Şu satırları alt alta kopyala. Noktalar boş kare: 1 . 3 4 / 3 4 . 2 / 2 . 4 3 / . 3 2 1.",
        "Izgarayı dört adet 2×2 kutuya ayır.",
        "Her boşluğa o satırda 1–4 arasında eksik kalan rakamı yaz.",
        "Her sütunda ve her kutuda dört farklı rakam bulunduğunu kontrol et."
      ],
      "success_criterion": "Boşluklara yukarıdan aşağıya 2, 1, 1, 4 yazdın ve her birini gerekçelendirebiliyorsun.",
      "expected_outcome": "Kurallarını elle kontrol ettiğin tamamlanmış bir mini Sudoku.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört boşluk",
        "goal": "Temel kuralı kavra",
        "duration_minutes": 10,
        "activity": "Mini örneği çöz. Sonra dolu tablodan başka dört kare silip yeniden doldur."
      },
      {
        "day": 2,
        "title": "Dokuzlu ızgara",
        "goal": "3×3 kutulara alış",
        "duration_minutes": 15,
        "activity": "Bir gazeteden kolay Sudoku seç. En dolu üç bölgedeki eksik rakamları kenara yaz."
      },
      {
        "day": 3,
        "title": "Aday listesi",
        "goal": "Bir karenin seçeneklerini çıkar",
        "duration_minutes": 15,
        "activity": "Dünkü tabloda beş boş kare seç. Satır, sütun ve kutuya bakarak her birine gelebilecek rakamları küçük yaz."
      },
      {
        "day": 4,
        "title": "Tek yer",
        "goal": "Bir rakamın zorunlu konumunu gör",
        "duration_minutes": 20,
        "activity": "Bir kutuda eksik bir rakam seç. Satır ve sütunlar yüzünden giremeyeceği kareleri tek tek ele."
      },
      {
        "day": 5,
        "title": "İkiliyi incele",
        "goal": "Bir ileri tekniği tanı",
        "duration_minutes": 20,
        "activity": "Bir satırda iki karenin de yalnızca 2 veya 7 olabildiği bir örnek çiz. Diğer karelerin adaylarından 2 ve 7’yi çıkar."
      },
      {
        "day": 6,
        "title": "Sessiz çözüm",
        "goal": "Teknikleri bir araya getir",
        "duration_minutes": 20,
        "activity": "Kolay bir bulmacada her kesin hamleden sonra ilgili adayları güncelle. Takıldığın kareyi daire içine al."
      },
      {
        "day": 7,
        "title": "Hamleni anlat",
        "goal": "Gerekçeni sınayabil",
        "duration_minutes": 20,
        "activity": "Daireye aldığın kareye dön. Son üç hamleni başka birine öğretiyormuş gibi birer cümleyle yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: sudoku aday belirleme çıplak çift",
        "url": "https://www.youtube.com/results?search_query=sudoku+aday+belirleme+%C3%A7%C4%B1plak+%C3%A7ift",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: sudoku hidden singles naked pairs tutorial",
        "url": "https://www.youtube.com/results?search_query=sudoku+hidden+singles+naked+pairs+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi | Sudoku",
        "url": "https://tr.wikipedia.org/wiki/Sudoku",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kutuyu kontrol edip sütunu atlamak",
      "İki adaydan birini tahminle yazmak",
      "Kesinleşen rakamı komşu aday listelerinde bırakmak"
    ],
    "quit_reasons": [
      {
        "reason": "Kocaman tablo gözümü korkutuyor.",
        "solution": "En dolu kutuyu seç. Bugünkü hedefin tek bir kesin rakam olsun."
      },
      {
        "reason": "Sonlara doğru çelişki çıkıyor.",
        "solution": "Son yazdığın rakamın satırını, sütununu ve kutusunu sırayla kontrol et."
      },
      {
        "reason": "Çok yavaş çözüyorum.",
        "solution": "Süre tutmayı bırak. Bu kez üç hamlenin neden doğru olduğunu bulmaya çalış."
      }
    ]
  },
  "cryptography-puzzles": {
    "shortDescription": "Şifre kırma konusunda rehber sunamam. Kriptografiyi merak ediyorsan açıkça verilen bir anahtarla kendi mesajını şifreleyip ilk metni eksiksiz geri okumayı deneyebilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.95,
      "creativity": 0.45,
      "physical_movement": 0,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Evden iki kâğıt parçası ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Bir parçayı anahtar kartı olarak kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Anahtar kartıyla bir renk mesajı yaz",
      "duration_minutes": 10,
      "materials_needed": "İki kâğıt parçası ve kalem.",
      "home_alternative": "Boş bir ambalajın iki yüzünü kart ve mesaj alanı olarak kullanabilirsin.",
      "steps": [
        "Kartına şu oyun anahtarını yaz: mor = ay, sarı = kuş, mavi = çam.",
        "Diğer kâğıda üç renkten oluşan bir dizi yaz.",
        "Her rengi karttaki karşılığıyla değiştirerek alt satıra kaydet.",
        "Renk satırını kapatıp anahtar kartıyla simgeleri yeniden renklere çevir."
      ],
      "success_criterion": "Geri okuduğun üç renk başlangıçtaki sırayla eşleşiyor.",
      "expected_outcome": "Çift yönde kullanabildiğin bir oyun kartı ve bir örnek mesaj.",
      "safety_note": "Bu kartı kelime oyunu için kullan. Kişisel bilgilerini oyun mesajlarına ekleme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Renk kartı",
        "goal": "Açık bir eşleme kur",
        "duration_minutes": 15,
        "activity": "İlk görevi yap. Aynı anahtarla ikinci bir renk dizisi yazıp geri oku."
      },
      {
        "day": 2,
        "title": "Simgeleri çiz",
        "goal": "Kartı okunaklı kıl",
        "duration_minutes": 20,
        "activity": "Altı hava durumu sözcüğüne altı ayrı şekil ver. Her şeklin adını kartta yanına yaz."
      },
      {
        "day": 3,
        "title": "İki yönlü sözlük",
        "goal": "Karttan hızlıca yararlan",
        "duration_minutes": 25,
        "activity": "Sözcükten şekle ve şekilden sözcüğe iki liste hazırla. Aynı hava raporunu ikisiyle yazıp oku."
      },
      {
        "day": 4,
        "title": "Açık yönerge",
        "goal": "Ayraçları tanımla",
        "duration_minutes": 25,
        "activity": "İki satırlık hava raporunda günleri ayıracak bir işaret seç. Kullanımını kartın altına örnekle yaz."
      },
      {
        "day": 5,
        "title": "Mesaj masası",
        "goal": "Kartın kullanılabilirliğini dene",
        "duration_minutes": 30,
        "activity": "Kartı ve raporu birlikte bir arkadaşına ver. Tek başınaysan metni kapatıp yalnızca kartla raporu sesli oku."
      },
      {
        "day": 6,
        "title": "Müze etiketi",
        "goal": "Tarihsel bağlam edin",
        "duration_minutes": 25,
        "activity": "Kriptografinin tarihçesinden bir haberleşme aracı seç. Kimlerin hangi amaçla kullandığını iki cümleyle anlat."
      },
      {
        "day": 7,
        "title": "Oyun zarfı",
        "goal": "Yeniden oynanabilir bir set hazırla",
        "duration_minutes": 30,
        "activity": "Anahtarı, kuralları ve üç kısa mesajı bir zarfa koy. Her mesajın düz metnini ayrı bir cevap kartına yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kriptografi tarihi haberleşme",
        "url": "https://www.youtube.com/results?search_query=kriptografi+tarihi+haberle%C5%9Fme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: history of cryptography museum exhibition",
        "url": "https://www.youtube.com/results?search_query=history+of+cryptography+museum+exhibition",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi | Kriptografi",
        "url": "https://tr.wikipedia.org/wiki/Kriptografi",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Aynı şekli iki sözcüğe vermek",
      "Anahtar kartını değiştirip eski mesajla kullanmak",
      "Simgeler arasında okunacak boşluk bırakmamak"
    ],
    "quit_reasons": [
      {
        "reason": "Çok fazla simge var.",
        "solution": "Üç sözcüklük renk kartına dön."
      },
      {
        "reason": "Çizmeyi sevmiyorum.",
        "solution": "Şekillerin yerine ay, kuş ve çam gibi kısa sözcükler kullan."
      },
      {
        "reason": "Mesaj yazacak konu bulamıyorum.",
        "solution": "Pencereden bakıp bugünün havasını iki simgeyle anlat."
      }
    ]
  },
  "haiku-poetry": {
    "shortDescription": "Sadece 5-7-5 hece ölçüsüyle, tek bir anı veya doğa gözlemini üç kısa dizeye sığdıran geleneksel Japon şiir sanatı. Az kelimeyle büyük bir sahne kurmak zihnini dinginleştirir ve gündelik ayrıntıları fark etmeni sağlar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.85,
      "creativity": 0.9,
      "physical_movement": 0,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Cep boy not defteri veya tek sayfa kağıt",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki herhangi bir defter yeterli"
        },
        {
          "item": "Kurşun veya tükenmez kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Hece sayarken silmek gerekebilir"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Pencereden Gördüğün Tek Bir Anı 5-7-5 Heceye Sığdır",
      "duration_minutes": 10,
      "materials_needed": "Kalem ve küçük bir kağıt parçası",
      "home_alternative": "Hiçbir şey almadan masandaki bir kağıdın arkasıyla hemen başlayabilirsin.",
      "steps": [
        "1 dakika boyunca sadece pencereden dışarıya veya odandaki ışığa bak; hareket eden ya da mevsimi hissettiren tek bir şey seç (örneğin bir yaprak, kahve buharı, yağmur damlası).",
        "Gördüğün sahneyi süslemeli sıfatlar kullanmadan düz bir cümleyle yaz.",
        "Bu sahneyi 1. dize 5 hece, 2. dize 7 hece, 3. dize 5 hece olacak şekilde kırp; son dizede küçük bir şaşırtma veya durak (kesme) bırak.",
        "Sesli okuyarak heceleri parmağınla say ve ritmin akıp akmadığını kontrol et."
      ],
      "success_criterion": "İlk dize 5, ikinci dize 7, üçüncü dize 5 hece içeriyor ve şiir bir duyguyu doğrudan anlatmak yerine somut bir görüntü çiziyor.",
      "expected_outcome": "Günün o anını donduran ilk özgün haiku şiirin.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Anı Yakalamak",
        "goal": "Hece sayma ritmine girmek",
        "duration_minutes": 15,
        "activity": "Pencere önündeki bir görüntü üzerine 2 adet 5-7-5 haiku yaz."
      },
      {
        "day": 2,
        "title": "Mevsim Kelimesi (Kigo)",
        "goal": "Mevsimi hissettiren somut imgeler kullanmak",
        "duration_minutes": 15,
        "activity": "İçinde 'sıcak', 'soğuk' kelimeleri geçmeden o mevsimi anlatan 2 haiku üret."
      },
      {
        "day": 3,
        "title": "Ses ve Koku Odaklı Haiku",
        "goal": "Görsellik dışındaki duyuları devreye sokmak",
        "duration_minutes": 20,
        "activity": "Mutfaktan veya sokaktan gelen bir sese ve kokuya odaklanan 2 haiku yaz."
      },
      {
        "day": 4,
        "title": "Usta Okuması",
        "goal": "Klasik Japon haiku mantığını hissetmek",
        "duration_minutes": 15,
        "activity": "Matsuo Basho'dan 5 haiku oku ve hangi iki zıt imgeyi yan yana koyduğunu incele."
      },
      {
        "day": 5,
        "title": "Kentsel Haiku",
        "goal": "Doğayı şehir hayatında yakalamak",
        "duration_minutes": 20,
        "activity": "Toplu taşıma, trafik lambası veya yağmurlu kaldırım hakkında 2 şehir haikusu yaz."
      },
      {
        "day": 6,
        "title": "Editörlük ve Kırpma",
        "goal": "Gereksiz sıfatları atıp şiiri keskinleştirmek",
        "duration_minutes": 20,
        "activity": "Hafta boyunca yazdığın şiirlerden en beğendiğin 3 tanesini seç ve kelimelerini daha yalın olanlarla değiştir."
      },
      {
        "day": 7,
        "title": "Haftalık Seçki",
        "goal": "Üretilenleri derlemek",
        "duration_minutes": 15,
        "activity": "En iyi haikunu temiz bir karta tarih atarak geçir ve kitap ayracı olarak kullan."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: haiku nedir nasıl yazılır",
        "url": "https://www.youtube.com/results?search_query=haiku+nedir+nas%C4%B1l+yaz%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to write haiku poetry",
        "url": "https://www.youtube.com/results?search_query=how+to+write+haiku+poetry",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Haiku",
        "url": "https://tr.wikipedia.org/wiki/Haiku",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Haikuyu kafiyeli yapmaya çalışıp doğal görüntüyü zorlamak (geleneksel haikuda kafiye aranmaz).",
      "Somut bir sahne yerine 'mutluluk güzeldir' gibi soyut felsefi cümleler kurmak.",
      "Türkçenin eklemeli yapısı yüzünden 5-7-5 heceye sığmayan çok uzun kelimeler seçip ritmi boğmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yazdıklarım basit ve sıradan geliyor.",
        "solution": "Haiku zaten sıradan olandaki güzelliği göstermektir; büyük anlamlar yükleme, sadece gördüğünü net yaz."
      },
      {
        "reason": "5-7-5 hece kalıbı Türkçe kelimelerde çok dar geliyor.",
        "solution": "İngilizce ve modern haikuda bazen serbest hece (3 kısa dize) kullanılır; takılırsan önce fikri yaz, sonra heceyi ayarla."
      },
      {
        "reason": "Yazacak konu bulamıyorum.",
        "solution": "Gün içinde yürürken dikkatini çeken bir rengi veya sesi hemen not al; akşam masaya o tek kelimeyle otur."
      }
    ]
  },
  "zen-rock-balancing": {
    "shortDescription": "Hiçbir yapıştırıcı ya da destek olmadan sadece yerçekimi, sürtünme ve sabrınla taşları üst üste dengelediğin saf bir odaklanma pratiği. Ellerindeki en küçük titremeyi fark ettirip nefesini yavaşlatır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.95,
      "creativity": 0.65,
      "physical_movement": 0.2,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.95,
      "social_connection": 0.05
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Pürüzlü yüzeyli 5-6 adet farklı boyda taş",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Parktan, sahilden veya dereden toplanabilir; parlak cilalı taşlar kayar"
        },
        {
          "item": "Düz ve sabit bir zemin veya keçe masa altlığı",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evde masayı çizmemesi için eski bir bez/karton"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Taşlı Tripod Denge Kulesi",
      "duration_minutes": 10,
      "materials_needed": "3 adet farklı büyüklükte, yüzeyi hafif pürüzlü taş ve masa üstüne sereceğin eski bir bez",
      "home_alternative": "Dışarı çıkıp taş toplayana kadar evdeki pürüzsüz olmayan 3-4 kuru ahşap parçası veya farklı boydaki pürüzlü silgi/karton kutu köşeleriyle denge noktası (tripod) bulma pratiği yapabilirsin.",
      "steps": [
        "En büyük taşı taban olarak bezin üstüne koy ve üst yüzeyinde üç küçük tümseğin oluşturduğu doğal bir çukur (tripod noktası) ara.",
        "Orta boy taşı al, parmaklarınla çok hafifçe gezdirerek taban taşındaki üç temas noktasının aynı anda değdiği 'kilitlenme' hissini yakala.",
        "Doğru noktayı bulduğunda parmaklarını aniden çekme; önce bir parmağını, sonra diğerlerini milimetrelerle gevşet.",
        "Taş kendi başına durunca nefesini tutmadan son küçük taşı da üstüne aynı üç nokta kuralıyla yerleştir."
      ],
      "success_criterion": "Üç taş yapıştırıcı olmadan en az 30 saniye boyunca el değmeden ayakta duruyor.",
      "expected_outcome": "Gözlerine inanamayacağın kadar ince bir temas noktasında duran ilk minik denge kulen.",
      "safety_note": "Evde çalışırken taşların devrilip cam masa veya parkeyi çizmemesi için mutlaka altına kalın bir havlu veya karton ser; çok büyük ağır taşları yüksekte dengeleme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üç Nokta Teması",
        "goal": "Sürtünme ve tripod kilidini hissetmek",
        "duration_minutes": 15,
        "activity": "Doğal pürüzlü 3 taşı üst üste dikey olarak dengelemeye çalış."
      },
      {
        "day": 2,
        "title": "Dörtlü Kule",
        "goal": "El titremesini nefesle kontrol etmek",
        "duration_minutes": 20,
        "activity": "Nefes verirken parmaklarını çekme tekniğiyle 4 taştan oluşan bir kule kur."
      },
      {
        "day": 3,
        "title": "Ağırlık Merkezi Kaydırma",
        "goal": "Simetrik olmayan taşları dengelemek",
        "duration_minutes": 20,
        "activity": "Üstteki taşı biraz yana taşırarak dengeyi karşı taraftaki ağırlıkla yakala."
      },
      {
        "day": 4,
        "title": "Taş Avı ve Seçimi",
        "goal": "Hangi taşın iyi kilitlendiğini gözle ayırt etmek",
        "duration_minutes": 15,
        "activity": "Yürüyüş sırasında 6-7 farklı pürüzlü taş topla, yıka ve dokularını incele."
      },
      {
        "day": 5,
        "title": "Ters Üçgen (Baş Aşağı)",
        "goal": "Alttan daralan taşı yukarıda tutmak",
        "duration_minutes": 20,
        "activity": "Altı sivri üstü geniş bir taşı geniş taban taşının çukurunda dik tutmayı dene."
      },
      {
        "day": 6,
        "title": "Karşı Ağırlık (Counterbalance)",
        "goal": "Yan duran bir yapıyı üst taşla kilitlemek",
        "duration_minutes": 20,
        "activity": "İki taşı açılı yerleştirip üçüncü taşla baskı uygulayarak kilitle."
      },
      {
        "day": 7,
        "title": "Sessiz Yıkım",
        "goal": "Bağlanmamayı ve anın tadını çıkarmayı öğrenmek",
        "duration_minutes": 15,
        "activity": "Haftanın en güzel 5 taşlı kulesini kur, fotoğrafını çek ve huzurla boz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: taş dengeleme sanatı rock balancing",
        "url": "https://www.youtube.com/results?search_query=ta%C5%9F+dengeleme+sanat%C4%B1+rock+balancing",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: rock balancing tutorial tripod method",
        "url": "https://www.youtube.com/results?search_query=rock+balancing+tutorial+tripod+method",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Rock balancing",
        "url": "https://en.wikipedia.org/wiki/Rock_balancing",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Dere veya sahildeki tamamen yuvarlak ve cam gibi pürüzsüz taşlarla başlamak (hiç sürtünme olmaz).",
      "Taş düşerken sinirlenip acele etmek; bu ellerin daha çok titremesine neden olur.",
      "Tek bir temas noktası aramak (denge en az üç mikro temas noktası ister)."
    ],
    "quit_reasons": [
      {
        "reason": "Tam bırakacakken hep devriliyor, sinirim bozuluyor.",
        "solution": "Taşı bırakırken nefesini yavaşça ver ve dirseklerini masaya yaslayarak bilek titremesini sıfırla."
      },
      {
        "reason": "Evde uygun taş bulamıyorum.",
        "solution": "İnşaat veya park kenarlarındaki kırık, pürüzlü mıcır/bazalt taşları cilalı çakıllardan kat kat daha iyi tutar."
      },
      {
        "reason": "Masada yer kaplıyor.",
        "solution": "Zaten kalıcı bir heykel yapmıyorsun; 15 dakikalık seans bitince taşları küçük bir bez torbaya koyup kaldırabilirsin."
      }
    ]
  },
  "chess-blindfold": {
    "shortDescription": "Tahtaya ve taşlara bakmadan, tüm 64 kareyi ve pozisyonu zihninde canlandırarak satranç oynama becerisi. Görselleştirme kasını, çalışma belleğini ve odaklanma derinliğini şaşırtıcı hızda güçlendirir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 1,
      "creativity": 0.5,
      "physical_movement": 0,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Sadece zihin (ve istersen hamleleri not etmek için kağıt kalem)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Tahtasız oynandığı için ekipman gerekmez"
        },
        {
          "item": "Kontrol amaçlı kağıda çizili 8x8 boş ızgara",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "İlk hafta kare renklerini doğrulamak için faydalıdır"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Zihinde Kare Rengi ve At Zıplaması Testi",
      "duration_minutes": 10,
      "materials_needed": "Malzeme gerekmez; sadece sessiz bir köşe",
      "home_alternative": "Tamamen ücretsizdir; gözlerini kapatıp hemen deneyebilirsin.",
      "steps": [
        "Gözlerini kapat ve a1 karesinin siyah olduğunu hatırla (harf ve sayı toplamı çiftse siyah, tekse beyaz; örn. e4 -> 5+4=9 yani beyaz).",
        "Zihninde 5 rastgele kare seç (c3, f6, h2, d5, a8) ve her birinin rengini 3 saniyede söyle.",
        "Şimdi g1 karesine bir beyaz at koy; f3'e, oradan e5'e, oradan d7'ye zıplatarak her adımın karesini ve rengini yüksek sesle söyle.",
        "Son olarak tüm boş tahtada beyaz ve siyah şahları koyup sadece Vezirle tek başına mat etme fikrini hayal et."
      ],
      "success_criterion": "Rastgele seçtiğin 5 karenin rengini hatasız biliyor ve atı 3 hamle zihninde kaybetmeden gezdirebiliyorsun.",
      "expected_outcome": "64 karelik satranç tahtasının zihnindeki koordinat haritasının ilk kez canlanması.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Koordinat ve Renk",
        "goal": "Karelere bakmadan renk ve çaprazları bilmek",
        "duration_minutes": 20,
        "activity": "Gözün kapalı 15 rastgele karenin rengini tahmin et, c1-h6 gibi çaprazlardaki tüm kareleri sırayla say."
      },
      {
        "day": 2,
        "title": "Tek Taş Gezintisi",
        "goal": "At ve fil hareketlerini zihinde izlemek",
        "duration_minutes": 25,
        "activity": "a1'deki bir atı gözün kapalı 5 hamlede h8'e götürecek yolu kafandan kur."
      },
      {
        "day": 3,
        "title": "Üç Taşlı Oyun Sonu",
        "goal": "Birden fazla taşı aynı anda takip etmek",
        "duration_minutes": 25,
        "activity": "Şah+Kale vs Şah pozisyonunu kafanda kurup 4-5 hamlelik sıkıştırmayı hayal et."
      },
      {
        "day": 4,
        "title": "Kısa Açılış Görselleştirme",
        "goal": "Başlangıç diziliminden 5 hamle uzaklaşmak",
        "duration_minutes": 25,
        "activity": "Klasik 5 hamlelik bir açılışı (örneğin İtalyan Açılışı) kafandan oyna ve son konumdaki tüm taşları say."
      },
      {
        "day": 5,
        "title": "Mini Zihin Bulmacası",
        "goal": "Basit 1 hamlede matları tahtasız çözmek",
        "duration_minutes": 25,
        "activity": "Bir arkadaşından veya kağıda yazdığın 3 taşlık basit bir mat pozisyonunu dinleyip tahtaya bakmadan çöz."
      },
      {
        "day": 6,
        "title": "10 Hamlelik Parti",
        "goal": "Merkez mücadelesinde taşları kaybetmemek",
        "duration_minutes": 35,
        "activity": "Hayali rakibe karşı 10 hamlelik tam bir oyun kurgula; her 3 hamlede bir tahtadaki tüm taşların yerini tekrar et."
      },
      {
        "day": 7,
        "title": "Tam Körleme Denemesi",
        "goal": "Tahtasız kesintisiz oyun pratiği",
        "duration_minutes": 25,
        "activity": "Bir arkadaşın tahtada hamleleri oynarken sen sırtın dönük sadece notasyon söyleyerek 15 hamle oyna."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: körleme satranç nasıl oynanır",
        "url": "https://www.youtube.com/results?search_query=k%C3%B6rleme+satran%C3%A7+nas%C4%B1l+oynan%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to play blindfold chess visualization",
        "url": "https://www.youtube.com/results?search_query=how+to+play+blindfold+chess+visualization",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Körleme satranç",
        "url": "https://tr.wikipedia.org/wiki/K%C3%B6rleme_satran%C3%A7",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk günden tam 32 taşlı bir oyunu kafada tutmaya çalışıp 6. hamlede pes etmek.",
      "Tahtayı kare kare ezberlemek yerine 4x4'lük dört çeyrek bölgeye bölüp hatırlamamak.",
      "Satranç notasyonuna (e4, Af3 gibi) tam alışmadan körleme denemeye çalışmak."
    ],
    "quit_reasons": [
      {
        "reason": "8. hamleden sonra piyonların nerede olduğunu unutuyorum.",
        "solution": "Körleme oynayan ustalar bile tüm tahtayı fotoğraf gibi görmez; sadece aktif taşların ilişkilerini hatırlar. 4-5 taşlı oyun sonlarıyla başla."
      },
      {
        "reason": "Başım ağrıyor, çok yorucu.",
        "solution": "Günde 15-20 dakikayı geçme; bu tamamen bir zihinsel kas antrenmanı, kısa setler halinde gelişir."
      },
      {
        "reason": "Karşımda oynayacak kimse yok.",
        "solution": "Kendi kendine yüksek sesle hem beyazı hem siyahı oynayabilir veya telefon ekranını kapatıp sesli hamle okuyan araçlarla çalışabilirsin."
      }
    ]
  },
  "speed-reading": {
    "shortDescription": "Göz hareketlerini hızlandırıp kafandaki iç seslendirmeyi azaltarak okuma ritmini ve odaklanma gücünü artıran bir okuma disiplini. Amaç kelimeleri atlamak değil, gözünün bir bakışta daha geniş kelime gruplarını kavramasını sağlamak.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.15,
      "physical_movement": 0,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.35,
      "social_connection": 0.05
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Evdeki herhangi bir roman veya deneme kitabı",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Akademik metinle değil, akıcı bir kitapla başla"
        },
        {
          "item": "Okuma takipçisi olarak kalem veya parmak",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Gözün geri dönmesini engeller"
        },
        {
          "item": "Saat/kronometre (süre ölçmek için)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki saat veya basit zamanlayıcı"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Başlangıç Hızı Ölçümü ve Kalemle Kılavuzluk",
      "duration_minutes": 10,
      "materials_needed": "Akıcı bir kitap, kapağı kapalı bir kalem, zamanlayıcı",
      "home_alternative": "Evdeki herhangi bir basılı kitap ve bir kalemle anında uygulanır.",
      "steps": [
        "Zamanlayıcıyı 1 dakikaya kur ve normal hızında oku; süre bitince okuduğun satır sayısını ortalama satır kelime sayısıyla (yaklaşık 10) çarpıp başlangıç hızını not et.",
        "Şimdi kapağı kapalı bir kalemin ucunu satırın hemen altına koy ve gözünle değil, kalemin sabit akışıyla satırı soldan sağa takip et.",
        "İlk kelimeden ve son kelimeden yarım santim içeriden başla-bitir (çevresel görüşün uçları zaten görür).",
        "1 dakika bu şekilde oku ve sonunda okuduğun paragrafı aklından 2 cümleyle özetle."
      ],
      "success_criterion": "Gözün bir önceki satıra geri sıçramadan (regresyon yapmadan) sayfayı bitiriyor ve ana fikri anlatabiliyorsun.",
      "expected_outcome": "İlk 10 dakikada başlangıç okuma hızını net olarak bilmek ve kalem kılavuzluğuyla dikkatinin dağılmadığını görmek.",
      "safety_note": "Göz yorgunluğu hissedersen hemen 20 saniye uzağa bakıp gözlerini dinlendir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Taban Hız ve Kalem Kılavuzu",
        "goal": "Geri dönüş (regresyon) alışkanlığını kırmak",
        "duration_minutes": 20,
        "activity": "Başlangıç hızını ölç, ardından 15 dakika kalem ucuyla satır takibi yaparak oku."
      },
      {
        "day": 2,
        "title": "İç Sesi Susturma",
        "goal": "Kelimeleri içinden tek tek telaffuz etmeyi azaltmak",
        "duration_minutes": 25,
        "activity": "Okurken içinden yavaşça '1-2-3-4' sayarak ya da dudaklarını kıpırdatmadan sadece görsel anlam yakalayarak 20 dakika çalış."
      },
      {
        "day": 3,
        "title": "Blok Okuma (Grup Kavrama)",
        "goal": "Tek kelime yerine 2-3 kelimeyi bir arada görmek",
        "duration_minutes": 25,
        "activity": "Bir satırda gözünü sadece 3 noktada durdurarak (baş, orta, son) ritmik okuma yap."
      },
      {
        "day": 4,
        "title": "Göz Kasları ve Esneklik",
        "goal": "Çevresel görüş alanını genişletmek",
        "duration_minutes": 20,
        "activity": "Kitap sütununun tam ortasına hayali bir çizgi çiz ve sağ-sol kenarları aynı anda görmeye çalışarak oku."
      },
      {
        "day": 5,
        "title": "Hız Patlaması (Pacing)",
        "goal": "Beyni konfor alanının üstündeki hıza alıştırmak",
        "duration_minutes": 30,
        "activity": "Anlama kaygısı gütmeden 3 dakika çok hızlı kalem gezdir, ardından normal konforlu hızına dönüp farkı hisset."
      },
      {
        "day": 6,
        "title": "Ön İzleme (Skimming)",
        "goal": "Metnin haritasını okumadan önce çıkarmak",
        "duration_minutes": 30,
        "activity": "Bir bölümün başlıklarını, ilk ve son cümlelerini 2 dakikada tarayıp sonra bütün bölümü hızlıca oku."
      },
      {
        "day": 7,
        "title": "Yeniden Ölçüm ve Özet",
        "goal": "Haftalık ilerlemeyi ve anlama oranını test etmek",
        "duration_minutes": 30,
        "activity": "1 dakikalık hız testi yap, 20 dakika keyif için oku ve okuduklarını 5 maddede defterine özetle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hızlı okuma teknikleri ve egzersizleri",
        "url": "https://www.youtube.com/results?search_query=h%C4%B1zl%C4%B1+okuma+teknikleri+ve+egzersizleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: speed reading techniques comprehension",
        "url": "https://www.youtube.com/results?search_query=speed+reading+techniques+comprehension",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Hızlı okuma",
        "url": "https://tr.wikipedia.org/wiki/H%C4%B1zl%C4%B1_okuma",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Anlamadan sadece sayfaları hızlı çevirip bunu hızlı okuma sanmak.",
      "İlk haftada felsefe veya ağır teknik kitaplar üzerinde hız denemesi yapmak.",
      "Her kelimeyi düz bir hızda okumaya çalışmak (kolay yerler hızlanır, önemli yerler yavaşlar)."
    ],
    "quit_reasons": [
      {
        "reason": "Hızlanınca okuduğumdan hiçbir şey anlamıyorum.",
        "solution": "Anlama başlangıçta geçici düşer; önce kalemi anladığın hızın sadece %15 üstünde gezdir ve her sayfa sonunda 1 cümle özetle."
      },
      {
        "reason": "Okuma keyfim kaçıyor, yarış gibi geliyor.",
        "solution": "Hızlı okumayı sevdiğin edebiyatta değil; makale, iş metni veya bilgi kitaplarında bir araç olarak kullan."
      },
      {
        "reason": "İçimdeki okuma sesi hiç susmuyor.",
        "solution": "İç ses tamamen yok edilmez, sadece hızlanır; gözünü hızlandırırsan iç sesin de otomatik olarak özetlemeye geçer."
      }
    ]
  },
  "memory-palace": {
    "shortDescription": "Antik Yunan'dan beri kullanılan, iyi bildiğin mekanların odalarına abartılı zihinsel imgeler yerleştirerek listeleri, konuşmaları veya ders notlarını zahmetsizce hatırlama sanatı. Beyninin doğal mekan hafızasını süper güce dönüştürürsün.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.95,
      "creativity": 0.8,
      "physical_movement": 0,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.35,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Zihninde net canlandırabildiğin bir mekan (kendi evin)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Fiziksel bir eşya gerekmez"
        },
        {
          "item": "İstasyon listesini yazmak için kağıt ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "İlk mekan duraklarını sıralamak için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Evinde 5 Duraklı Alışveriş Listesi Sarayı",
      "duration_minutes": 10,
      "materials_needed": "Kağıt, kalem ve 5 maddelik rastgele bir liste (ör. süt, soğan, pil, süpürge, elma)",
      "home_alternative": "Tamamen ücretsiz bir zihin pratiğidir; oturduğun yerden evini hayal ederek yapabilirsin.",
      "steps": [
        "Evinde kapıdan giriş sırasıyla 5 sabit durak belirle: 1-Dış kapı kolu, 2-Ayakkabılık, 3-Banyo aynası, 4-Buzdolabı, 5-Koltuk.",
        "Listedeki her kelimeyi o durağa mümkün olduğunca komik, hareketli ve tuhaf bir görüntüyle bağla (örneğin kapı kolunu açınca üstüne şelale gibi SÜT dökülsün; ayakkabılıktan ağlayan dev bir SOĞAN çıksın).",
        "Gözlerini kapatıp bu 5 durakta hayalen yürü; her durağa baktığında o abartılı sahneyi ses ve kokusuyla 3 saniye izle.",
        "Şimdi listeyi baştan sona ve hatta sondan başa say."
      ],
      "success_criterion": "5 maddeyi hem baştan sona hem de tersten hiç takılmadan söyleyebiliyorsun.",
      "expected_outcome": "İlk denemede normalde unutacağın bağlantısız kelimeleri saniyeler içinde tersten bile hatırlamak.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk 5 Durak",
        "goal": "Abartılı ve hareketli imge kurmayı öğrenmek",
        "duration_minutes": 15,
        "activity": "Kendi evinde 5 durak seçip 5 rastgele eşyayı yerleştir ve 1 saat sonra tekrar hatırla."
      },
      {
        "day": 2,
        "title": "10 Duraklı Rota",
        "goal": "Mekan duraklarını saat yönünde sıralamak",
        "duration_minutes": 20,
        "activity": "Evindeki 10 nesneyi (kapı, vestiyer, lavabo, fırın vb.) numaralandırıp 10 maddelik bir listeyi yerleştir."
      },
      {
        "day": 3,
        "title": "Soyut Kavramları Somutlaştırma",
        "goal": "Ezberlenmesi zor kelimelere görsel kılık vermek",
        "duration_minutes": 20,
        "activity": "Örneğin 'enflasyon' kelimesini şişen bir balon olarak hayal edip 5 kavramlık bir sunumu saraya koy."
      },
      {
        "day": 4,
        "title": "İkinci Saray İnşası",
        "goal": "Farklı konular için ayrı mekanlar kullanmak",
        "duration_minutes": 15,
        "activity": "Okulunu, iş yerini veya bir arkadaşının evini 10 duraklı ikinci bir saray olarak kağıda listele."
      },
      {
        "day": 5,
        "title": "Tarih ve Sayı Kodlama",
        "goal": "Basit sayı-şekil tekniğiyle tarih tutmak",
        "duration_minutes": 20,
        "activity": "0-9 arası rakamları benzer şekillere (1=mum, 2=kuğu, 8=kardan adam) çevirip önemli 3 tarihi odalara koy."
      },
      {
        "day": 6,
        "title": "Hızlı Yerleştirme",
        "goal": "Görselleştirme hızını artırmak",
        "duration_minutes": 15,
        "activity": "15 kelimelik rastgele bir listeyi her birine en fazla 8 saniye ayırarak 15 durağa yerleştir."
      },
      {
        "day": 7,
        "title": "Geri Çağırma Testi",
        "goal": "Kalıcılığı doğrulamak",
        "duration_minutes": 15,
        "activity": "Dün yerleştirdiğin 15 kelimeyi kağıda bakmadan tekrar yürü ve eksikleri görselleştirmeyi güçlendirerek düzelt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hafıza sarayı tekniği nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=haf%C4%B1za+saray%C4%B1+tekni%C4%9Fi+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: memory palace method of loci tutorial",
        "url": "https://www.youtube.com/results?search_query=memory+palace+method+of+loci+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi: Hafıza sarayı (Loci yöntemi)",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%3A%20Haf%C4%B1za%20saray%C4%B1%20%28Loci%20y%C3%B6ntemi%29%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sıkıcı ve hareketsiz imgeler kurmak (masadaki elma unutulur, masada dans eden dev elma unutulmaz).",
      "Mekan içindeki durakları karışık sırayla seçip yürürken yolunu kaybetmek (hep tek yönde ilerle).",
      "Bir saraydaki eski veriyi temizlemeden aynı duraklara yeni şeyler koyup karıştırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Soyut kelimeleri zihnimde resme çeviremiyorum.",
        "solution": "Kelimenin anlamına değil sesine odaklan; örneğin 'adalet' için terazi, 'demokrasi' için oylama sandığına atlayan bir 'demo' karakteri kullan."
      },
      {
        "reason": "Mekan bulmakta zorlanıyorum.",
        "solution": "Sadece evin değil; çocukluk sokağın, gittiğin kafe, hatta iyi bildiğin bir bilgisayar oyununun haritası bile harika saraydır."
      },
      {
        "reason": "Normal ezberlemek daha kolay geliyor.",
        "solution": "İlk 3 gün öyle hissettirir ama 20 maddelik sırayı 1 hafta sonra hala hatırladığında tekniğin gücünü fark edeceksin."
      }
    ]
  },
  "journaling-bullet": {
    "shortDescription": "Karmaşık uygulamalar yerine tek bir noktalı defter ve basit sembollerle görevlerini, alışkanlıklarını ve zihnindekileri düzene soktuğun analog planlama sistemi. Süslemeden önce zihnini boşaltıp netleştirmeye odaklanır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.85,
      "creativity": 0.65,
      "physical_movement": 0,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.05
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "A5 boyutunda noktalı (dot-grid) defter",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "İçindekiler ve sayfa numaralı olması büyük kolaylık sağlar"
        },
        {
          "item": "Akıcı siyah jel veya roller kalem (0.5 mm)",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Sayfadan arkaya mürekkep geçirmeyen bir model seç"
        },
        {
          "item": "15 cm şeffaf cetvel",
          "is_mandatory": false,
          "approx_cost": 25,
          "note": "Çizgileri düz çekmek istersen"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Hızlı Kayıt (Rapid Logging) ile Bugünün Sayfası",
      "duration_minutes": 10,
      "materials_needed": "Noktalı defter ve kalem",
      "home_alternative": "Defter almadan önce evdeki boş bir kareli/çizgisiz deftere kendi kaleminle hemen uygulayabilirsin.",
      "steps": [
        "Defterin en başına 'İçindekiler' başlığı atıp ilk 2 sayfayı boş bırak; kalan sayfaların sağ alt köşelerini 1'den 20'ye kadar numarala.",
        "3. sayfaya bugünün tarihini at ve aklındaki her şeyi kısa satırlar halinde alt alta yaz (uzun paragraf kurma).",
        "Her satırın başına basit bir işaret koy: Yapılacak iş için nokta (•), not/düşünce için tire (—), etkinlik için boş daire (○).",
        "Tamamladığın görevin noktasını çarpıya (×) çevir, ertelediğine sağ ok (>) koy."
      ],
      "success_criterion": "Kafandaki tüm dağınık işler tek bir sayfada sembollerle ayrılmış durumda görünüyor.",
      "expected_outcome": "Sadece 10 dakikada zihnini rahatlatan, ertesi güne hazır çalışan bir günlük sistem.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İçindekiler ve İlk Gün",
        "goal": "Anahtar sembolleri (Key) tanımak",
        "duration_minutes": 20,
        "activity": "İçindekiler sayfasını hazırla ve bugünün görev/notlarını hızlı kayıt yöntemiyle yaz."
      },
      {
        "day": 2,
        "title": "Aylık Görünüm (Monthly Log)",
        "goal": "Ayın tamamını tek bakışta görmek",
        "duration_minutes": 20,
        "activity": "Karşılıklı iki sayfanın soluna ayın günlerini alt alta yaz, sağına bu ay bitmesi gereken ana görevleri ekle."
      },
      {
        "day": 3,
        "title": "Zihin Boşaltma (Brain Dump)",
        "goal": "Bekleyen tüm işleri kağıda dökmek",
        "duration_minutes": 20,
        "activity": "Yeni bir sayfada haftalardır ertelediğin ne varsa listeleyip gerçekten önemli 3 tanesini işaretle."
      },
      {
        "day": 4,
        "title": "Basit Alışkanlık Takibi",
        "goal": "Günlük rutinleri gözlemlemek",
        "duration_minutes": 15,
        "activity": "Sadece 3 alışkanlık (ör. su, yürüyüş, okuma) için ayın günlerine göre minik kutucuklar çiz."
      },
      {
        "day": 5,
        "title": "Akşam Refleksiyonu",
        "goal": "Günü 5 dakikada kapatmak",
        "duration_minutes": 15,
        "activity": "Akşam defteri açıp bitenlere × koy, bitmeyenleri yarına aktar ve günün 1 olumlu notunu yaz."
      },
      {
        "day": 6,
        "title": "Özel Koleksiyon Sayfası",
        "goal": "İhtiyacına göre sayfa üretmek",
        "duration_minutes": 15,
        "activity": "İzlenecek filmler, okunacak kitaplar veya bütçe için tek sayfalık bir koleksiyon açıp İçindekiler'e ekle."
      },
      {
        "day": 7,
        "title": "Haftalık Taşıma (Migration)",
        "goal": "Önemsiz işleri elemeyi öğrenmek",
        "duration_minutes": 15,
        "activity": "Hafta boyunca yapılmayan görevlere bak; hala önemliyse gelecek haftaya taşı, değilse üstünü çiz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bullet journal nasıl tutulur sade",
        "url": "https://www.youtube.com/results?search_query=bullet+journal+nas%C4%B1l+tutulur+sade",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: original bullet journal method ryder carroll",
        "url": "https://www.youtube.com/results?search_query=original+bullet+journal+method+ryder+carroll",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Bullet Journal",
        "url": "https://en.wikipedia.org/wiki/Bullet_Journal",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sosyal medyadaki süslü çizimlere özenip defteri planlama aracından stresli bir resim ödevine çevirmek.",
      "Bir ayın sayfalarını önceden tek tek çizmek (ihtiyacın oldukça günleri açmak BuJo'nun özüdür).",
      "Her şeye renkli kalem ve cetvel kullanıp 2 dakikalık notu 20 dakikaya uzatmak."
    ],
    "quit_reasons": [
      {
        "reason": "Çizim yeteneğim yok, defterim çirkin görünüyor.",
        "solution": "Yaratıcısı Ryder Carroll'un orijinal sistemi tamamen siyah tek kalemle ve çizimsizdir; işlevsellik estetikten önce gelir."
      },
      {
        "reason": "Birkaç gün yazmayı unuttum, düzen bozuldu.",
        "solution": "Boş kalan günleri sorun etme; kaldığın sayfanın hemen altına bugünün tarihini atıp devam et."
      },
      {
        "reason": "Aynı görevleri her gün yeniden yazmaktan bıktım.",
        "solution": "Bir görevi 3 kez ertelerken kendini yakalarsan dur ve sor: 'Bu gerçekten gerekli mi, yoksa parçalara mı bölmeliyim?'"
      }
    ]
  },
  "philosophy-reading": {
    "shortDescription": "Marcus Aurelius, Epiktetos ve Seneca gibi Stoacı düşünürlerin metinlerini okuyup kendi kontrol alanını ve tepkilerini akşam notlarıyla tarttığın pratik bir bilgelik hobisi. Felsefeyi kitaplardan çıkarıp bugünkü stresine ilaç yapmanı sağlar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.45,
      "physical_movement": 0,
      "discovery_curation": 0.7,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Herhangi bir defter ve kalem (akşam refleksiyonu için)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evde bulunan defter yeterli"
        },
        {
          "item": "Açık kaynak çevrimiçi Stoacı metinler veya kütüphaneden kitap",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Halk kütüphanelerinde Kendime Düşünceler kolayca bulunur"
        },
        {
          "item": "Marcus Aurelius - Kendime Düşünceler (basılı kitap)",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "Altını çizerek okumak istersen"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kontrol Dikotomisi ve İlk Akşam Muhasebesi",
      "duration_minutes": 12,
      "materials_needed": "Kağıt, kalem ve sessiz bir akşam vakti",
      "home_alternative": "Hiçbir kitap almadan tamamen evdeki kağıt kalemle uygulanabilir.",
      "steps": [
        "Kağıdın ortasından dikey bir çizgi çek; sol tarafa 'Kontrolümde Olanlar', sağ tarafa 'Kontrolümde Olmayanlar' yaz.",
        "Bugün seni geren veya üzen tek bir olayı seç (örneğin trafik, birinin söylediği söz, ertelenen bir iş).",
        "Olayla ilgili tepkini ve eylemini sol tarafa, başkalarının davranışını ve geçmişi sağ tarafa yaz.",
        "Altına şu soruyu cevapla: 'Yarın bu konuda sadece sol sütuna odaklanarak ne yapabilirim?'"
      ],
      "success_criterion": "Seni üzen durumdaki dış etkenlerle kendi elindeki eylemi somut olarak ayırabilmiş olman.",
      "expected_outcome": "Zihnindeki belirsiz kaygının yerini kontrol edebileceğin tek bir net adıma bırakması.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kontrol Çemberi",
        "goal": "Epiktetos'un temel ayrımını pratiğe dökmek",
        "duration_minutes": 15,
        "activity": "Seni bugün sıkan bir durumu kontrol dikotomisi tablosuna ayır ve yorumla."
      },
      {
        "day": 2,
        "title": "Sabah Hazırlığı (Premeditatio)",
        "goal": "Günün pürüzlerine önceden hazırlanmak",
        "duration_minutes": 15,
        "activity": "Sabah çıkabilecek olası 2 aksiliği (gecikme, gergin insan) yaz ve 'Ben sakin kalacağım' yanıtını kur."
      },
      {
        "day": 3,
        "title": "Kısa Bir Seneca Mektubu",
        "goal": "Klasik bir metni yavaş okuyup özümsemek",
        "duration_minutes": 25,
        "activity": "Seneca'nın 'Zamanın Kısalığı Üzerine' veya Ahlak Mektupları'ndan bir pasaj okuyup beğendiğin 1 cümleyi yaz."
      },
      {
        "day": 4,
        "title": "Tepki Boşluğu",
        "goal": "Uyaran ile tepki arasına nefes koymak",
        "duration_minutes": 15,
        "activity": "Gün içinde sinirlendiğin bir anda 10 saniye durup akşam defterine o duraksamanın nasıl hissettirdiğini not et."
      },
      {
        "day": 5,
        "title": "Yukarıdan Bakış",
        "goal": "Sorunu büyük resimde küçültmek",
        "duration_minutes": 20,
        "activity": "Marcus Aurelius'un tekniğiyle sorununu 1 yıl ve 10 yıl sonrasından hayal edip defterine 3 cümle yaz."
      },
      {
        "day": 6,
        "title": "Şükran ve Yeterlilik",
        "goal": "Elindekinin değerini fark etmek",
        "duration_minutes": 15,
        "activity": "Sahip olup da çoğu zaman kanıksadığın 3 sıradan şeyi (sıcak su, sağlık vb.) kaybetmiş gibi düşünüp değerini yaz."
      },
      {
        "day": 7,
        "title": "Seneca'nın Akşam Sınavı",
        "goal": "Haftalık öz değerlendirme rutini kurmak",
        "duration_minutes": 20,
        "activity": "Haftanın notlarını oku ve üç soruyu yanıtla: 'Neyi iyi yaptım, nerede acele ettim, haftaya neyi farklı yapacağım?'"
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: stoacılık nedir günlük yaşamda nasıl uygulanır",
        "url": "https://www.youtube.com/results?search_query=stoac%C4%B1l%C4%B1k+nedir+g%C3%BCnl%C3%BCk+ya%C5%9Famda+nas%C4%B1l+uygulan%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: stoicism practical philosophy marcus aurelius",
        "url": "https://www.youtube.com/results?search_query=stoicism+practical+philosophy+marcus+aurelius",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Stoacılık",
        "url": "https://tr.wikipedia.org/wiki/Stoac%C4%B1l%C4%B1k",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Stoacılığı duyguları tamamen bastırmak ve taş gibi hissiz olmak sanmak (amaç yıkıcı tepkileri yönetmektir).",
      "Kitabı roman gibi hızla okuyup tek bir cümle üzerinde düşünmeden geçmek.",
      "Felsefeyi sadece okumak ama akşam refleksiyonunu kağıda dökmemek."
    ],
    "quit_reasons": [
      {
        "reason": "Eski dilli çeviriler ağır ve sıkıcı geliyor.",
        "solution": "Uzun felsefi incelemeler yerine Epiktetos'un kısa El Kitabı (Enkheiridion) veya günümüz Stoacı yorumlarıyla başla."
      },
      {
        "reason": "Zor bir anda yine sinirleniyorum, işe yaramıyor gibi.",
        "solution": "Başarı hiç sinirlenmemek değil, sinirlendikten sonra kendini toparlama süreni 1 saatten 1 dakikaya düşürmektir."
      },
      {
        "reason": "Akşam yazmaya üşeniyorum.",
        "solution": "Sayfalarca yazma; sadece yatağın yanındaki küçük deftere tek bir soru ve 2 cümlelik yanıt yeterli."
      }
    ]
  },
  "lucid-dreaming": {
    "shortDescription": "Rüya görürken rüyada olduğunun farkına varmanı ve bilinçli şekilde o rüya dünyasını deneyimlemeni sağlayan rüya farkındalığı pratiği. Uyku düzenine saygı duyarak rüya hatırlama kasını güçlendirmekle başlar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.85,
      "physical_movement": 0,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.05
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yatağın başucunda duracak sade bir rüya defteri ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki herhangi bir defter yeterli; uyanınca ekran ışığına bakmaman için kağıt şarttır"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sabah İlk 3 Dakika Rüya Yakalama",
      "duration_minutes": 10,
      "materials_needed": "Başucunda duran bir defter ve kalem",
      "home_alternative": "Evdeki herhangi bir defter ve kalemle ek masrafsız başlanır.",
      "steps": [
        "Gece uyumadan önce defteri ve kalemi uzanabileceğin mesafeye koy ve kendine içinden 'Sabah uyanınca rüyamı hatırlayacağım' de.",
        "Sabah alarm çaldığında hemen yataktan fırlama ve başka düşüncelere dalmadan 1 dakika gözlerin kapalı uzan.",
        "Aklında kalan tek bir görüntü, bir renk ya da sadece bir his bile olsa hemen başucundaki deftere anahtar kelimelerle yaz.",
        "Gün içinde saatine veya ellerine her baktığında 5 saniye durup 'Şu an rüyada mıyım?' diye gerçekten sorgula."
      ],
      "success_criterion": "Bir cümle veya tek bir duygu parçası bile olsa uyanır uyanmaz rüya izini kağıda geçirebilmek.",
      "expected_outcome": "İlk birkaç günden itibaren rüya hatırlama netliğinde belirgin bir artış.",
      "safety_note": "Uyku kaliteni bozacak şekilde gece yarısı sert alarmlar kurma; düzenli ve yeterli uyku en önemli temeldir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Rüya Defteri Kurulumu",
        "goal": "Uyanır uyanmaz hatırlama refleksi başlatmak",
        "duration_minutes": 10,
        "activity": "Başucuna defteri koy ve sabah aklında kalan ilk kırıntıyı veya hissi tarih atarak yaz."
      },
      {
        "day": 2,
        "title": "Gerçeklik Kontrolü (Reality Check)",
        "goal": "Gün içi sorgulama alışkanlığı oluşturmak",
        "duration_minutes": 10,
        "activity": "Gün içinde kapıdan her geçtiğinde ellerine bakıp parmak sayarak 'Rüyada mıyım?' sorusunu gerçekten test et."
      },
      {
        "day": 3,
        "title": "Rüya İşaretlerini Bulma",
        "goal": "Rüyalarında tekrar eden temaları keşfetmek",
        "duration_minutes": 10,
        "activity": "Yazdığın rüya notlarını oku; tekrarlayan bir mekan, kişi veya tuhaflık var mı altını çiz."
      },
      {
        "day": 4,
        "title": "Duyusal Detay Ekleme",
        "goal": "Rüya hatırlama keskinliğini artırmak",
        "duration_minutes": 10,
        "activity": "Sabah yazdığın rüyaya ışık nasıldı, ortamda hangi ses veya his vardı gibi 2 ayrıntı daha ekle."
      },
      {
        "day": 5,
        "title": "MILD Niyet Pratiği",
        "goal": "Uykuya dalarken farkındalık niyeti kurmak",
        "duration_minutes": 10,
        "activity": "Gece gözlerini kapattığında son hatırladığın rüyayı hayal et ve 'Bir dahaki sefere rüyada olduğumu fark edeceğim' diye odaklan."
      },
      {
        "day": 6,
        "title": "Metin ve Saat Testi",
        "goal": "Rüyaların en zayıf noktasını test etmeyi öğrenmek",
        "duration_minutes": 10,
        "activity": "Gün içinde bir yazıyı iki kez oku (rüyalarda harfler ikinci bakışta değişir) ve gerçeği sorgula."
      },
      {
        "day": 7,
        "title": "Haftalık Rüya Haritası",
        "goal": "İlerlemeyi görmek ve düzenli tempoyu sabitlemek",
        "duration_minutes": 10,
        "activity": "7 günün notlarını gözden geçir; ilk güne göre hatırladığın detay artışını ve baskın rüya işaretini not et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: lucid dream lüsid rüya nasıl görülür teknikler",
        "url": "https://www.youtube.com/results?search_query=lucid+dream+l%C3%BCsid+r%C3%BCya+nas%C4%B1l+g%C3%B6r%C3%BCl%C3%BCr+teknikler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: lucid dreaming beginner guide dream journal reality check",
        "url": "https://www.youtube.com/results?search_query=lucid+dreaming+beginner+guide+dream+journal+reality+check",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Lüsid rüya",
        "url": "https://tr.wikipedia.org/wiki/L%C3%BCsid_r%C3%BCya",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gerçeklik kontrolünü (elinle burun tutma veya parmak sayma) otomatikleşmiş bir tik gibi hiç düşünmeden yapmak.",
      "İlk gece mucize bekleyip 3. günde rüya defteri tutmayı bırakmak.",
      "Uyanır uyanmaz telefona uzanmak; bildirimler rüya hafızasını saniyeler içinde siler."
    ],
    "quit_reasons": [
      {
        "reason": "Hiç rüya hatırlamıyorum, boş sayfa kalıyor.",
        "solution": "Rüya hatırlamadığın sabah da deftere 'Bugün bir şey hatırlamıyorum ama huzurlu/yorgun uyandım' yaz; bu beyne hala sinyal gönderir."
      },
      {
        "reason": "Rüya içinde fark ettiğim an heyecandan uyanıyorum.",
        "solution": "Fark ettiğin ilk saniyede hemen uçmaya çalışma; rüyada yere eğilip ellerini birbirine sürterek duyuları sabitle."
      },
      {
        "reason": "Uykum bölünüyor gibi hissediyorum.",
        "solution": "Gece alarmı (WBTB) gibi ileri yöntemleri atla; sadece uyku hijyenini koruyup rüya defteri ve gündüz farkındalığıyla devam et."
      }
    ]
  },
  "polyglot-language": {
    "shortDescription": "Unutma eğrisini bilimsel olarak yenen Anki aralıklı tekrar kartları ve günlük mini maruz kalma ile yeni bir dili sıkıcı gramer ezberi olmadan sindirerek öğrenme yöntemi. Günde 15-20 dakikalık istikrar, saatlerce ders çalışmaktan çok daha kalıcıdır.",
    "difficulty": "Orta",
    "requires_screen": true,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.35,
      "physical_movement": 0,
      "discovery_curation": 0.75,
      "digital_making": 0.15,
      "relaxation": 0.25,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Anki masaüstü veya AnkiDroid (Android) uygulaması",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Bilgisayar, web (AnkiWeb) ve Android'de tamamen ücretsiz açık kaynaklıdır"
        },
        {
          "item": "Ücretsiz sesli sözlük (Forvo veya sesli çeviri)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Doğru telaffuzu duymak için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sesli İlk 10 Cümle Kartını Anki'ye Kur",
      "duration_minutes": 15,
      "materials_needed": "Bilgisayar veya telefon, ücretsiz Anki uygulaması",
      "home_alternative": "Telefonun yoksa evdeki kağıtları kartvizit boyutunda kesip 3 bölmeli bir kutuda Leitner sistemi (fiziksel aralıklı tekrar) kurabilirsin.",
      "steps": [
        "Hedef dilde (örneğin İspanyolca) günlük hayatta en çok kullanılan 10 kısa ifade seç (Merhaba, Teşekkürler, Su lütfen, Ne kadar vb.).",
        "Anki'de yeni bir deste (deck) aç; kartın ön yüzüne hedef dildeki cümleyi ve mümkünse sesini/resmini, arka yüzüne Türkçe anlamını yaz.",
        "Tek kelime yerine kısa kalıp cümleler ekle ki kelimenin kullanım bağlamını öğren.",
        "10 kartı yüksek sesle tekrar ederek çalış ve 'Tekrar / Zor / İyi' butonlarıyla kendi hafıza hızına göre puanla."
      ],
      "success_criterion": "İlk 10 kartlık kişisel desten hazır ve telaffuzunu yüksek sesle tekrarlayarak ilk turunu bitirdin.",
      "expected_outcome": "Her gün sadece ne zaman unutacağını hesaplayıp karşına çıkaran kişisel bir dil asistanı.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kurulum ve İlk 10 Kart",
        "goal": "Anki arayüzünü çözmek ve temel seslere alışmak",
        "duration_minutes": 25,
        "activity": "İlk 10 günlük kalıp kartını ekle ve sesli tekrar ederek ilk turu tamamla."
      },
      {
        "day": 2,
        "title": "Ses ve Telaffuz",
        "goal": "Dilin kulağa nasıl geldiğini tanımak",
        "duration_minutes": 25,
        "activity": "Dünkü kartları tekrar et, 10 yeni kart ekle ve hedef dilde 5 dakikalık yavaş bir başlangıç diyaloğu dinle."
      },
      {
        "day": 3,
        "title": "Bağlam İçinde Kelime",
        "goal": "Boşluk doldurma (Cloze) kartını denemek",
        "duration_minutes": 25,
        "activity": "Tam cümle içinde bir kelimeyi gizleyen 8 yeni kart oluştur (ör. 'Bir [...] istiyorum')."
      },
      {
        "day": 4,
        "title": "Aktif Üretim ve Tekrar",
        "goal": "Sadece eski kartları eritip yükü hafifletmek",
        "duration_minutes": 20,
        "activity": "Bugün yeni kart ekleme; sadece biriken tekrarları bitir ve öğrendiğin kelimelerle aynada 3 basit cümle kur."
      },
      {
        "day": 5,
        "title": "Görsel ve Duygusal Hafıza",
        "goal": "Türkçe çeviri yerine imgeyle bağ kurmak",
        "duration_minutes": 30,
        "activity": "10 yeni somut kelimeyi Türkçe karşılığı yerine internetten bulduğun bir görselle eşleştir."
      },
      {
        "day": 6,
        "title": "Shadowing (Gölgeleme)",
        "goal": "Ağız kaslarını yeni dilin ritmine alıştırmak",
        "duration_minutes": 30,
        "activity": "Kısa bir ses kaydını dinleyip konuşmacının hemen yarım saniye arkasından aynı tonlamayla tekrar et."
      },
      {
        "day": 7,
        "title": "Mini Özet ve Ayar",
        "goal": "Sürdürülebilir günlük limiti sabitlemek",
        "duration_minutes": 25,
        "activity": "Haftalık tekrarlarını tamamla, yeni kart limitini günlük 10'da tutarak önümüzdeki hafta hedeflerini belirle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: anki ile dil öğrenme nasıl kullanılır",
        "url": "https://www.youtube.com/results?search_query=anki+ile+dil+%C3%B6%C4%9Frenme+nas%C4%B1l+kullan%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: anki language learning setup beginner",
        "url": "https://www.youtube.com/results?search_query=anki+language+learning+setup+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Anki Resmi Sitesi & Kılavuzu",
        "url": "https://apps.ankiweb.net/",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk hevesle hazır 5000 kelimelik bir deste indirip günde 50 yeni kart açarak 1 haftada tekrarların altında ezilmek.",
      "Kartın içine koca bir paragraf koymak (bir kart sadece tek bir bilgi ölçmeli).",
      "Kelimeleri hiç sesli telaffuz etmeden sadece gözle okuyup geçmek."
    ],
    "quit_reasons": [
      {
        "reason": "Bir gün kaçırınca yüzlerce kart birikiyor, gözüm korkuyor.",
        "solution": "Günlük yeni kart sayısını 5-10 ile sınırla; yoğun günlerde sadece tekrarları yapıp yeni kart eklemeyi duraklat."
      },
      {
        "reason": "Kelimeleri ezberliyorum ama konuşulanı hiç anlamıyorum.",
        "solution": "Anki tek başına yetmez; yanına günde 10 dakika yavaş konuşulan bir podcast veya basit hikaye dinlemesi ekle."
      },
      {
        "reason": "Kart hazırlamak çok vakit alıyor.",
        "solution": "Ücretsiz ortak destelerden en sık kullanılan 500 kelimeyi alıp sadece zorlandıklarına kendi cümlelerini ekle."
      }
    ]
  },
  "shogi-japanese-chess": {
    "shortDescription": "Yediğin rakip taşlarını kendi taşın olarak tahtaya geri indirebildiğin, son ana kadar gerilimi hiç düşmeyen Japon satrancı. Oyunu kaybettiğini sandığın anda elindeki esir taşlarla bambaşka bir saldırı kurabilirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.95,
      "creativity": 0.7,
      "physical_movement": 0,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.25,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "9x9 çizili A4 kağıt ve üzerine Kanji/ok işaretli karton taşlar",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evde 10 dakikada kendin kesip çizebilirsin"
        },
        {
          "item": "Ücretsiz lishogi.org veya çevrimdışı çalışma kağıdı",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "İstersen tamamen kağıt taşlarla masada pratik yapabilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mini Shogi (3x4 Dobutsu Shogi) ile Taş İndirme Kuralı",
      "duration_minutes": 15,
      "materials_needed": "Boş kağıt, kalem, makas (karton taşları kesmek için)",
      "home_alternative": "Tamamen evdeki kağıt kalemle 3x4 küçük bir ızgara çizip 8 taş keserek anında oynayabilirsin.",
      "steps": [
        "Kağıda 3 sütun, 4 satırlık bir mini tahta çiz (klasik 9x9 yerine kuralları anlamak için mükemmel başlangıçtır).",
        "Her iki taraf için 4 kağıt taş kes ve üstüne hareket yönlerini oklarla çiz: Şah (her yöne 1), Kale (artı yönünde 1), Fil (çapraz 1), Piyon (sadece ileri 1).",
        "Taşların arka yüzüne terfi (çevirme) halini çiz; örneğin Piyon son sıraya varınca ters çevrilip her yöne (arka çapraz hariç) giden Altın General olur.",
        "Bir rakip taşı yediğinde onu elinin yanında tut ve kendi sıran geldiğinde boş bir kareye kendi taşın olarak yerleştir (indirme/drop kuralı)."
      ],
      "success_criterion": "Taş çevirme (terfi) ve esir taşı oyuna geri indirme mantığını kendi kendine oynayarak kavradın.",
      "expected_outcome": "Shogi'yi satrançtan ayıran o meşhur iki kuralı sıfır ezberle eğlenceli şekilde öğrenmek.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Mini Tahta ve İndirme Kuralı",
        "goal": "Esir taş indirme (drop) mekaniğini çözmek",
        "duration_minutes": 25,
        "activity": "3x4 mini kağıt tahtada taşların ok yönlerini çizip kendi kendine 2 kısa oyun oyna."
      },
      {
        "day": 2,
        "title": "Gümüş ve Altın Generaller",
        "goal": "Shogi'ye özgü iki temel taşın hareketini tanımak",
        "duration_minutes": 25,
        "activity": "Altın (6 yön) ve Gümüş (5 yön) generallerin farkını kağıda çiz, neden şah savunmasında kritik olduklarını test et."
      },
      {
        "day": 3,
        "title": "9x9 Tahta ve Terfi Bölgesi",
        "goal": "Son 3 sıranın önemini kavramak",
        "duration_minutes": 25,
        "activity": "9x9 dizilimi kağıtta kur ve bir taşın son 3 sıraya girerken, içinde veya çıkarken nasıl terfi ettiğini dene."
      },
      {
        "day": 4,
        "title": "İki Yasak Kural (Nifu & Uchifuzume)",
        "goal": "Temel kuralları eksiksiz bilmek",
        "duration_minutes": 20,
        "activity": "Aynı dikey hatta iki terfisiz piyon olamayacağını (Nifu) ve piyon indirerek direkt mat edilemeyeceğini örneklerle incele."
      },
      {
        "day": 5,
        "title": "1 Hamlede Mat (Tsume Shogi)",
        "goal": "Elindeki taşı indirerek mat bulmak",
        "duration_minutes": 30,
        "activity": "5 adet 1 hamlede mat bulmacası çöz; genellikle eldeki Altın Generali şahın önüne indirmenin gücünü gör."
      },
      {
        "day": 6,
        "title": "Kale Savunması ve Kale Açılışı",
        "goal": "Shogi'de şahı köşeye saklama (Kale/Castle) mantığı",
        "duration_minutes": 30,
        "activity": "Basit bir Yagura veya Mino kalesi kurulumunu ilk 8 hamlede tahta üzerinde dene."
      },
      {
        "day": 7,
        "title": "İlk Tam Oyun",
        "goal": "Kuralları gerçek bir akışta birleştirmek",
        "duration_minutes": 30,
        "activity": "Başlangıç seviyesinde tam 9x9 bir oyun oyna ve oyun sonunda hangi taşı nereye indirmenin dönüm noktası olduğuna bak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: shogi japon satrancı kuralları nasıl oynanır",
        "url": "https://www.youtube.com/results?search_query=shogi+japon+satranc%C4%B1+kurallar%C4%B1+nas%C4%B1l+oynan%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to play shogi beginner tutorial",
        "url": "https://www.youtube.com/results?search_query=how+to+play+shogi+beginner+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Lishogi (Ücretsiz Açık Kaynak Shogi Platformu)",
        "url": "https://lishogi.org/",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Batı satrancı refleksiyle hemen vezir gibi hızlı saldırıp kendi şahını savunmasız bırakmak.",
      "Esir aldığın taşları elinde tutup hiç oyuna indirmeyi akıl edememek.",
      "Japonca Kanji karakterlerini ezberlemeye çalışıp taşların yönünü karıştırmak (başta yön okları olan setlerle başla)."
    ],
    "quit_reasons": [
      {
        "reason": "Taşların üzerindeki Japonca yazılar aynı görünüyor, sürekli karıştırıyorum.",
        "solution": "Başlangıçta taşların üstüne hareket yönü okları çizilmiş uluslararası sembollü setler veya lishogi'deki ok işaretli taş temasını seç."
      },
      {
        "reason": "Satrançta iyiydim ama burada sürekli esir taşlardan mat oluyorum.",
        "solution": "Shogi'de taş kaybından çok 'şah güvenliği' ve 'elindeki taşların pozisyonu' önemlidir; şahının etrafına mutlaka 2 generalle kale ör."
      },
      {
        "reason": "Oyunlar hiç bitmiyor gibi uzun sürüyor.",
        "solution": "Alışana kadar 5x5 (Minishogi) varyantını oyna; maçlar 10 dakikada biter ve tüm kurallar aynıdır."
      }
    ]
  },
  "cryptic-crosswords": {
    "shortDescription": "Her ipucunun iki parçalı zekice bir bilmece sakladığı kriptik bulmacalarla kelime oyunlarının şifrelerini çözersin. Anagramlar, gizli kelimeler ve çift anlamlı tuzakları yakalamak tek kuruş harcamadan zihnini keskin bir dedektife dönüştürür.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.95,
      "creativity": 0.75,
      "physical_movement": 0,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kurşun kalem, silgi ve kareli defter (veya gazete/dergi bulmacası)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Kriptik ipuçlarını parçalayıp deneme yazmak için"
        },
        {
          "item": "Ücretsiz günlük kriptik bulmaca arşivi (The Guardian Quiptic vb. basılı/yazdırılabilir)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Özellikle 'Quiptic' serisi başlangıç seviyesine uygundur"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İlk 3 kriptik ipucunu 'Tanım + Kelime Oyunu' olarak ikiye böl ve çöz",
      "duration_minutes": 15,
      "materials_needed": "Kağıt, kurşun kalem",
      "home_alternative": "Hiç kitap veya abonelik almadan sadece bir kağıt-kalemle aşağıdaki örnek mekanizmayı çözerek kriptik şifrelerin nasıl işlediğini anında kavrayabilirsin.",
      "steps": [
        "Kriptik kuralını hatırla: Her ipucunun bir ucunda gerçek sözlük TANIMI (definition), diğer ucunda ise harfleri üreten KELİME OYUNU (wordplay) vardır; ikisi de aynı kelimeyi verir.",
        "İlk şifreyi oku: 'KARIŞIK KARA gemi demiri (4)' -> Burada 'gemi demiri' doğrudan tanım, 'KARIŞIK' ise anagram (harf karıştırma) işaretidir. K-A-R-A harflerini karıştır: Çıpa mı? Hayır, gemi demiri değil de 'KARA' kelimesinin anagramı 4 harfli ne olabilir? 'ARAK' değil -> şimdi gerçek bir Türkçe örnek dene: 'BOZUK RÜYA için ilk yardım (4)' -> 'RÜYA' bozulursa 'YARI' olmaz, 'BOZUK SARI zaman dilimi (4)' -> S-A-R-I karıştır = 'ASIR' (zaman dilimi = asır!).",
        "İkinci kuralı dene (Gizli kelime / Hidden word): 'İçinde' veya 'arasında' kelimesini gördüğünde cevabın bitişik harflerin içinde gizlendiğini yakala. Örn: 'Bazen KİMİNE HİRKA gerek, akarsu (5)' -> KİMİ(NE HİR)KA = NEHİR!",
        "Şimdi defterine kendi 4 harfli bir kelimenin (ör. MASA veya KALE) anagramlı bir ipucunu yazmayı dene; kurucu gibi düşünmek çözücülüğü 2 kat hızlandırır."
      ],
      "success_criterion": "Bir ipucu cümlesindeki 'gösterge kelimesini' (bozuk, karışık, içinde, tersten) fark edip tanımı kelime oyunundan ayırabilmek.",
      "expected_outcome": "İlk kriptik 'aha!' anın ve bulmacalardaki en yaygın iki şifre mekanizmasını çözmen.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İki Parçalı İpucu Anatomisi",
        "goal": "Cümlenin sol veya sağ ucundaki düz tanımı yakalamayı öğrenmek",
        "duration_minutes": 15,
        "activity": "5 basit kriptik ipucunda sadece kelimenin harf sayısına bakarak düz tanım kısmının altını çiz."
      },
      {
        "day": 2,
        "title": "Anagram Göstergeleri Avı",
        "goal": "Harfleri karıştır komutu veren kelimeleri (kırık, dağınık, sarhoş, değişmiş) ezberlemek",
        "duration_minutes": 20,
        "activity": "Yeni başlayanlar için hazırlanmış bir bulmacadan sadece anagram ipuçlarını tarayıp harf sayarak 4 tanesini çöz."
      },
      {
        "day": 3,
        "title": "Gizli Kelimeler ve Çift Tanımlar",
        "goal": "Harflerin yan yana durduğu gizli kelimeleri ve iki anlamlı tek kelimelik ipuçlarını bulmak",
        "duration_minutes": 20,
        "activity": "Örneğin 'Yüz' (sayı / surat / yüzmek) gibi çift anlamlı kelimelerden 5 adet mini çift-tanım bilmecesi yaz ve çöz."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Türkçe-İngilizce Farkı",
        "goal": "Zihni yormadan kelime dağarcığını ve çağrışım ağını gevşetmek",
        "duration_minutes": 10,
        "activity": "Bugün süre tutmadan bir önceki günün çözümlü cevaplarını okuyup 'yazar burada ne demek istemiş?' mantığını takip et."
      },
      {
        "day": 5,
        "title": "Ters Çevirme ve Silme (Reversal & Deletion)",
        "goal": "'Geri dönen', 'başsız', 'sonsuz' gibi harf kesme ve tersten okuma komutlarını çözmek",
        "duration_minutes": 20,
        "activity": "'Başsız kale = ale', 'ters ak = ka' gibi 6 adet eksiltme/ters çevirme oyunu çöz."
      },
      {
        "day": 6,
        "title": "Kapsayıcılar (Containers) ve Birleştirmeler",
        "goal": "Bir kelimenin içine başka bir kısaltmayı veya kelimeyi yerleştirme kurgusunu görmek",
        "duration_minutes": 20,
        "activity": "Başlangıç seviyesi (Quiptic/Quick Cryptic) bir bulmacanın en az yarısını kesişen harflerden yardım alarak doldur."
      },
      {
        "day": 7,
        "title": "Çözüm Analizi ve İlk Tam İpucu Seti",
        "goal": "Çözemediğin ipuçlarının açıklamalı çözümlerini okuyup mantığını oturtmak",
        "duration_minutes": 15,
        "activity": "Takıldığın 3 ipucunun açıklamasını incele ve gelecek hafta denemek için kendi 3 kriptik ipucunu defterine yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kriptik kare bulmaca nasıl çözülür taktikler",
        "url": "https://www.youtube.com/results?search_query=kriptik+kare+bulmaca+nas%C4%B1l+%C3%A7%C3%B6z%C3%BCl%C3%BCr+taktikler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to solve cryptic crosswords beginners guide",
        "url": "https://www.youtube.com/results?search_query=how+to+solve+cryptic+crosswords+beginners+guide",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "The Guardian — Ücretsiz Quiptic (Başlangıç Kriptik) Bulmacaları",
        "url": "https://www.theguardian.com/crosswords/series/quiptic",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İpucunu düz bir cümle gibi tek anlamıyla okumaya çalışıp yüzeydeki hikayeye aldanmak (yüzey anlamı sadece şaşırtmacadır).",
      "Harf sayılarını saymadan anagram aramaya çalışıp zaman kaybetmek.",
      "İngilizce çalışırken doğrudan en zor Cumartesi bulmacasından başlayıp tek kelime bile çözemeyerek pes etmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk açılan bulmacada tek bir kutu bile dolduramamak",
        "solution": "Kriptikler yabancı bir dil gibidir; ilk 2 hafta cevaba bakıp açıklamalı çözüm (annotated blog) okumak öğrenme sürecinin ta kendisidir, hile sayılmaz."
      },
      {
        "reason": "Kısaltmaların (ör. Kuzey = N, Doktor = DR) çok fazla gelmesi",
        "solution": "Sadece en yaygın 15 kısaltmalık küçük bir kopya kağıdını yanında tutarak çöz."
      },
      {
        "reason": "Türkçe kriptik kaynakların az olması",
        "solution": "Hem İngilizce 'Quick Cryptic' / 'Quiptic' serileriyle kelime oyunu kasını geliştir hem de arkadaşlarınla Türkçe kriptik ipuçları yazış."
      }
    ]
  },
  "astrology-natal-charts": {
    "shortDescription": "Doğum anındaki gökyüzü haritasını 12 burç, 12 ev ve gezegen açıları üzerinden bir sembol dili ve Jungçu arketip haritası olarak okursun. Karmaşık döngüleri deftere döküp kişilik dinamiklerini ve mitolojik sembolleri analiz etmek derin bir zihinsel odak sunar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.85,
      "creativity": 0.65,
      "physical_movement": 0,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Temel klasik/psikolojik astroloji başvuru kitabı ve gökyüzü efemeris cetveli",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Gezegen arketipleri ve açı hesaplamaları için"
        },
        {
          "item": "Açı ölçer (iletki), pergel ve boş harita çalışma defteri",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "360 derecelik haritayı kağıt üzerinde kendin çizmek için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "360 derecelik boş bir çemberde Güneş-Ay-Yükselen üçgenini elinle çiz ve sentezle",
      "duration_minutes": 15,
      "materials_needed": "Kağıt, kurşun kalem, varsa bir bardak veya pergel ile çizilmiş daire",
      "home_alternative": "Kitap almadan önce elindeki bir bardakla kağıda 12 dilimli bir saat kadranı çizip kendi Güneş, Ay ve Yükselen burcunun element/nitelik dengesini analiz ederek başlayabilirsin.",
      "steps": [
        "Kağıda büyük bir daire çiz ve bir saat kadranı gibi 12 eşit dilime (her biri 30°) böl; saat 9 yönüne '1. Ev / Yükselen (ASC)' yaz.",
        "Kendi (veya tanıdığın birinin) Güneş, Ay ve Yükselen burcunu bu dairede ait olduğu dilime yerleştir.",
        "Her üçünün elementini (Ateş, Toprak, Hava, Su) ve niteliğini (Öncü, Sabit, Değişken) yanına not et.",
        "Bu 3 sembolü tek bir cümlede sentezle: 'Yükselen (dış maske/yöntem) aracılığıyla, Güneş (yaşam amacı) ve Ay (duygusal ihtiyaç) nasıl bir denge kuruyor?'"
      ],
      "success_criterion": "Burçları tek başına klişe sıfatlarla etiketlemek yerine, element ve ev konumuyla bütüncül bir arketip cümlesi kurabilmek.",
      "expected_outcome": "Kağıt üstünde kendi elinle çizilmiş ilk temel üçlü (Big Three) arketip analiz şeman.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "4 Element ve 3 Nitelik Matrisi",
        "goal": "12 burcu ezberlemek yerine 4x3 sisteminin mantığını çözmek",
        "duration_minutes": 25,
        "activity": "Defterine 4 element (Ateş-Toprak-Hava-Su) ve 3 nitelik (Öncü-Sabit-Değişken) tablosu çizip her kutucuğa denk gelen burcu yerleştir."
      },
      {
        "day": 2,
        "title": "Kişisel Gezegen Arketipleri",
        "goal": "Güneş, Ay, Merkür, Venüs ve Mars'ın psikolojik işlevlerini (Ne?) ayırmak",
        "duration_minutes": 25,
        "activity": "5 kişisel gezegenin mitolojik köklerini ve günlük sorusunu (Merkür = nasıl düşünürüm?, Mars = nasıl harekete geçerim?) not al."
      },
      {
        "day": 3,
        "title": "12 Evin Yaşam Alanları",
        "goal": "Gezegenin 'ne' yaptığını, burcun 'nasıl' yaptığını, evin ise 'nerede' olduğunu kavramak",
        "duration_minutes": 25,
        "activity": "12 evi karşılıklı eksenler halinde (1-7 Ben ve Biz, 4-10 Kökler ve Kariyer gibi) gruplayıp temel yaşam temalarını yaz."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Örnek Harita Seçimi",
        "goal": "Kendi haritanda takılıp kalmadan objektif analiz için ünlü bir biyografi haritası seçmek",
        "duration_minutes": 15,
        "activity": "Doğum saati bilinen sevdiğin bir yazar veya sanatçının temel harita verilerini defterine geçir."
      },
      {
        "day": 5,
        "title": "Geometrik Açılar (Aspects)",
        "goal": "Kavuşum (0°), Üçgen (120°), Kare (90°) ve Karşıt (180°) açıların enerji akışını okumak",
        "duration_minutes": 30,
        "activity": "İletki kullanarak haritandaki gezegenler arası 90° (sürtünme/aksiyon) ve 120° (akış/yetenek) açıları kırmızı ve mavi çizgilerle birleştir."
      },
      {
        "day": 6,
        "title": "Ev Yöneticisi (Rulership) Zinciri",
        "goal": "İçinde gezegen olmayan boş evlerin aslında nasıl okunduğunu öğrenmek",
        "duration_minutes": 30,
        "activity": "Haritandaki bir boş evin giriş çizgisindeki burcu bul, o burcun yönetici gezegeninin hangi evde durduğunu takip ederek bağlantıyı yaz."
      },
      {
        "day": 7,
        "title": "İlk Bütüncül Harita Sentezi",
        "goal": "Parçalı bilgileri tek bir tutarlı karakter portresinde toplamak",
        "duration_minutes": 30,
        "activity": "Seçtiğin örnek harita için 1 sayfalık yazılı analiz raporu çıkar ve hangi arketiplerin biyografiyle örtüştüğünü değerlendir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: doğum haritası okuma temelleri evler açılar arketip",
        "url": "https://www.youtube.com/results?search_query=do%C4%9Fum+haritas%C4%B1+okuma+temelleri+evler+a%C3%A7%C4%B1lar+arketip",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: natal chart reading basics planets houses aspects",
        "url": "https://www.youtube.com/results?search_query=natal+chart+reading+basics+planets+houses+aspects",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Astrodienst — Ücretsiz Harita Çizimi ve Efemeris Arşivi",
        "url": "https://www.astro.com/horoscope",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Haritadaki her burcu sadece Güneş burcuna indirgeyip karmaşık ev ve açı ilişkilerini görmezden gelmek.",
      "Kare (90°) ve Karşıt (180°) açıları 'kötü/uğursuz', Satürn'ü 'ceza' sanıp kaderci bir korkuya kapılmak (bunlar gelişim ve ustalık gerilimleridir).",
      "Haritasında boş evler görünce o yaşam alanında hiç olay olmayacağını sanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yüzlerce sembol, asteroid ve ek tekniğin içinde boğulmak",
        "solution": "İlk 6 ay sadece 7 klasik gezegen + 3 jenerasyon gezegeni, 12 ev ve 5 ana açıya bağlı kal; asteroidleri tamamen kapat."
      },
      {
        "reason": "İnternette birbiriyle çelişen yorumlar okumak",
        "solution": "Rastgele sosyal medya yorumları yerine psikolojik/Jungçu veya klasik Helenistik temel kitaplardan tek bir ekolü takip et."
      },
      {
        "reason": "Kendi haritasını analiz ederken fazla kişisel yargıya düşmek",
        "solution": "Pratiklerini önce tanımadığın tarihi şahsiyetlerin ve sanatçıların haritaları üzerinde yap."
      }
    ]
  },
  "memorizing-poetry": {
    "shortDescription": "Sevdiğin şiirleri hafıza sarayı, ritim ve sesli tekrar teknikleriyle zihnine kazır; dize vurgusu ve nefes kontrolüyle etkileyici bir hitabet pratiği geliştirirsin. Ezberindeki bir şiiri zihninde taşımak, yürürken ya da beklerken her an başvurabileceğin kişisel bir edebiyat kütüphanesi kurar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.65,
      "physical_movement": 0.1,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "2-3 adet kapsamlı Türk ve dünya şiir antolojisi kitabı",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "Ekransız derin okuma ve seçki oluşturma için"
        },
        {
          "item": "Şiir ezber defteri (cep boyu) ve aralıklı tekrar kartları",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Dizeleri el yazısıyla kopyalayıp cebe atmak için"
        },
        {
          "item": "Diksiyon ve hitabet çalışma kitabı",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Duraklama, tonlama ve nefes kontrolü teknikleri için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 dizelik tek bir kıtayı 10 dakikada görsel hafıza sarayıyla zihnine sabitle",
      "duration_minutes": 10,
      "materials_needed": "Sevdiğin kısa bir şiirin ilk 4 dizesi, küçük bir kağıt ve kalem",
      "home_alternative": "Hiç kitap almadan ezberlemek istediğin 4 dizelik bir şiir kıtasını bir kağıda elinle yazıp odandaki 4 eşyaya bağlayarak anında deneyebilirsin.",
      "steps": [
        "Kıtayı yüksek sesle, acele etmeden 3 kez oku; noktalama işaretlerinde duraklayıp her dizenin ana imgesini (ör. deniz, fener, rüzgar) bul.",
        "Kağıda her kelimenin sadece İLK harfini yaz (ör. 'Sessiz gemi kalkar' -> S g k) ve tam metni kapat.",
        "Odanın 4 köşesini sırayla seçip her dizenin görsel imgesini bir köşedeki eşyanın üzerine abartılı, canlı bir sahne gibi hayal et.",
        "Gözlerini kapatıp odada sırayla 4 köşeye bakarak sadece ilk harfler yardımıyla, sonra tamamen bakmadan kıtayı yüksek sesle söyle."
      ],
      "success_criterion": "Kağıda bakmadan 4 dizeyi kelimeleri yutmadan, doğal vurgusuyla tek seferde okuyabilmek.",
      "expected_outcome": "Mekanik ezber yerine görsel bağ ve ses ritmiyle ilk kıtanı kalıcı belleğe taşıman.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Şiir Seçimi ve El Yazısı Kopyası",
        "goal": "Motor belleği aktive edip şiirin ritmik iskeletini hissetmek",
        "duration_minutes": 30,
        "activity": "12-16 dizelik bir şiir seç; onu özenli el yazısıyla defterine yaz ve yüksek sesle okuyarak nefes yerlerini işaretle."
      },
      {
        "day": 2,
        "title": "Birinci ve İkinci Kıtayı Yerleştirme",
        "goal": "İlk 8 dizeyi ilk harf ipucu ve görsel sahneleme ile ezberlemek",
        "duration_minutes": 35,
        "activity": "İlk iki kıtayı baş harflere çevirip sesli tekrar et; her kıta için zihninde belirgin bir renk ve duygu sahnesi kur."
      },
      {
        "day": 3,
        "title": "Geriye Doğru Zincirleme (Backward Chaining)",
        "goal": "Şiirin sonuna yaklaştıkça unutma sendromunu kırmak",
        "duration_minutes": 35,
        "activity": "Kalan kıtaları sondan başa doğru çalış: önce son kıtayı ezberle, sonra sondan bir öncekini ekleyip sona bağla."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Yürüyüşte Zihinsel Tekrar",
        "goal": "Kağıda bakmadan aralıklı geri çağırma (spaced retrieval) yapmak",
        "duration_minutes": 25,
        "activity": "Bugün yeni dize ekleme; dışarıda yürürken adımlarının ritmiyle ilk 3 gün ezberlediğin dizeleri içinden ve fısıltıyla tekrarla."
      },
      {
        "day": 5,
        "title": "Bütünleştirme ve Vurgu Temizliği",
        "goal": "Şiiri ezberden okurken robotik 'şiir okuma tonundan' kurtulmak",
        "duration_minutes": 40,
        "activity": "Tüm şiiri baştan sona birleştir; sanki bir arkadaşına içten bir hikaye anlatıyormuşsun gibi doğal konuşma vurgusuyla yüksek sesle çalış."
      },
      {
        "day": 6,
        "title": "Ses Kaydı ile Hitabet Analizi",
        "goal": "Okuma hızını, sessiz durakları (es) ve diksiyon netliğini duymak",
        "duration_minutes": 35,
        "activity": "Ezberden okuduğun şiiri telefonuna kaydet; hızlı geçtiğin dizeleri yavaşlatıp güçlü kelimelerden sonra 1 saniyelik dramatik sessizlik ekle."
      },
      {
        "day": 7,
        "title": "İlk Repertuvar Kaydı ve İkinci Şiir Seçimi",
        "goal": "Ezberlenen şiiri haftalık tekrar kutusuna alıp yeni hedef seçmek",
        "duration_minutes": 30,
        "activity": "Şiiri akşam sessizliğinde tek seferde kusursuz oku, defterine tamamlandı tarihi at ve haftaya çalışacağın kısa ikinci şiiri işaretle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: etkili şiir okuma teknikleri diksiyon hitabet",
        "url": "https://www.youtube.com/results?search_query=etkili+%C5%9Fiir+okuma+teknikleri+diksiyon+hitabet",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to memorize poetry fast memory palace recitation",
        "url": "https://www.youtube.com/results?search_query=how+to+memorize+poetry+fast+memory+palace+recitation",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Poetry Foundation — Şiir Seslendirme ve Arşivi",
        "url": "https://www.poetryfoundation.org/",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Şiiri hep baştan başlayarak çalışıp ilk kıtayı su gibi bilirken son kıtalarda sürekli takılmak.",
      "Anlamını ve imgesini hiç düşünmeden sadece ses tekrarıyla papağan gibi ezberlemeye çalışmak.",
      "Noktalama işaretlerini yok sayıp her dize sonunda aynı monoton tonla duraksamak (enjambment cümlelerini böler)."
    ],
    "quit_reasons": [
      {
        "reason": "2 hafta sonra ezberlenen şiirin bazı dizelerinin unutulması",
        "solution": "Ezber kalıcı olmaz, tekrar ister; cebindeki minik defterden her hafta 1 kez eski şiirlerini 2 dakikada gözden geçir."
      },
      {
        "reason": "Çok uzun bir şiirle başlayıp yarıda sıkılmak",
        "solution": "İlk ay sadece 8-16 dizelik yoğun, güçlü imgeli kısa şiirler seç."
      },
      {
        "reason": "Yüksek sesle okurken utanmak",
        "solution": "Duş öncesi veya evde yalnız olduğun 10 dakikada alçak ama net bir fısıltı-sesle (stage whisper) başla."
      }
    ]
  },
  "tarot-symbolism": {
    "shortDescription": "78 kartlık tarotu gelecek falı değil; Carl Jung'un arketipleri, hikaye anlatımı ve günlük içgörü aynası olarak okursun. Kartlardaki renk, duruş ve element sembollerini çözümlemek hem yaratıcı yazını hem de sezgisel düşünme kasını besler.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.8,
      "creativity": 0.85,
      "physical_movement": 0,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kağıt kartlar (78 kartlık el yapımı indeks kartı veya mevcut iskambil destesi)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Küçük Arkana yapısını 52'lik standart desteyle de çalışabilirsin"
        },
        {
          "item": "Sembol günlüğü defteri ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Kart görsellerindeki detayları kitapçığa bakmadan yazmak için"
        },
        {
          "item": "Klasik Rider-Waite-Smith (RWS) tarot destesi",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "En zengin görsel sembolizme sahip temel eğitim destesi"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kitapçığa bakmadan sadece görsel detaylarla bir 'Açık Uçlu Kart Okuması' yap",
      "duration_minutes": 10,
      "materials_needed": "Tarot desten varsa rastgele 1 kart (yoksa klasik Rider-Waite 'Deli / The Fool' veya herhangi bir tablo/kart görseli), defter ve kalem",
      "home_alternative": "Henüz fiziksel bir tarot desten yoksa standart iskambil destesiyle 4 elementi (Kupa=Kupa/Su, Değnek=Sinek/Ateş, Kılıç=Maça/Hava, Tılsım=Karo/Toprak) çalışabilir veya kağıda 22 Büyük Arkana numarasını yazıp kura çekebilirsin.",
      "steps": [
        "Seçtiğin kartın (veya görselin) karşısına geçip 1 dakika boyunca hiçbir anlam ezberi hatırlamaya çalışmadan sadece resimdeki nesneleri say: figür nereye bakıyor, hava nasıl, ellerinde ne var?",
        "Karttaki en baskın iki rengi (örneğin sarı güneş=farkındalık, gri dağ=engel) defterine yaz.",
        "Kendine şu soruyu sor: 'Bu kartın içindeki karakter bir film sahnesinde olsaydı bir sonraki saniyede ne yapardı?'",
        "Şimdi bu gözlemi bugünkü bir kararın veya ruh halin için 2 cümlelik bir içgörü sorusuna çevir."
      ],
      "success_criterion": "Anahtar kelime kitapçığına koşmadan, doğrudan görsel ipuçlarından tutarlı ve kişisel bir metafor çıkarabilmek.",
      "expected_outcome": "Kartları ezberlenmesi gereken sabit sözlükler yerine canlı hikaye sahneleri olarak görmeye başlaman.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "78 Kartın Mimarisi: Büyük ve Küçük Arkana",
        "goal": "0-21 arası 'Deli'nin Yolculuğu' ile 4 elementin günlük yaşam alanlarını ayırmak",
        "duration_minutes": 20,
        "activity": "Tarotun 22 arketip kartını (Büyük Arkana) ve 56 günlük yaşam kartını (4 seri: Ateş/Değnek, Su/Kupa, Hava/Kılıç, Toprak/Tılsım) şemaya dök."
      },
      {
        "day": 2,
        "title": "Sayılar ve Elementler (Numeroloji Matrisi)",
        "goal": "78 kartı tek tek ezberlemek yerine 1-10 arası sayı anlamı + element formülünü öğrenmek",
        "duration_minutes": 20,
        "activity": "Örneğin '1 = Başlangıç', '5 = Kriz/Değişim', '9 = Olgunluk' tablosunu 4 elementle çarparak tüm As, 5'li ve 9'lu kartların mantığını çıkar."
      },
      {
        "day": 3,
        "title": "Günün Tek Kartı (Daily Reflection)",
        "goal": "Sabah küçük bir niyet veya gözlem sorusuyla kart çekme alışkanlığı kurmak",
        "duration_minutes": 15,
        "activity": "Günün sorusunu sor ('Bugün dikkatimi nereye vermeliyim?'), 1 kart çek ve görselde ilk gözüne çarpan detayı 3 cümle yaz."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Arketip İncelemesi",
        "goal": "Jungçu gölge (Shadow) ve arketip kavramlarını kartlarla eşleştirmek",
        "duration_minutes": 15,
        "activity": "Büyücü, Azize, İmparatoriçe ve İmparator kartlarının duruşlarını kendi içindeki yaratıcı/analitik yönlerle karşılaştır."
      },
      {
        "day": 5,
        "title": "3 Kartlık Hikaye Akışı",
        "goal": "Tek kart anlamından kartlar arası diyaloga geçmek",
        "duration_minutes": 20,
        "activity": "'Durum - Engel - Tavsiye' düzeninde 3 kart aç; kartlardaki figürlerin birbirine mi baktığını yoksa sırtını mı döndüğünü incele."
      },
      {
        "day": 6,
        "title": "Saraylı Kartları (Page, Knight, Queen, King) Çözme",
        "goal": "İnsan karakteri/davranış tarzı kartlarını günlük rollerle eşleştirmek",
        "duration_minutes": 15,
        "activity": "4 saraylı rütbesini (öğrenci, aksiyoncu, içsel olgunluk, dışsal ustalık) bir hikaye karakteri tasarlarmış gibi özetle."
      },
      {
        "day": 7,
        "title": "Haftalık Günlük Özeti ve Kişisel Sözlük",
        "goal": "Hafta boyunca çıkan kartların gerçek yaşamındaki yansımalarını görmek",
        "duration_minutes": 15,
        "activity": "Defterindeki haftalık notları oku ve senin için en güçlü sembolü taşıyan 3 kartı kendi kişisel anahtar kelimelerinle yeniden tanımla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tarot sembolizmi jung arketipleri kart okuma başlangıç",
        "url": "https://www.youtube.com/results?search_query=tarot+sembolizmi+jung+arketipleri+kart+okuma+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: secular tarot jungian archetypes visual reading guide",
        "url": "https://www.youtube.com/results?search_query=secular+tarot+jungian+archetypes+visual+reading+guide",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Rider–Waite Tarot Sembolizmi",
        "url": "https://en.wikipedia.org/wiki/Rider%E2%80%93Waite_Tarot",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "78 kartın her birinin sabit 'ezber' anlamını bir sözlükten papağan gibi ezberlemeye çalışıp yaratıcı yorumu boğmak.",
      "Aynı soru için 'beğenmediğin' kart çıkınca tekrar tekrar kart çekmek (cevap arama değil kaygı besler).",
      "Ölüm veya Kule gibi sembolik dönüşüm kartlarını gerçek fiziksel felaket zannedip gereksiz endişeye kapılmak."
    ],
    "quit_reasons": [
      {
        "reason": "78 kartın çok kalabalık gelip hepsini hatırlayamamak",
        "solution": "Tek tek ezberlemeyi bırak; sadece 4 element + 10 sayı formülünü kavradığında Küçük Arkana'nın 40 kartını kendiliğinden okursun."
      },
      {
        "reason": "Ters kart (reversed) çıkınca kafanın iyice karışması",
        "solution": "İlk 3 ay bütün kartları düz (upright) tut; ters anlamları ancak düz sembolizme tam hakim olduktan sonra istersen eklersin."
      },
      {
        "reason": "Soyut veya ezoterik dilden sıkılmak",
        "solution": "Tarotu tamamen seküler bir yaratıcı yazım ve psikolojik beyin fırtınası aracı olarak kullan."
      }
    ]
  },
  "origami-modular": {
    "shortDescription": "Tek bir kare kağıt yerine birbirine geçmeli onlarla aynı modülü katlayıp yapıştırıcı kullanmadan geometrik küreler kurarsın. Eller meşgulken zihnin sayılar ve simetriyle sakinleşir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.9,
      "creativity": 0.6,
      "physical_movement": 0.1,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "15x15 cm çift taraflı origami kağıdı (100'lü paket)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "70-80 gr kalınlık modüllerin gevşemeden tutunmasını sağlar."
        },
        {
          "item": "Kemik katlama çubuğu (bone folder)",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Kat izlerini jilet gibi keskinleştirir."
        },
        {
          "item": "Kare kesim altlığı ve metal cetvel",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Renkli A4 kağıtları kusursuz karelere bölmek istersen."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "6 Modüllü Sonobe Küpü Örme",
      "duration_minutes": 15,
      "materials_needed": "6 adet aynı boyutta kare kağıt (örneğin 9x9 cm yapışkanlı not kağıdı)",
      "home_alternative": "Renkli küp not kağıtlarının yapışkanlı şeridini makasla keserek tam kare elde edebilirsin.",
      "steps": [
        "İlk kareyi tam ortadan ikiye katlayıp aç ve iki uzun kenarı bu orta çizgiye doğru katla (dolap kapısı katı).",
        "Sol üst ve sağ alt köşeyi içe doğru üçgen şeklinde katlayıp cep oluştur; oluşan büyük uçları içeri sokarak paralelkenar biçimli bir 'Sonobe modülü' elde et.",
        "Aynı adımları tekrarlayarak toplam 6 özdeş Sonobe modülü hazırla.",
        "Bir modülün üçgen ucunu diğer modülün cebine geçirerek üçlü köşeler kur ve 6 parçayı yapıştırıcı olmadan küp formunda kilitle."
      ],
      "success_criterion": "Küpü eline alıp hafifçe salladığında parçaların dağılmadan yerinde kalması.",
      "expected_outcome": "Yapıştırıcısız, birbirine kilitlenmiş avuç içi boyutunda geometrik bir kağıt küp.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Sonobe Modülü",
        "goal": "Temel cep ve uç mantığını kavramak",
        "duration_minutes": 25,
        "activity": "6 adet Sonobe modülü katla ve 3'erli köşelerle tek bir küp birleştir."
      },
      {
        "day": 2,
        "title": "Kat Keskinliği Pratiği",
        "goal": "Milimetrik hizalama alışkanlığı kazanmak",
        "duration_minutes": 25,
        "activity": "Aynı boyutta 12 yeni modül katlarken köşeleri cetvel veya tırnak sırtıyla iyice ez."
      },
      {
        "day": 3,
        "title": "12 Parçalı Yıldız Octahedron",
        "goal": "Üçgen yüzlü birleştirme düzenini çözmek",
        "duration_minutes": 35,
        "activity": "Dünkü 12 modülü uç uca takarak sivri uçlu geometrik polihedronu kur."
      },
      {
        "day": 4,
        "title": "Zihin ve Parmak Dinlenmesi",
        "goal": "Renk uyumu ve yeni form planlamak",
        "duration_minutes": 15,
        "activity": "30 parçalı klasik Kusudama küresi için 3 farklı renk paleti seçip kağıtlarını kes."
      },
      {
        "day": 5,
        "title": "Kusudama Modül Serisi (İlk Yarı)",
        "goal": "Ritimli seri üretim akışına girmek",
        "duration_minutes": 30,
        "activity": "Seçtiğin renklerden 15 adet modülü müzik veya sessizlik eşliğinde tek oturuşta katla."
      },
      {
        "day": 6,
        "title": "Kalan Modüller ve Beşgen Halkalar",
        "goal": "İkinci 15 parçayı tamamlayıp örmeye başlamak",
        "duration_minutes": 30,
        "activity": "Kalan 15 modülü katla ve ilk beşgen tepe halkasını birleştirerek küreye şekil ver."
      },
      {
        "day": 7,
        "title": "30 Parçalı İlk Kusudama",
        "goal": "Son kilit parçalarını sabırla oturtmak",
        "duration_minutes": 30,
        "activity": "Açık kalan cepleri tamamlayıp 30 parçalı geometrik küreni masa süsü olarak sergile."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Sonobe modüler origami küp yapımı",
        "url": "https://www.youtube.com/results?search_query=Sonobe+mod%C3%BCler+origami+k%C3%BCp+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Modular origami kusudama 30 units tutorial",
        "url": "https://www.youtube.com/results?search_query=Modular+origami+kusudama+30+units+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Kusudama",
        "url": "https://en.wikipedia.org/wiki/Kusudama",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk katlamada kağıtları 1-2 mm kayık katlamak; 30 parça birleşince o küçük fark kürenin kapanmasını engeller.",
      "Modülleri zıt yönlü (ayna görüntüsü) katlamak; sağ-sol yönü tutmayan parçalar birbirinin cebine girmez.",
      "Çok ince veya kaygan kuşe kağıt kullanmak; cepler sürtünme bulamadığı için küre elde dağılır."
    ],
    "quit_reasons": [
      {
        "reason": "25. parçayı takarken diğer uçların yerinden fırlayıp tüm kürenin dağılması",
        "solution": "Birleştirme sırasında birleşen beşgenleri küçük kırtasiye ataçlarıyla geçici olarak tuttur; son modül kilitleyince ataçları çıkar."
      },
      {
        "reason": "Aynı hareketi 30 kez yapmanın monoton gelmesi",
        "solution": "Tüm modülleri bir gecede katlamak yerine her akşam dizi ya da podcast dinlerken 10'arlı paketler halinde katla."
      },
      {
        "reason": "Kare kağıt keserken yamuk çıkması",
        "solution": "Hazır 9x9 cm yapışkanlı olmayan küp not bloklarından al; kesme zahmeti olmadan doğrudan katlamaya geç."
      }
    ]
  },
  "mind-mapping": {
    "shortDescription": "Dağınık düşüncelerini düz satırlar yerine merkezden dallanan renkli kavram ağlarına dökersin. Hem karmakarışık konuları sadeleştirir hem de hafızanı görsel olarak güçlendirirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 40,
      "starter_kit": [
        {
          "item": "A3 veya kalın A4 çizgisiz eskiz defteri",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Yatay (landscape) kullanım dalların rahatça açılmasını sağlar."
        },
        {
          "item": "6-8 renkli ince uçlu keçe kalem seti",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Her ana dalı ayrı renkle kodlamak görsel hafızayı tetikler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Hafta Sonu Planını Tek Sayfalık Zihin Haritasına Çevirme",
      "duration_minutes": 10,
      "materials_needed": "1 adet yatay boş A4 kağıt ve 3-4 farklı renkte kalem",
      "home_alternative": "Yazıcı kağıdı ve elindeki tükenmez, kurşun ile fosforlu kalemleri karıştırarak hemen deneyebilirsin.",
      "steps": [
        "Kağıdı yatay çevir ve tam ortasına küçük bir resimle birlikte 'Hafta Sonum' yaz.",
        "Merkezden saat yönünde 4 kalın kavisli ana dal çıkar: Dinlenme, Ev İşleri, Sosyal, Kendine Zaman.",
        "Her ana dalın üzerine tek kelimelik başlık yaz ve uçlarından ince alt dallar uzat (örneğin 'Kahvaltı', 'Kitap', 'Yürüyüş').",
        "Alt dalların yanına küçük semboller (fincan, ayakkabı, kitap) çizip oklarla ilişkili işleri birbirine bağla."
      ],
      "success_criterion": "Uzun cümleler yerine tek bakışta tüm hafta sonunu özetleyen dallı bir sayfa çıkması.",
      "expected_outcome": "Cümle yığını olmadan beyninin tüm planı 5 saniyede okuyabildiği renkli bir merkez haritası.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Merkez ve Ana Dallar",
        "goal": "Yatay sayfa düzenine ve anahtar kelimeye alışmak",
        "duration_minutes": 25,
        "activity": "Yaklaşan bir hafta sonunu veya tatili tek kelimelik dallarla yatay A4 kağıda haritala."
      },
      {
        "day": 2,
        "title": "Kitap Bölümü Özetleme",
        "goal": "Okunan metni dallara bölme pratiği",
        "duration_minutes": 35,
        "activity": "Sevdiğin bir makalenin ya da kitabın 10 sayfasını düz not almadan yalnızca zihin haritasıyla özetle."
      },
      {
        "day": 3,
        "title": "İkon ve Görsel Hafıza Kütüphanesi",
        "goal": "Kelime sayısını azaltıp simge kullanmak",
        "duration_minutes": 30,
        "activity": "Sık kullandığın 20 kavram (zaman, para, fikir, engel vb.) için 10 saniyede çizilen basit ikonlar tasarla."
      },
      {
        "day": 4,
        "title": "Beyin Fırtınası ve Kısıtsız Dallanma",
        "goal": "Yargılamadan fikir üretmek",
        "duration_minutes": 35,
        "activity": "'Yeni bir gelir veya proje fikri' merkezli haritada hiç silgi kullanmadan 5 dakika içinde 25 alt dal üret."
      },
      {
        "day": 5,
        "title": "Renk Kodlama ve Çapraz Bağlantılar",
        "goal": "Farklı dallar arası gizli ilişkileri görmek",
        "duration_minutes": 35,
        "activity": "Karmaşık bir iş veya ders konusunu 5 renkle haritala, ardından birbiriyle kesişen noktaları kesikli oklarla bağla."
      },
      {
        "day": 6,
        "title": "Gözden Geçirme ve Sadeleştirme",
        "goal": "Kalabalık haritaları damıtmayı öğrenmek",
        "duration_minutes": 30,
        "activity": "Önceki günlerin haritalarına bakıp gereksiz uzun ifadeleri tek kelimeye indirerek ikinci temiz kopyayı çiz."
      },
      {
        "day": 7,
        "title": "Kişisel Yaşam Panosu",
        "goal": "Önümüzdeki 3 ayı büyük ölçekte görmek",
        "duration_minutes": 40,
        "activity": "Önümüzdeki 3 ayın hedeflerini, alışkanlıklarını ve dinlenme rutinlerini tek bir büyük A3/A4 haritada topla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Zihin haritası nasıl yapılır Tony Buzan",
        "url": "https://www.youtube.com/results?search_query=Zihin+haritas%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r+Tony+Buzan",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: How to mind map effectively",
        "url": "https://www.youtube.com/results?search_query=How+to+mind+map+effectively",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Zihin Haritası",
        "url": "https://tr.wikipedia.org/wiki/Zihin_haritas%C4%B1",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Dalların üzerine uzun cümleler yazmak; bu durum haritayı klasik paragraf notuna çevirir ve çağrışımı öldürür.",
      "Düz kutucuklar ve dik açılı çizgiler çizmek; organik kavisli dallar gözün takibini kolaylaştırır.",
      "Kağıdı dikey tutup kenarlara sıkışmak; merkezden her yöne açılmak için mutlaka yatay yerleşim seç."
    ],
    "quit_reasons": [
      {
        "reason": "Çizim yeteneğim kötü, haritalar çirkin görünüyor hissi",
        "solution": "Sanat eseri değil düşünme aracı üretiyorsun; çöp adamlar, basit oklar ve üçgenler beynini tetiklemeye fazlasıyla yeter."
      },
      {
        "reason": "Dalların nereye gideceğini başta kestiremeyip kağıdın yarısında sıkışmak",
        "solution": "Önce kurşun kalemle kaba ana dalları yerleştir ya da birbiriyle yakın konuları sonradan bulut içine alarak grupla."
      },
      {
        "reason": "Sadece güzel dursun diye gereksiz süslemeye fazla vakit harcamak",
        "solution": "15 dakikalık bir zamanlayıcı kur; önce bilgiyi akıt, renklendirmeyi sadece ana dallara uygula."
      }
    ]
  },
  "nature-soundscape": {
    "shortDescription": "Gözünü kapatıp etrafındaki rüzgar, kuş, yağmur veya yaprak seslerini katman katman ayırt etmeyi öğrenirsin. Ekipmansız biçimde dikkat dağınıklığını söndüren dingin bir işitsel pratiktir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.3,
      "physical_movement": 0.2,
      "discovery_curation": 0.7,
      "digital_making": 0,
      "relaxation": 1,
      "social_connection": 0
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Açık bir pencere, balkon veya sessiz bir park bankı",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Tamamen ücretsiz, her yerde başlayabilirsin."
        },
        {
          "item": "Cep not defteri (ses günlüğü tutmak istersen)",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Duyduğun seslerin yönünü ve saatini karalamak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "5 Dakikalık 3 Katmanlı Ses Haritası",
      "duration_minutes": 5,
      "materials_needed": "Hiçbir malzeme gerekmiyor (isteğe bağlı bir kalem ve kağıt)",
      "home_alternative": "Evde pencereyi arala, gözlerini kapat ve dışarıdaki rüzgar ile uzak sesleri dinle.",
      "steps": [
        "Telefonunu uçak moduna al, pencere önüne veya balkona rahatça otur ve gözlerini kapat.",
        "İlk 2 dakika yalnızca en uzaktaki seslere odaklan (trafik uğultusu, rüzgarın ağaçlardaki hışırtısı, uzak kuş çağrıları).",
        "Sonraki 2 dakika orta mesafedeki sesleri yakala (yaprak kıpırtısı, su damlaması, komşu çatıda yürüyen güvercin).",
        "Son 1 dakika en yakındaki seslere in (kendi nefesin, kıyafet hışırtısı) ve gözünü açınca duyduğun 5 sesi kısaca sırala."
      ],
      "success_criterion": "Aynı anda çalan en az 4 farklı doğal veya çevresel sesi birbirinden ayırabilmen.",
      "expected_outcome": "Zihnindeki gürültünün yerine etrafındaki görünmez ses katmanlarını net biçimde duyabildiğin 5 dakikalık durgunluk.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Balkon veya Pencere Dinlemesi",
        "goal": "Görsel dikkati kapatıp işitsel katmanlara geçmek",
        "duration_minutes": 15,
        "activity": "Sabah veya akşamüstü 15 dakika gözlerin kapalı halde en az 5 ayrı ses kaynağı say."
      },
      {
        "day": 2,
        "title": "Kuş Çağrılarını Ayırt Etme",
        "goal": "Farklı ritim ve tondaki kuş seslerini seçmek",
        "duration_minutes": 20,
        "activity": "Yakındaki bir parkta yürümeyi bırakıp bir banka otur ve en az 2 farklı kuş türünün ötüş ritmini taklit etmeye çalış."
      },
      {
        "day": 3,
        "title": "Rüzgar ve Su Dokuları",
        "goal": "Sürekli akan seslerdeki ince değişimleri fark etmek",
        "duration_minutes": 15,
        "activity": "Yaprakların veya bir çeşme/dere suyunun ritmindeki yükseliş ve alçalışları kesintisiz dinle."
      },
      {
        "day": 4,
        "title": "Ses Yönü ve Mesafe Oyunu",
        "goal": "İşitsel haritalama yapmak",
        "duration_minutes": 20,
        "activity": "Bir kağıdın ortasına kendini nokta olarak çiz; 10 dakika boyunca duyduğun her sesi yönüne ve uzaklığına göre kağıda işaretle."
      },
      {
        "day": 5,
        "title": "Alacakaranlık Sessizliği",
        "goal": "Günün saatine göre değişen ses ekosistemini tanımak",
        "duration_minutes": 15,
        "activity": "Gün batımından hemen sonra gündüz seslerinin çekilişini ve böcek/gece seslerinin çıkışını izle."
      },
      {
        "day": 6,
        "title": "Sessiz Ses Yürüyüşü (Soundwalk)",
        "goal": "Adım sesini azaltarak çevreye uyumlanmak",
        "duration_minutes": 25,
        "activity": "Konuşmadan, telefonuna bakmadan 25 dakikalık yavaş bir yürüyüş yapıp sadece ayaklarının altındaki zemin ve doğa seslerini dinle."
      },
      {
        "day": 7,
        "title": "Haftalık Favori Ses Anısı",
        "goal": "En huzurlu ses noktanı belirlemek",
        "duration_minutes": 15,
        "activity": "Haftanın en beğendiğin noktasında 15 dakika dinlen ve duyduğun 3 unutulmaz sesi defterine not al."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Ses yürüyüşü farkındalık doğa dinleme",
        "url": "https://www.youtube.com/results?search_query=Ses+y%C3%BCr%C3%BCy%C3%BC%C5%9F%C3%BC+fark%C4%B1ndal%C4%B1k+do%C4%9Fa+dinleme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Acoustic ecology soundwalk listening practice",
        "url": "https://www.youtube.com/results?search_query=Acoustic+ecology+soundwalk+listening+practice",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Akustik ekoloji",
        "url": "https://en.wikipedia.org/wiki/Acoustic_ecology",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Şehir gürültüsünü tamamen sıfırlamaya çalışmak; amaç sıfır sessizlik değil, rüzgar ve yaprak sesini trafiğin arasından seçebilmektir.",
      "Telefonla hemen ses kaydı almaya çalışıp anlık dinleme deneyimini kaçırmak.",
      "İlk 2 dakikada sıkılıp saate bakmak; kulağın küçük seslere açılması genelde 3-4 dakika sürer."
    ],
    "quit_reasons": [
      {
        "reason": "Evde sadece araba veya inşaat sesi duyulması",
        "solution": "Sabah erken saatleri (06:30-07:30) ya da yağmurlu günleri seç; ayrıca bir saksı bitkisinin veya pencere kenarı rüzgarının yakın sesine odaklan."
      },
      {
        "reason": "Gözleri kapatınca hemen yapılacak işlerin akla gelmesi",
        "solution": "Zihnin dağıldığında kendini eleştirme; 'Bir kuş daha öttü mü?' diye kendine minik bir av görevi ver."
      },
      {
        "reason": "Havanın soğuk veya rüzgarlı olması nedeniyle dışarı çıkamamak",
        "solution": "Kalın giyinip camı sadece bir parmak arala ya da mutfakta su, rüzgar ve ev içi ritim sesleriyle alıştırma yap."
      }
    ]
  },
  "mythology-studies": {
    "shortDescription": "Yunan, İskandinav, Mezopotamya ve Türk mitolojilerini yan yana koyup insanlığın binlerce yıldır aynı korku ve umutlara nasıl benzer kahramanlar yazdığını keşfedersin. Mit okumak hem derin bir odak egzersizi hem de kültür dedektifliğidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.5,
      "physical_movement": 0,
      "discovery_curation": 0.9,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Temel bir dünya mitolojisi derleme kitabı",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Azra Erhat veya Edith Hamilton gibi klasik bir giriş eseri."
        },
        {
          "item": "Karşılaştırma notları için defter ve yapışkanlı ayraçlar",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Ortak motifleri (tufan, yeraltı yolculuğu vb.) işaretlemek için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki Kültürün Tufan Efsanesini Yan Yana Karşılaştırma",
      "duration_minutes": 15,
      "materials_needed": "Kağıt, kalem ve iki kısa mit özeti (Gılgamış Tufanı ile Yunan Deukalion Efsanesi)",
      "home_alternative": "Evdeki mevcut mitoloji, tarih veya ansiklopedi kitaplarından, yoksa güvenilir bir çevrimiçi ansiklopediden iki kısa efsane okuyabilirsin.",
      "steps": [
        "Kağıdı dikey bir çizgiyle ikiye böl: Sol tarafa Mezopotamya (Utnapiştim), sağ tarafa Yunan (Deukalion) başlığını yaz.",
        "Her iki efsanenin özetini oku ve şu 4 sorunun cevabını iki sütuna not al: Tanrı neden kızdı? Kahramanı kim uyardı? Gemi nereye oturdu? Felaket sonrası ne yapıldı?",
        "İki sütunda birebir örtüşen motiflerin altını aynı renkle çiz (örneğin kuş gönderme, gemi yapımı).",
        "Alt kısma 2 cümlelik kendi yorumunu yaz: Sence iki uzak uygarlık neden aynı ayrıntıları anlattı?"
      ],
      "success_criterion": "En az 3 ortak motif ve 2 kültürel farkı kendi cümlelerinle listelemiş olman.",
      "expected_outcome": "Mitolojiyi ezberlemek yerine kültürler arası gizli bağları gösteren ilk karşılaştırma sayfası.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yaratılış Mitleri Karşılaştırması",
        "goal": "Kaos ve düzen temalarını farklı kültürlerde görmek",
        "duration_minutes": 25,
        "activity": "Yunan kozmogonisi (Khaos) ile İskandinav yaratılışını (Ginnungagap) okuyup 3 benzerlik yaz."
      },
      {
        "day": 2,
        "title": "Türk ve Orta Asya Efsaneleri",
        "goal": "Doğaya ve bozkıra dayalı sembolleri tanımak",
        "duration_minutes": 30,
        "activity": "Oğuz Kağan ve Ergenekon destanlarındaki kurt, ağaç ve ışık motiflerini incele."
      },
      {
        "day": 3,
        "title": "Düzenbozucu (Trickster) Arketipi",
        "goal": "Kurnaz figürlerin hikayedeki rolünü çözmek",
        "duration_minutes": 25,
        "activity": "Loki, Hermes ve Anansi karakterlerinin neden kuralları bozduğunu karşılaştıran kısa bir tablo çıkar."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Film/Sanat Bağlantısı",
        "goal": "Modern hikayelerdeki mit izlerini yakalamak",
        "duration_minutes": 20,
        "activity": "Sevdiğin bir roman veya filmdeki kahramanın yolculuğunu mitolojik kalıplarla eşleştir."
      },
      {
        "day": 5,
        "title": "Yeraltı Dünyasına İniş",
        "goal": "Ölüm ve yeniden doğuş temasını anlamak",
        "duration_minutes": 30,
        "activity": "İnanna'nın Yeraltı İnişi ile Orpheus-Eurydike hikayesini yan yana oku."
      },
      {
        "day": 6,
        "title": "Doğa Tanrıları ve Mevsimler",
        "goal": "İklimin inancı nasıl şekillendirdiğini görmek",
        "duration_minutes": 25,
        "activity": "Persephone (Akdeniz tarımı) ile Balder (Kuzey güneşi) mitlerini coğrafya açısından kıyasla."
      },
      {
        "day": 7,
        "title": "Kendi Motif Kartını Oluşturma",
        "goal": "Haftalık öğrendiklerini kalıcılaştırmak",
        "duration_minutes": 25,
        "activity": "Hafta boyunca en ilgini çeken 1 mitolojik sembol (yılan, ateş hırsızı, ağaç) için 1 sayfalık özet kartı hazırla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Karşılaştırmalı mitoloji ve arketipler",
        "url": "https://www.youtube.com/results?search_query=Kar%C5%9F%C4%B1la%C5%9Ft%C4%B1rmal%C4%B1+mitoloji+ve+arketipler",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Comparative mythology Crash Course",
        "url": "https://www.youtube.com/results?search_query=Comparative+mythology+Crash+Course",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Karşılaştırmalı mitoloji",
        "url": "https://tr.wikipedia.org/wiki/Kar%C5%9F%C4%B1la%C5%9Ft%C4%B1rmal%C4%B1_mitoloji",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yüzlerce tanrı ismini ve soyağacını okul sınavı gibi ezberlemeye çalışmak; hikayenin özüne ve sembolüne odaklan.",
      "Sadece Yunan mitolojisinde takılı kalıp Mısır, Hint, Japon veya Türk anlatılarını es geçmek.",
      "Film ve oyunlardaki kurgu uyarlamaları (örneğin Marvel Thor veya God of War) özgün mitolojik kaynak sanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Karakter isimlerinin birbirine karışması ve kimin kimle akraba olduğunu unutmak",
        "solution": "Büyük soyağacı ezberleme; defterinin arkasına her kültürden sadece o hafta okuduğun 4-5 ana karakteri kutucukla yaz."
      },
      {
        "reason": "Akademik kitapların dilinin çok ağır ve sıkıcı gelmesi",
        "solution": "Önce anlatı dili güçlü modern derlemelerle ve mitoloji podcastleriyle başla, akademik analizlere sonra geç."
      },
      {
        "reason": "Okudukça unutuyorum hissine kapılmak",
        "solution": "Her hikayeyi tek bir motif etiketiyle (#tufan, #ateş, #ihanet) not al; hatırlaman katlanır."
      }
    ]
  },
  "gitar": {
    "shortDescription": "Altı tele parmaklarını yerleştirip ilk temiz akor sesini duyduğunda odanın havası bir anda değişir. Günde on beş dakikalık düzenli pratikle birkaç gün içinde sevdiğin şarkılara eşlik etmeye başlarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.25,
      "mental_focus": 0.85,
      "creativity": 0.85,
      "physical_movement": 0.3,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi klasik veya akustik gitar",
          "is_mandatory": true,
          "approx_cost": 3800,
          "note": "Sapı eğri olmayan ve telleri klavyeye çok uzak olmayan rahat bir model seç."
        },
        {
          "item": "Klipsli dijital akort cihazı ve pena seti",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Her çalışmaya akortla başlamak kulağını ve parmak hafızanı doğru geliştirir."
        },
        {
          "item": "Yedek tel takımı ve kapo",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Tel koptuğunda pratiğinin yarıda kalmamasını sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Em ve Am akorlarıyla ilk temiz geçişi çal",
      "duration_minutes": 15,
      "materials_needed": "Akort edilmiş gitar, rahat bir sandalye (istersen ince bir pena).",
      "home_alternative": "Gitarın yanında değilse tek elinle masa kenarında parmak bağımsızlığı ve diğer elinle sabit 4/4 ritim vuruş alıştırması yapabilirsin.",
      "steps": [
        "Gitarı sağ uyluğuna oturtup sapı hafifçe yukarı açıyla tut, omuzlarını gevşet.",
        "Orta ve yüzük parmağını 2. perdede 5. ve 4. tellere dik basarak Em akorunu kur.",
        "Başparmağınla yukarıdan aşağıya her teli ayrı ayrı çalarak cızlayan tel varsa parmak açını düzelt.",
        "Şimdi Em ile Am akoru arasında her 4 vuruşta bir geçiş yapmayı 5 dakika dene."
      ],
      "success_criterion": "Em akorundaki tüm teller net çınlıyor ve sağ el ritmi kesmeden Am akoruna geçiş yapabiliyorsun.",
      "expected_outcome": "İlk şarkıların temelini oluşturan iki temiz akor ve ritim duygusu.",
      "safety_note": "El bileğinde ağrı hissedersen sapı daha dik tutup bileği düzleştir ve kısa mola ver."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Akort ve ilk akor",
        "goal": "Temiz tel sesi çıkar",
        "duration_minutes": 20,
        "activity": "Gitarı akort et, Em akorunu basıp her telin temiz tınladığını tek tek kontrol et."
      },
      {
        "day": 2,
        "title": "İki akor arası köprü",
        "goal": "Em ve Am arasında ritmik geç",
        "duration_minutes": 25,
        "activity": "Yavaş tempoda 4 aşağı vuruş yapıp her 4 vuruşta Em ile Am arasında parmaklarını aynı anda değiştir."
      },
      {
        "day": 3,
        "title": "İlk ritim kalıbı",
        "goal": "Sağ el bileğini gevşek tut",
        "duration_minutes": 30,
        "activity": "Tellerin üstünü hafifçe kapatıp yalnızca sağ elinle 'Aşağı - Aşağı - Yukarı - Yukarı - Aşağı - Yukarı' ritmini oturt."
      },
      {
        "day": 4,
        "title": "Üçüncü akor C veya G",
        "goal": "Parmak açıklığını artır",
        "duration_minutes": 30,
        "activity": "C akorunu ekle; Am'den C'ye geçerken sabit kalan ortak iki parmağı kaldırmadan tek parmakla geçiş yap."
      },
      {
        "day": 5,
        "title": "İlk tek telli melodi",
        "goal": "Parmak uçlarını esnet",
        "duration_minutes": 30,
        "activity": "En alt telde 1-2-3-4 perde parmak egzersizi yapıp tanıdık kısa bir melodiyi kulaktan çıkar."
      },
      {
        "day": 6,
        "title": "Üç akorlu şarkı akışı",
        "goal": "Akor ve ritmi birleştir",
        "duration_minutes": 35,
        "activity": "Em - Am - C akor dizilimini öğrendiğin ritim kalıbıyla kesintisiz iki dakika boyunca çal."
      },
      {
        "day": 7,
        "title": "Mini kayıt ve değerlendirme",
        "goal": "Hafta sonu ilerlemeni duy",
        "duration_minutes": 35,
        "activity": "İki dakikalık şarkı akışını telefonla ses kaydına al, dinleyip cızlayan noktaları belirleyerek yeni hafta hedefini yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: sıfırdan gitar dersi ilk akorlar",
        "url": "https://www.youtube.com/results?search_query=s%C4%B1f%C4%B1rdan+gitar+dersi+ilk+akorlar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner guitar first chords strumming lesson",
        "url": "https://www.youtube.com/results?search_query=beginner+guitar+first+chords+strumming+lesson",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gitarı kılıfında dolap arkasına kaldırıp günde 5 dakika bile eline almamak.",
      "Akort yapmadan çalıp kulağın yanlış seslere alışmasına izin vermek.",
      "Akor basarken sol el parmaklarını tellere yatırıp alt telleri susturmak."
    ],
    "quit_reasons": [
      {
        "reason": "Parmaklarım acıyor ve ses boğuk çıkıyor.",
        "solution": "Başlangıçta kısa 15 dakikalık seanslar yap; naylon telli klasik gitar veya ince .010 tel seti parmaklarını rahatlatır."
      },
      {
        "reason": "Barem (F akoru) bir türlü basılmıyor.",
        "solution": "İlk aylarda bare akorlarla boğuşmak yerine şarkıları açık akorlarla (Em, Am, C, G, D) çalarak özgüven kazan."
      },
      {
        "reason": "Pratik yapacak uzun saatlerim yok.",
        "solution": "Gitarı ayaklı sehpa üzerinde görebileceğin bir köşeye koy; günde 10 dakikalık istikrar haftada bir gün 2 saatten çok daha hızlı geliştirir."
      }
    ]
  },
  "piyano": {
    "shortDescription": "Siyah ve beyaz tuşların mantığını çözdüğün an notaları ezberlemek yerine müziğin matematiğini parmaklarının ucunda hissedersin. İlk günden tek elle sade bir melodi çıkararak ritme eşlik etmeye başlayabilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.9,
      "creativity": 0.85,
      "physical_movement": 0.25,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "61 Tuşlu Dokunma Hassasiyetli Başlangıç Klavyesi",
          "is_mandatory": true,
          "approx_cost": 4800,
          "note": "Akustik piyano almadan önce tuş hassasiyetini ve kulaklık çıkışını sunan ekonomik başlangıç."
        },
        {
          "item": "X-Tipi Ayarlanabilir Klavye Sehpası",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Dirsek ve bileklerin yere paralel durması için doğru yüksekliği ayarlar."
        },
        {
          "item": "Sustain (Uzatma) Pedalı",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Akor geçişlerini birbirine bağlamak için ilerleyen haftalarda eklenebilir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki elin sırayla katıldığı dört ölçülük C majör arpej kalıbı",
      "duration_minutes": 20,
      "materials_needed": "61 veya 88 tuşlu klavye ve uygun yükseklikte tabure.",
      "home_alternative": "Henüz klavyen yoksa masaya bir oktavlık tuş şablonu çizip parmak numaralarını (1-5) sesli sayarak kas hafızası çalış.",
      "steps": [
        "Klavyenin ortasındaki ikili siyah tuş grubunun solundaki Orta Do tuşunu bul.",
        "Sağ elinin 1, 3 ve 5 numaralı parmaklarını Do, Mi ve Sol tuşlarına yerleştir.",
        "Sol elinin 5 numaralı serçe parmağını bir oktav aşağıdaki Do tuşuna basılı tut.",
        "Sol el bas notasını tutarken sağ elinle Do-Mi-Sol-Mi sırasıyla dört vuruş çal.",
        "Aynı kalıbı tüm tuşları birer sağa kaydırarak Re-Fa-La seslerinde tekrarla."
      ],
      "success_criterion": "Sağ elin notaları eşit aralıklarla çalarken sol elin bir oktav alttaki bas notasını kesintisiz tutabiliyor.",
      "expected_outcome": "Birbirini takip eden sıcak ve uyumlu iki akor yürüyüşü.",
      "safety_note": "Omuzlarını yukarı çekmeden ve bileklerini aşağı sarkıtmadan otur; elinde uyuşma hissedersen 2 dakika mola ver."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Orta Do ve beş parmak",
        "goal": "Klavyede yön bulmayı ve parmak numaralarını öğren.",
        "duration_minutes": 20,
        "activity": "Siyah tuş gruplarından yararlanarak tüm Do notalarını bul, sağ ve sol elle 5 parmak yürüyüşü yap."
      },
      {
        "day": 2,
        "title": "İlk üçlü akorlar",
        "goal": "Do, Fa ve Sol majör akorlarını bas.",
        "duration_minutes": 25,
        "activity": "1-3-5 parmak yerleşimiyle Do, Fa ve Sol üçlülerini ayrı ayrı basıp ses farklarını dinle."
      },
      {
        "day": 3,
        "title": "Sol el bas desteği",
        "goal": "Sol elde tek nota bas yürüyüşünü oturt.",
        "duration_minutes": 25,
        "activity": "Sol elle sadece Do-La-Fa-Sol bas notalarını dört vuruşluk aralıklarla çal."
      },
      {
        "day": 4,
        "title": "İki eli buluştur",
        "goal": "Basit akor eşliğiyle sağ el melodi kur.",
        "duration_minutes": 25,
        "activity": "Sol el Do basını basarken sağ elle 4 vuruş boyunca arpej çal, sonra Fa ve Sol seslerine geç."
      },
      {
        "day": 5,
        "title": "Dinamik ve tuşe kontrolü",
        "goal": "Yumuşak ve güçlü vuruşları ayırt et.",
        "duration_minutes": 25,
        "activity": "Aynı dört akorluk diziyi bir tur çok kısık sesle, bir tur net ve güçlü tuş vuruşuyla çal."
      },
      {
        "day": 6,
        "title": "Metronomla tempo tutma",
        "goal": "60 BPM hızında akışkanlık kazan.",
        "duration_minutes": 30,
        "activity": "Telefonundan 60 BPM metronom aç ve akor geçişlerini vuruş kaçırmadan 3 dakika kesintisiz tekrarla."
      },
      {
        "day": 7,
        "title": "Mini kayıt ve dinleme",
        "goal": "İlk haftalık gelişimini ses kaydında duy.",
        "duration_minutes": 30,
        "activity": "Öğrendiğin akor yürüyüşünün üzerine sağ elle basit bir melodi doğaçlayıp telefonunla kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için piyano dersi ilk gün",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+piyano+dersi+ilk+g%C3%BCn",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner piano first lesson hand posture",
        "url": "https://www.youtube.com/results?search_query=beginner+piano+first+lesson+hand+posture",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Parmakları düzleştirip tuşa bilekten yüklenerek basmak.",
      "Notaları hızla geçmeye çalışıp tempo dengesini bozmak.",
      "Sol eli ihmal edip yalnızca sağ elle melodi çalışmak."
    ],
    "quit_reasons": [
      {
        "reason": "İki elim birbirinden bağımsız hareket etmiyor.",
        "solution": "İlk iki hafta aynı anda iki hareket istemeyen tek bas notası + sağ el arpej kalıplarında kal."
      },
      {
        "reason": "Nota okumak çok yavaş ilerliyor.",
        "solution": "Başlangıçta solfejle boğulmak yerine akor şekillerini ve siyah tuş referanslarını kullanarak kulaktan çal."
      },
      {
        "reason": "Düzenli çalışma saati bulamıyorum.",
        "solution": "Klavyeyi kılıfa kaldırmak yerine odada fişe takılı hazır bırak; günde 10 dakikalık mikro seanslar yap."
      }
    ]
  },
  "baglama": {
    "shortDescription": "Anadolu ezgilerinin tınısını kendi ellerinle üretirken tezene vuruşlarının ritmik akışında zihnini dinlendirirsin. Kısa sap düzeniyle birkaç günde tanıdık türkülerin ilk ölçülerine eşlik edebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.85,
      "creativity": 0.75,
      "physical_movement": 0.3,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Kısa Sap Öğrenci Bağlaması (Maun veya Ardıç Tekne)",
          "is_mandatory": true,
          "approx_cost": 3600,
          "note": "Yeni başlayanlar için kısa sap klavyesinde perdeler birbirine daha yakın ve kolaydır."
        },
        {
          "item": "Esnek Bağlama Tezenesi (5'li Paket)",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Orta-yumuşak esneklik tellerin üzerinde takılmadan kaymasını sağlar."
        },
        {
          "item": "Klipsli Akort Cihazı ve Kılıf",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Telefon uygulaması yerine gürültülü ortamlarda daha hassas akort imkânı verir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Boş tellerde İzmir ritmi (üçleme) tezene çalışması",
      "duration_minutes": 20,
      "materials_needed": "Akortlu kısa sap bağlama ve esnek tezene.",
      "home_alternative": "Bağlaman yanında değilse kalemi tezene gibi tutup dizinin üzerinde yukarı-aşağı bilek vuruşu sayarak ritim çalış.",
      "steps": [
        "Tezeneyi sağ başparmak ve işaret parmağın arasına ucu 3 mm çıkacak şekilde yerleştir.",
        "Alt tele üstten vurup hemen ardından alttan yukarı çek (Aşağı-Yukarı).",
        "Araya hızlı bir aşağı vuruş daha ekleyip 'İz-mir / Van' heceleriyle üçlü ritmi say.",
        "Sol elinin işaret parmağını orta teldeki 3. perdeye (Fa) basarak aynı tezene kalıbını sürdür.",
        "Son vuruşta alt ve orta tellere birlikte tarama yaparak dolgun akor tınısını duy."
      ],
      "success_criterion": "Tezene tellere takılmadan üç vuruşluk tartımı 1 dakika boyunca kesintisiz sürdürebiliyorsun.",
      "expected_outcome": "Türkü eşliklerinde sıkça kullanılan akıcı bir ritim kalıbı.",
      "safety_note": "Sazın ağırlığını sol bileğine yükleme; gövdeyi sağ kolunun ön iç kısmıyla bacağına sabitleyerek sol elini serbest bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Oturuş ve tezene tutuşu",
        "goal": "Doğru tutuş ve boş tel sesini yakala.",
        "duration_minutes": 20,
        "activity": "Akort uygulaması ile telleri La-Re-Mi düzenine getir ve sadece boş alt tele aşağı-yukarı vur."
      },
      {
        "day": 2,
        "title": "Üst, orta ve alt tel geçişi",
        "goal": "Bakmadan telleri ayırt et.",
        "duration_minutes": 25,
        "activity": "Alt telde 4, orta telde 4, üst telde 4 vuruş yaparak elinin tellere olan mesafesini ölç."
      },
      {
        "day": 3,
        "title": "Sol el 1. ve 2. parmak",
        "goal": "Perdeye temiz basmayı öğren.",
        "duration_minutes": 25,
        "activity": "Alt telde La, Si bemol ve Do perdelerine parmak ucunla basıp cızırtısız ses çıkar."
      },
      {
        "day": 4,
        "title": "Tartım ve ritim kalıpları",
        "goal": "İzmir ve Ankara tartımlarını uygula.",
        "duration_minutes": 25,
        "activity": "Boş tellerde yavaş tempoda tartım çalış ve vuruş yönlerini (aşağı/yukarı) sesli söyle."
      },
      {
        "day": 5,
        "title": "İlk dört nota yürüyüşü",
        "goal": "Sol el ve sağ el eşzamanlılığını kur.",
        "duration_minutes": 25,
        "activity": "La-Si-Do-Re notalarını her biri iki tezene vuruşu alacak şekilde çıkıp in."
      },
      {
        "day": 6,
        "title": "Basit türkü melodisi",
        "goal": "İki ölçülük tanıdık bir ezgi çal.",
        "duration_minutes": 30,
        "activity": "4-5 notadan oluşan basit bir deyiş veya ninni melodisini yavaş tempoda birleştir."
      },
      {
        "day": 7,
        "title": "Dem sesiyle eşlik",
        "goal": "Üst ve orta telleri dem alarak dolgunluk kat.",
        "duration_minutes": 30,
        "activity": "Hafta boyu çalıştığın kısa ezgiyi tüm tellere yayarak çal ve kayıt al."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kısa sap bağlama ilk ders tezene tutuşu",
        "url": "https://www.youtube.com/results?search_query=k%C4%B1sa+sap+ba%C4%9Flama+ilk+ders+tezene+tutu%C5%9Fu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: turkish baglama saz beginner lesson",
        "url": "https://www.youtube.com/results?search_query=turkish+baglama+saz+beginner+lesson",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bağlamanın sapını avuç içi ile sıkıca kavrayıp parmak hareketini kısıtlamak.",
      "Perde çizgisinin tam üzerine basıp sesi matlaştırmak (çizginin hemen gerisine basılmalı).",
      "Tezeneyi dirsekten sallayarak yorulmak ve tel koparmak."
    ],
    "quit_reasons": [
      {
        "reason": "Parmak uçlarım çok acıyor.",
        "solution": "Teller yüksekse bir luthier'e köprü ayarı yaptır ve ilk hafta seansları 15 dakikayla sınırla."
      },
      {
        "reason": "Bağlamanın akordu sürekli bozuluyor.",
        "solution": "Her oturuşta akort etmeyi 2 dakikalık bir ısınma ritüeline dönüştür; yeni teller bir haftada oturur."
      },
      {
        "reason": "Türkülerdeki hızlı süslemeleri yapamıyorum.",
        "solution": "Çarpma ve çekme süslemelerini ilk ay tamamen bırakıp düz nota ve temiz ritme odaklan."
      }
    ]
  },
  "keman": {
    "shortDescription": "Arşenin tel üzerindeki sürtünmesini kontrol ederek kendi ses rengini sıfırdan inşa edersin. Perdesiz klavyede doğru frekansı kulakla bulmak odaklanma kasını güçlendirir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.95,
      "creativity": 0.75,
      "physical_movement": 0.35,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "4/4 Öğrenci Kemanı (Arşe ve Sert Kutu Dahil)",
          "is_mandatory": true,
          "approx_cost": 4200,
          "note": "Yetişkinler için standart 4/4 boy keman tercih edilmelidir."
        },
        {
          "item": "Doğal Keman Reçinesi",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Arşe kıllarının teli kavraması ve ses üretmesi için gereklidir."
        },
        {
          "item": "Ayarlanabilir Keman Yastığı (Shoulder Rest)",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Omuz boşluğunu doldurarak boyun tutulmasını önler."
        },
        {
          "item": "Kauçuk Çalışma Susturucusu",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Apartman ortamında ses şiddetini azaltmak için köprüye takılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Boş tellerde tam boy düz arşe çekişi",
      "duration_minutes": 20,
      "materials_needed": "Akortlu keman, reçinelenmiş arşe, yastık ve ayna.",
      "home_alternative": "Keman henüz yoksa bir tahta kaşık ya da cetveli sağ elinle tutup ayna karşısında dirsek açını koruyarak düz çekiş hareketi çalış.",
      "steps": [
        "Arşe vidasını kıllarla çubuk arasında kurşun kalem girecek kadar sık.",
        "Kemanı sol omzuna yerleştirip ayna karşısında yan dur.",
        "Arşeyi dip kısmından (topuk) La teline koy ve köprüye paralel olacak şekilde uca kadar 4 saniyede çek.",
        "Uca ulaşınca beklemeden aynı çizgide 4 saniyede dip kısma geri it.",
        "Aynı çalışmayı Sol, Re ve Mi tellerinde tek tel çalarak tekrarla."
      ],
      "success_criterion": "Arşe diğer tellere sürtünmeden ve köprüye kaymadan 4 vuruş boyunca tek bir temiz tel sesi çıkarıyor.",
      "expected_outcome": "Sabit, titremesiz ve temiz bir boş tel tonu.",
      "safety_note": "Çalım bitince arşe vidasını mutlaka gevşet; gergin bırakılan arşe zamanla eğrilir. Boyun ağrısı olursa yastık yüksekliğini yeniden ayarla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Keman tutuşu ve pizzicato",
        "goal": "Arşesiz duruşu ve telleri tanı.",
        "duration_minutes": 25,
        "activity": "Sağ işaret parmağınla telleri çekerek (pizzicato) Sol-Re-La-Mi seslerini ve el duruşunu oturt."
      },
      {
        "day": 2,
        "title": "Arşe tutuşu kalem egzersizi",
        "goal": "Esnek arşe tutuşu kazan.",
        "duration_minutes": 25,
        "activity": "Arşe tutuşunu önce kurşun kalemde çalış, ardından boş Re ve La tellerinde orta bölgede kısa çekişler yap."
      },
      {
        "day": 3,
        "title": "Tam boy arşe ve tel geçişi",
        "goal": "Dört tel arasında pürüzsüz geç.",
        "duration_minutes": 30,
        "activity": "Ayna karşısında Sol-Re-La-Mi tellerini dörder vuruş çekip dirsek yüksekliği farklarını gözlemle."
      },
      {
        "day": 4,
        "title": "Sol elde 1. ve 2. parmak",
        "goal": "La telinde Si ve Do# seslerini bul.",
        "duration_minutes": 30,
        "activity": "Akort cihazı açıkken La telinde 1. parmakla Si, 2. parmakla Do# seslerini temiz basmayı dene."
      },
      {
        "day": 5,
        "title": "3. parmak ve entonasyon",
        "goal": "Re sesini boş Re teliyle kıyasla.",
        "duration_minutes": 30,
        "activity": "La telindeki 3. parmağı (Re) çalıp hemen ardından boş Re teliyle tını uyumunu kontrol et."
      },
      {
        "day": 6,
        "title": "Kısa ve uzun yay kombinasyonu",
        "goal": "Ritim çeşitliliği ekle.",
        "duration_minutes": 35,
        "activity": "Dört parmak sesini iki kısa, bir uzun arşe kalıbıyla inip çıkarak parmak hızını eşitle."
      },
      {
        "day": 7,
        "title": "İlk basit şarkı",
        "goal": "Küçük Yıldız'ın ilk iki cümlesini çal.",
        "duration_minutes": 35,
        "activity": "Re ve La tellerindeki notaları birleştirip bilindik bir çocuk şarkısının ilk bölümünü baştan sona seslendir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için keman dersi arşe tutuşu",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+keman+dersi+ar%C5%9Fe+tutu%C5%9Fu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner violin first lesson bow hold",
        "url": "https://www.youtube.com/results?search_query=beginner+violin+first+lesson+bow+hold",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Arşeyi sıkarken kılları aşırı germek ve kavisini kaybetmek.",
      "Sol bileği kemanın sapına yapıştırıp parmak açısını bozmak.",
      "Arşeyi omuzdan değil bilekten düz çekmeye çalışıp yayın eğri kaymasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Çıkardığım ses bana çok cılız veya gıcırtılı geliyor.",
        "solution": "İlk 2 hafta sadece boş tellerde aynaya bakarak düz arşe çalışmak ton kalitesini hızla düzeltir."
      },
      {
        "reason": "Seslerin doğru yerde olup olmadığını anlayamıyorum.",
        "solution": "Klavyeye geçici ince bantlar yapıştır ve telefonundaki akort ekranına bakarak kulak hafızanı destekle."
      },
      {
        "reason": "Omuzum ve boynum hemen yoruluyor.",
        "solution": "Seansları 15 dakikalık iki parçaya böl ve yastığın ayak yüksekliklerini omuz yapına göre yeniden ayarla."
      }
    ]
  },
  "cello": {
    "shortDescription": "İnsan sesine en yakın sıcaklığa sahip bas ve orta tonları göğsünde titreşirken hissedersin. Doğal oturma duruşu sayesinde yaylı enstrümanlar içinde bedeni en az yoran yolculuklardan birini sunar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.75,
      "physical_movement": 0.35,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "4/4 Başlangıç Çello Seti (Arşe, Reçine ve Soft Case Dahil)",
          "is_mandatory": true,
          "approx_cost": 15500,
          "note": "Satın almadan önce müzik atölyelerinden aylık kiralama seçeneğini de değerlendirebilirsin."
        },
        {
          "item": "Kaydırmaz Çello Piki (Rock Stop)",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Metal pikin parke veya fayans üzerinde kaymasını önler."
        },
        {
          "item": "Katlanabilir Nota Standı ve Çello Sehpası",
          "is_mandatory": false,
          "approx_cost": 850,
          "note": "Çelloyu kutusuna koymadan evde dik durdurmak için çok pratiktir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Boş Do ve Sol tellerinde derin bas rezonansı üretme",
      "duration_minutes": 20,
      "materials_needed": "Akortlu çello, reçinelenmiş arşe, kolsuz sandalye ve kaydırmaz pik.",
      "home_alternative": "Çello gelene kadar sandalye ucunda oturup ayaklarının pozisyonunu ve sol dirseğinin gövdeden açık duruşunu hayali bir sap üzerinde çalış.",
      "steps": [
        "Sandalyenin ön yarısına otur, ayaklarını omuz genişliğinde yere bas.",
        "Çelloyu göğsünün ortasına yasla, arka kenarlarını iç dizlerine temas ettir.",
        "Sağ elinle arşeyi doğal ağırlığıyla tutarak köprü ile tuşe arasındaki orta bölgeye yerleştir.",
        "En kalın Do teline kolunun ağırlığını bırakarak yavaş ve düz bir arşe çek.",
        "Arşe açısını hafifçe değiştirerek Sol teline sürtünmesiz geçiş yap."
      ],
      "success_criterion": "Kolunu sıkmadan sadece yerçekimi desteğiyle Do telinden göğsünde hissedilen tok bir titreşim alıyorsun.",
      "expected_outcome": "Gıcırtısız, derin ve doygun bir bas çello tınısı.",
      "safety_note": "Çalışma bitiminde piki içeri itip vidayı sık, arşeyi gevşet ve çelloyu yan yüzeyi değil sırtı veya standı üzerine güvenli bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Oturuş ve pik ayarı",
        "goal": "Ergonomik çello duruşunu sabitle.",
        "duration_minutes": 25,
        "activity": "Pik boyunu ayarla ve arşesiz sadece sağ el parmağınla Do-Sol-Re-La tellerini çekerek tını farklarını dinle."
      },
      {
        "day": 2,
        "title": "Doğal kol ağırlığıyla arşe",
        "goal": "Tellere baskı yerine kol ağırlığı ver.",
        "duration_minutes": 30,
        "activity": "Arşe tutuşunu kavra ve orta tellerde (Re ve Sol) tam boy arşe çekişleri yap."
      },
      {
        "day": 3,
        "title": "Dört tel arası kol açıları",
        "goal": "Tel değiştirirken dirsek seviyesini ayarla.",
        "duration_minutes": 30,
        "activity": "Do'dan La'ya ve geri dönerek her telde dört tam arşe çek; omuzlarının gevşek kaldığından emin ol."
      },
      {
        "day": 4,
        "title": "Sol elde 1. ve 4. parmak çerçevesi",
        "goal": "Doğru el aralığını oturt.",
        "duration_minutes": 30,
        "activity": "Re telinde 1. parmakla Mi ve 4. parmakla Sol basarak başparmağın 2. parmak hizasında kaldığını kontrol et."
      },
      {
        "day": 5,
        "title": "Re majör ilk beş ses",
        "goal": "Re-Mi-Fa#-Sol-La seslerini sırala.",
        "duration_minutes": 35,
        "activity": "Re telinde 1., 3. ve 4. parmakları kullanarak dört sesten boş La teline bağlan."
      },
      {
        "day": 6,
        "title": "Yavaş akor arpeji",
        "goal": "Bas eşlik duygusunu geliştir.",
        "duration_minutes": 35,
        "activity": "Boş Do-Sol-Re tellerini sırayla çalıp klasik bir çello süiti açılışı gibi sakin bir akış yakala."
      },
      {
        "day": 7,
        "title": "İlk melodi kaydı",
        "goal": "Entonasyonu ve tonu gözden geçir.",
        "duration_minutes": 35,
        "activity": "Re ve La tellerindeki basit bir melodiyi yavaş tempoda çalarken ses kaydı al ve temizliğini dinle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için çello dersi duruş ve arşe",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+%C3%A7ello+dersi+duru%C5%9F+ve+ar%C5%9Fe",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner cello first lesson posture bow hold",
        "url": "https://www.youtube.com/results?search_query=beginner+cello+first+lesson+posture+bow+hold",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kolçaklı sandalyede oturup sağ kolun hareket alanını engellemek.",
      "Sol dirseği gövdeye yapıştırıp parmakların dik basmasını zorlaştırmak.",
      "Teli ses çıkarmak için parmakla aşırı sert bastırmak yerine arşe ağırlığını unutmak."
    ],
    "quit_reasons": [
      {
        "reason": "Sol serçe parmağım tellere basacak kadar güçlü değil.",
        "solution": "Serçe parmak tek başına basmaz; 2. ve 3. parmaklarla birlikte destek vererek kol ağırlığını kullan."
      },
      {
        "reason": "Çello evde yer kaplıyor, kurmaya üşeniyorum.",
        "solution": "Kutusundan çıkarıp odada bir standa yerleştir; elinin altında olunca günde 10 dakika bile çalarsın."
      },
      {
        "reason": "Notaları doğru yerde basıp basmadığımdan emin değilim.",
        "solution": "İlk ay 1. ve 4. parmak hizasına ince bant yapıştırıp her notayı boş tellerle eşleştirerek kontrol et."
      }
    ]
  },
  "ud": {
    "shortDescription": "Perdesiz klavyesiyle makam müziğinin ara seslerini ve sıcak ahşap rezonansını doğrudan parmaklarının ucunda keşfedersin. İlk günden mızrap dengesini kurarak duru bir tını çıkarabilirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.25,
      "discovery_curation": 0.55,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Maun veya Ceviz Başlangıç Udu",
          "is_mandatory": true,
          "approx_cost": 6200,
          "note": "Türk udu akorduna uygun, dengeli klavye yüksekliğine sahip öğrenci modeli."
        },
        {
          "item": "Esnek Ud Mızrabı (3'lü Set)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Gitar penası yerine ud için tasarlanmış uzun, ince ve esnek mızrap gerekir."
        },
        {
          "item": "Yumuşak Taşıma Çantası (Gigbag)",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Ud teknesinin darbe ve nem değişiminden korunması için taşınırken gereklidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çift tellerde dengeli alt-üst mızrap vuruşu",
      "duration_minutes": 20,
      "materials_needed": "Akortlu ud ve esnek ud mızrabı.",
      "home_alternative": "Ud henüz yoksa bir plastik dosya şeridini mızrap gibi avucuna yerleştirip masa kenarında bilek salınımı çalış.",
      "steps": [
        "Ud mızrabının arka kısmını avuç içine yasla, başparmağınla sabitle ve işaret parmağını uca doğru destek yap.",
        "Gül (ses deliği) ile köprü arasındaki bölgede elini rahat bırak.",
        "La çift teline yukarıdan aşağıya iki teli birden yakalayacak şekilde vur.",
        "Hemen ardından aynı çift teli alttan yukarı çekerek eşit ses şiddeti ara.",
        "Dört vuruş La, dört vuruş Re ve dört vuruş Sol tellerinde ritmi bozmadan dolaş."
      ],
      "success_criterion": "Çift tellerin ikisi de aynı anda tek ve tok bir ses olarak duyuluyor, mızrap komşu tellere çarpmıyor.",
      "expected_outcome": "Sıcak, derin ve temiz bir ud rezonansı.",
      "safety_note": "Ud teknesini bacak arasında aşırı sıkıştırma; sağ omuzunu düşürüp serbest bırak ki tendonların gerilmesin."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tekne dengesi ve mızrap tutuşu",
        "goal": "Kaymadan rahat oturuşu kur.",
        "duration_minutes": 20,
        "activity": "Mızrabı doğru açıyla tutup boş tellerde tek tek üst-alt vuruş çalış."
      },
      {
        "day": 2,
        "title": "Tel sıralaması ve göz kapalı geçiş",
        "goal": "Bakmadan tel gruplarını tanı.",
        "duration_minutes": 25,
        "activity": "En alttan en üste tüm çift telleri 4'er vuruşla inip çıkarken tellere olan mesafeni ezberle."
      },
      {
        "day": 3,
        "title": "Sol elde 1. pozisyon",
        "goal": "İşaret ve yüzük parmağını konumlandır.",
        "duration_minutes": 25,
        "activity": "Re telinde Mi ve Fa# seslerini akort cihazıyla kontrol ederek temiz bas."
      },
      {
        "day": 4,
        "title": "Düşük ve yüksek mızrap tartımı",
        "goal": "Ritim kalıplarına giriş yap.",
        "duration_minutes": 25,
        "activity": "Boş tellerde 'Düm-Tek-Tek' ritim hissini üst ve alt mızrap vuruşlarıyla uygula."
      },
      {
        "day": 5,
        "title": "İlk beş seslik Rast dizisi",
        "goal": "Makam seslerini kulakla duy.",
        "duration_minutes": 30,
        "activity": "Sol telinden başlayarak Sol-La-Si(koma)-Do-Re seslerini yavaşça çıkıp in."
      },
      {
        "day": 6,
        "title": "Basit saz semaisi motifleri",
        "goal": "Parmakları ardışık birleştir.",
        "duration_minutes": 30,
        "activity": "Rast dizisindeki seslerle kısa iki ölçülük bir soru-cevap cümlesi çal."
      },
      {
        "day": 7,
        "title": "Demli doğaçlama taksim denemesi",
        "goal": "Makam duygusunu serbestçe hisset.",
        "duration_minutes": 30,
        "activity": "Boş bas telleri tınlatıp üzerinde Rast sesleriyle yavaş ve serbest bir melodi gezintisi yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için ud dersi mızrap tutuşu",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+ud+dersi+m%C4%B1zrap+tutu%C5%9Fu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: turkish oud beginner lesson risha technique",
        "url": "https://www.youtube.com/results?search_query=turkish+oud+beginner+lesson+risha+technique",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Mızrabı ucundan tutarak gitar penası gibi sert ve cızırtılı vurmak.",
      "Sol el başparmağını sapın üzerine çıkarıp parmakların dik basmasını engellemek.",
      "Gitar gibi kalın ses çıkması için telleri çok sert çekmek."
    ],
    "quit_reasons": [
      {
        "reason": "Perde çizgisi olmadığı için sesleri tutturamıyorum.",
        "solution": "İlk 3 hafta telefon akort ekranını göz hizasında tutarak her bastığın notayı anlık doğrula."
      },
      {
        "reason": "Ud kucağımdan sürekli kayıyor.",
        "solution": "Teknenin altına ince kaydırmaz silikon ped veya ayak sehpası koymak duruşu anında kilitler."
      },
      {
        "reason": "Üst alt mızrapta teller birbirine takılıyor.",
        "solution": "Mızrabın uç esnekliğini kontrol et ve vururken elini gül üzerine yakın tut."
      }
    ]
  },
  "kanun": {
    "shortDescription": "Onlarca tel ve mandal düzeninin sunduğu zengin polifonik tınıyı iki işaret parmağındaki mızraplarla uyandırırsın. Mandalların mikrotonal geçişleriyle makamların büyüsünü doğrudan yönlendirirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.95,
      "creativity": 0.8,
      "physical_movement": 0.25,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Mandallı Başlangıç Kanunu (24-26 Ses)",
          "is_mandatory": true,
          "approx_cost": 19500,
          "note": "Türk müziğindeki koma aralıklarını basabilmek için mandal sistemi şarttır."
        },
        {
          "item": "Kanun Mızrap ve Yüksük (Yüzük) Seti",
          "is_mandatory": true,
          "approx_cost": 300,
          "note": "Her iki işaret parmağına uygun sıkılıkta yüksük takılır."
        },
        {
          "item": "Akort Anahtarı ve Yedek Tel Paketi",
          "is_mandatory": false,
          "approx_cost": 700,
          "note": "Kopabilecek ince tiz teller için yedek bulundurmak kesintiyi önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Oktavlı iki el mızrap senkronizasyonu",
      "duration_minutes": 20,
      "materials_needed": "Kanun, çift yüksük ve mızrap.",
      "home_alternative": "Kanun yoksa masa üzerinde iki işaret parmağını paralel tutarak aynı anda ve sırayla (sağ-sol) ritmik dokunuşlar çalış.",
      "steps": [
        "Yüksükleri her iki işaret parmağının tırnak diplerini sıkmayacak şekilde tak.",
        "Sağ elle orta La telini, sol elle bir oktav kalın La telini gözünle işaretle.",
        "Sağ mızrapla La üçlü telini aşağı doğru net bir hareketle çek.",
        "Ardından sol mızrapla kalın La telini çekerek iki oktavın uyumunu dinle.",
        "Aynı sağ-sol sırasıyla La-Si-Do-Re basamaklarını yukarı doğru yürü."
      ],
      "success_criterion": "Her çekişte üçlü tel grubunun tüm telleri birden temiz tınlıyor ve iki el arasında ses dengesi korunuyor.",
      "expected_outcome": "Kanuna özgü parlak, kristal netliğinde oktav yürüyüşü.",
      "safety_note": "Yüksük parmağında morarma veya aşırı baskı yapıyorsa hemen çıkarıp daha uygun ölçüyle değiştir; bilekleri bükmeden düz tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Oturuş ve yüksük ayarı",
        "goal": "Mızrap açısını ve el duruşunu oturt.",
        "duration_minutes": 25,
        "activity": "Kanunu dizine sabitleyip sadece orta oktav tellerinde sağ-sol eşit vuruşlar yap."
      },
      {
        "day": 2,
        "title": "Oktav aralığını tanıma",
        "goal": "Bakmadan oktav mesafesini hisset.",
        "duration_minutes": 30,
        "activity": "Orta oktavdaki 8 ana notayı sağ ve sol elle birlikte oktavlı çalarak tel aralıklarını ölç."
      },
      {
        "day": 3,
        "title": "Fisket ve tekli yürüyüş",
        "goal": "Sağ ve sol el nöbetleşe hız kazansın.",
        "duration_minutes": 30,
        "activity": "Aynı tel üzerinde sağ-sol-sağ-sol vuruşlarla akıcı bir tremolo hazırlığı yap."
      },
      {
        "day": 4,
        "title": "Mandal mantığını keşfet",
        "goal": "Si ve Mi mandallarını kullan.",
        "duration_minutes": 35,
        "activity": "Sol elin başparmağıyla tek bir Si mandalını kaldırıp indirerek sesin yarım ve koma değişimini dinle."
      },
      {
        "day": 5,
        "title": "Hicaz veya Nihavent dizisi",
        "goal": "Mandalları ayarlayıp makam çal.",
        "duration_minutes": 35,
        "activity": "Seçtiğin bir makam için ilgili mandalları kaldırıp diziyi yavaş tempoda çık ve in."
      },
      {
        "day": 6,
        "title": "Glissando (süpürme) geçişi",
        "goal": "Kanunun karakteristik süpürme efektini öğren.",
        "duration_minutes": 35,
        "activity": "Cümle sonlarında mızrabı komşu tellerin üzerinden hafifçe kaydırarak süsleme ekle."
      },
      {
        "day": 7,
        "title": "Kısa peşrev girişi",
        "goal": "İlk haftalık öğrendiklerini birleştir.",
        "duration_minutes": 35,
        "activity": "Oktav yürüyüşü, mandal geçişi ve hafif bir süpürmeyi 4 ölçülük sade bir melodide topla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için kanun dersi yüksük takma",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+kanun+dersi+y%C3%BCks%C3%BCk+takma",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: qanun beginner lesson plectrum technique",
        "url": "https://www.youtube.com/results?search_query=qanun+beginner+lesson+plectrum+technique",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Mızrabı tellere fazla daldırıp sert ve cızırtılı ses çıkarmak.",
      "Kanunu dizde kaydırmamak için tüm gövdeyle üzerine eğilmek.",
      "Çalım biterken güneşe veya kalorifere yakın bırakıp deri eşiği germek."
    ],
    "quit_reasons": [
      {
        "reason": "Akort yapmak saatlerimi alıyor.",
        "solution": "Tüm telleri her gün akort etme; yalnızca o gün çalışacağın orta bölgedeki 10-12 teli kontrol et."
      },
      {
        "reason": "Yüksük parmağımı acıtıyor.",
        "solution": "Metal yüksüğün içine ince bir yara bandı veya bez parçası sarmak parmak konforunu hemen artırır."
      },
      {
        "reason": "Mandal sistemini çözmek çok karmaşık geliyor.",
        "solution": "İlk 2 hafta mandallara dokunmadan sadece mandallar inik haldeki düz beyaz seslerle çalış."
      }
    ]
  },
  "ney": {
    "shortDescription": "Dudak açını ve nefes basıncını bir kamışın içinde dengeleyerek doğadaki en yalın ve derin tınılardan birini uyandırırsın. Ney üflemek nefesini yavaşlatır, zihnini tek bir sese odaklar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.65,
      "physical_movement": 0.2,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.95,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kız Ney (Başpare Dahil)",
          "is_mandatory": true,
          "approx_cost": 1850,
          "note": "Yetişkinler için parmak açıklığı ve nefes dengesi en ideal boydur."
        },
        {
          "item": "Doğal Badem veya Fındık Yağı (100 ml)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Kamış gövdenin kuruyup çatlamasını önlemek için bakımında kullanılır."
        },
        {
          "item": "Bez Ney Kılıfı ve Temizleme Harbisi",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Üfleme sonrası içeride oluşan nemi silmek için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Delikler açıkken sabit ve temiz ilk ses çıkarma",
      "duration_minutes": 15,
      "materials_needed": "Kız ney ve ayna.",
      "home_alternative": "Henüz neyin yoksa dar ağızlı bir cam şişeye dudak kenarından yatay hava üfleyerek odaklanmış hava akımını bul.",
      "steps": [
        "Dik bir sandalyeye omuzların rahat olacak şekilde otur.",
        "Başpareyi dudaklarının ortasından hafif sağa veya sola (yaklaşık 30 derece eğimle) yerleştir.",
        "Alt dudağınla başparenin ön kenarını yarıya kadar kapat.",
        "Yanaklarını şişirmeden, derin diyafram nefesiyle ince ve sabit bir hava üfle.",
        "Ses gelmiyorsa neyi yavaşça kendi ekseninde sağa-sola çevirerek rezonans noktasını yakala."
      ],
      "success_criterion": "Sadece fısıltı yerine en az 4 saniye boyunca net, titreşimsiz bir ney sesi duyuluyor.",
      "expected_outcome": "Neyin açık boru sesi (Neva veya Rast perdesi dem tınısı).",
      "safety_note": "Baş dönmesi veya göz kararması hissedersen hemen dur, normal nefes al ve oturarak 2 dakika dinlen."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Başpare açısını bulma",
        "goal": "İlk net sesi çıkarmayı başar.",
        "duration_minutes": 15,
        "activity": "Hiçbir deliği kapatmadan sadece doğru dudak açısı ve baş eğimini ayna karşısında araştır."
      },
      {
        "day": 2,
        "title": "Uzun nefes tutma",
        "goal": "Çıkan sesi kesintisiz uzat.",
        "duration_minutes": 20,
        "activity": "Sesi yakaladığın açıyı sabitleyip her nefeste 6-8 saniyelik düz tonlar üfle."
      },
      {
        "day": 3,
        "title": "Üst el parmaklarını kapatma",
        "goal": "Üst üç deliği hava kaçırmadan ört.",
        "duration_minutes": 25,
        "activity": "Önce arka deliği, ardından üstten üç deliği tek tek kapatarak kalınlaşan sesleri dinle."
      },
      {
        "day": 4,
        "title": "Alt el parmaklarına geçiş",
        "goal": "Alt üç deliği etli boğumla kapat.",
        "duration_minutes": 25,
        "activity": "Üst el kapalıyken alt elin parmaklarını sırayla kapatıp hava sızıntısı olup olmadığını kontrol et."
      },
      {
        "day": 5,
        "title": "Nefes şiddeti ve oktav kontrolü",
        "goal": "Hafif ve orta üfleme farkını duy.",
        "duration_minutes": 25,
        "activity": "Aynı delikler kapalıyken nefesi yavaşça artırıp sesin bir üst oktava (ikinci bölge) çıkışını dene."
      },
      {
        "day": 6,
        "title": "İlk üç sesli yürüyüş",
        "goal": "La-Sol-Fa seslerinde akış kur.",
        "duration_minutes": 25,
        "activity": "Üst el parmaklarını sırayla açıp kapatarak üç notalık sakin bir melodi tekrarla."
      },
      {
        "day": 7,
        "title": "Sakin dem ve ilahi melodisi",
        "goal": "İlk kısa ezgini nefes kontrolüyle üfle.",
        "duration_minutes": 30,
        "activity": "Öğrendiğin 4-5 sesi kullanarak sade bir ilahi veya türkü girişini kesintisiz çal."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ney nasıl üflenir ilk ses çıkarma dersi",
        "url": "https://www.youtube.com/results?search_query=ney+nas%C4%B1l+%C3%BCflenir+ilk+ses+%C3%A7%C4%B1karma+dersi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: turkish ney flute beginner first sound",
        "url": "https://www.youtube.com/results?search_query=turkish+ney+flute+beginner+first+sound",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çok kuvvetli üfleyerek ses çıkarmaya çalışmak (ney kuvvet değil, doğru açı ister).",
      "Delikleri parmak ucuyla kapatmaya çalışıp kenardan hava kaçırmak.",
      "Neyden hemen ses çıkmayınca dudakları aşırı gerip kasmak."
    ],
    "quit_reasons": [
      {
        "reason": "Günlerdir uğraşıyorum ama hiç ses çıkmıyor.",
        "solution": "Tüm delikleri açık bırak ve başpareyi alt dudağına farklı eğimlerle yerleştirerek 5 dakikalık kısa denemeler yap; ses bir anda açılır."
      },
      {
        "reason": "Nefesim çok çabuk tükeniyor ve başım dönüyor.",
        "solution": "Yanaklarla değil göğsü şişirmeden karın diyaframıyla derin nefes al ve günde 10 dakikanın üzerine çıkma."
      },
      {
        "reason": "En alttaki deliğe serçe parmağım yetişmiyor.",
        "solution": "Kız ney yerine başlangıçta parmak aralığı daha dar olan Mansur değil, Yıldız veya Süpürde ney seçeneğini incele; ama önce boğumla kapatmayı dene."
      }
    ]
  },
  "yan-flut": {
    "shortDescription": "Gümüş parlaklığındaki mekanik perdeleri parmaklarınla yönetirken havayı ağızlığa odaklayarak kristal netliğinde melodiler üretirsin. Taşıması kolay gövdesiyle klasik müzikten caz ve film müziklerine kadar uzanabilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.25,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kapalı Perde (Closed-Hole) Öğrenci Yan Flütü",
          "is_mandatory": true,
          "approx_cost": 7400,
          "note": "Kapalı perdeler ilk başlayanlarda parmakların hava kaçırmasını engeller."
        },
        {
          "item": "Temizleme Çubuğu ve Mikrofiber Bez",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Her çalışma sonrası boru içindeki nemi kurulayarak keçe ömrünü korur."
        },
        {
          "item": "Katlanabilir Yan Flüt Sehpası",
          "is_mandatory": false,
          "approx_cost": 380,
          "note": "Mola verirken flütü yuvarlanıp düşmeden dik tutar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Baş parçasıyla tek başına temiz ses ve el kapatma oyunu",
      "duration_minutes": 15,
      "materials_needed": "Yan flüt baş parçası ve ayna.",
      "home_alternative": "Flüt gelene kadar başparmağını alt dudağının altına koyup dudak ortasında minik bir üfleme açıklığı oluşturarak düz hava kontrolü çalış.",
      "steps": [
        "Sadece yan flütün baş parçasını (ağızlık kısmını) eline al.",
        "Ağızlık deliğini ayna karşısında tam alt dudağının ortasına yerleştir.",
        "Üst dudağını hafifçe aşağı indirerek dar bir 'püf' açıklığı bırak.",
        "Açık uçtan tok bir ses çıkana kadar baş parçayı milimetrelerle içeri-dışarı çevir.",
        "Sağ avucunla borunun açık ucunu kapatıp açarak iki farklı perde sesini duy."
      ],
      "success_criterion": "Baş parçasından hırıltısız, net ve 4 saniye süren bir ton çıkarabiliyorsun.",
      "expected_outcome": "Açıkta temiz orta ton ve el kapalıyken daha pes bir temel ton.",
      "safety_note": "Baş dönmesi hissedersen hemen durup dinlen; flütü birleştirirken ve sökerken perdelere asla kuvvet uygulama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yalnızca baş parçası",
        "goal": "Doğru dudak yerleşimini (ambüşür) bul.",
        "duration_minutes": 20,
        "activity": "Baş parçasını açık ve kapalı uçlu olarak üfleyip net ses elde et."
      },
      {
        "day": 2,
        "title": "Flütü kur ve dengeyi bul",
        "goal": "Üç parçayı güvenli birleştirip tutuşu kur.",
        "duration_minutes": 25,
        "activity": "Flütü birleştir, sol işaret parmağı kökü ile sağ başparmak ve serçe parmak dengesini dene."
      },
      {
        "day": 3,
        "title": "İlk üç nota: Si, La, Sol",
        "goal": "Sol el perdelerini öğren.",
        "duration_minutes": 25,
        "activity": "Yalnızca sol el parmaklarını kullanarak Si, La ve Sol notalarını dörder vuruş temiz üfle."
      },
      {
        "day": 4,
        "title": "Dil vuruşu (tuşe) ile başlangıç",
        "goal": "Notaları 'tu' hecesiyle keskin başlat.",
        "duration_minutes": 25,
        "activity": "Aynı Si-La-Sol notalarını nefes kesmeden dilinle 'tu-tu-tu' diyerek ayır."
      },
      {
        "day": 5,
        "title": "Sağ el notaları: Fa, Mi, Re",
        "goal": "İki eli birlikte kullan.",
        "duration_minutes": 25,
        "activity": "Sol elde Sol tutarken sağ el parmaklarını sırayla indirip daha pes seslere in."
      },
      {
        "day": 6,
        "title": "Uzun ses ve nefes ekonomisi",
        "goal": "Nefesi tek nefeste 8 vuruşa uzat.",
        "duration_minutes": 25,
        "activity": "Her notada 60 BPM ile 8 vuruş boyunca titremeyen düz ses üret."
      },
      {
        "day": 7,
        "title": "İlk beş notalık melodi",
        "goal": "Basit bir klasik temayı çal.",
        "duration_minutes": 30,
        "activity": "Si-La-Sol-La-Si dizisinden oluşan kısa bir ezgiyi temiz nefes ve dil vuruşuyla seslendir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için yan flüt dersi ilk ses",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+yan+fl%C3%BCt+dersi+ilk+ses",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner flute first lesson embouchure",
        "url": "https://www.youtube.com/results?search_query=beginner+flute+first+lesson+embouchure",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hava deliğini fazla büyük açıp tüm nefesi ilk 2 saniyede tüketmek.",
      "Flütü montajlarken veya temizlerken hassas mekanizmalardan tutmak.",
      "Başparmakları doğru yere koymadığı için flütü parmak uçlarıyla sıkmak."
    ],
    "quit_reasons": [
      {
        "reason": "Üflerken hemen başım dönüyor ve nefesim yetmiyor.",
        "solution": "Dudak açıklığını kurşun kalem ucu kadar küçült ve ilk hafta sadece baş parçasıyla kısa seanslar yap."
      },
      {
        "reason": "Sol kolum ve sağ başparmağım yoruluyor.",
        "solution": "Ayna karşısında flütü omuz hizasından hafifçe aşağı eğerek duruşu gevşet; 10 dakikada bir ara ver."
      },
      {
        "reason": "Üst oktavdaki tiz sesler çok tiz veya cızırtılı çıkıyor.",
        "solution": "İlk 2 hafta orta oktavdaki Si-La-Sol-Fa seslerinde kal; dudak kasların güçlenince tizler kendiliğinden açılır."
      }
    ]
  },
  "klarnet": {
    "shortDescription": "Tek bir kamışın titreşimiyle kadifemsi peslerden parlak tizlere uzanan geniş bir ses dünyasını nefesinle şekillendirirsin. İster caz ister Balkan ve Türk ezgileri çal, her nota derin bir ifade taşır.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.9,
      "creativity": 0.85,
      "physical_movement": 0.25,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Başlangıç Si Bemol (Bb) veya Sol (G) Klarnet",
          "is_mandatory": true,
          "approx_cost": 8500,
          "note": "Klasik/caz için Bb, Türk müziği için Sol klarnet seçebilirsin."
        },
        {
          "item": "1.5 veya 2 Numara Klarnet Kamışı (3'lü Paket)",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Yumuşak numaralı kamış başlangıçta nefes direncini azaltır."
        },
        {
          "item": "Bek Koruyucu Dişlik Pedi",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Üst dişlerin sert plastik bekte kaymasını ve aşınmayı önler."
        },
        {
          "item": "İç Gövde Temizleme Bezi (Swab)",
          "is_mandatory": false,
          "approx_cost": 200,
          "note": "Her çalışma sonrası içerde biriken nemi çekip mantarları korur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bek ve fıçıyla kesintisiz kamış titreşimi üretme",
      "duration_minutes": 20,
      "materials_needed": "Klarnet beki, fıçı, 1.5 veya 2 numara kamış ve bilezik.",
      "home_alternative": "Enstrüman gelene kadar sadece pipetten derin diyafram nefesi üfleyerek yanaklarını şişirmeden sabit hava akışı çalış.",
      "steps": [
        "Yeni kamışın ince ucunu 1 dakika suyla veya ağzında hafifçe ıslat.",
        "Kamışı bekin düz yüzeyine ucu bek kenarıyla tam hizalı olacak şekilde koy ve bileziği sık.",
        "Beki sadece fıçı parçasına tak (tüm gövdeyi henüz ekleme).",
        "Alt dudağını alt dişlerinin üzerine ince bir yastık gibi katla, üst dişlerini bek pedine daya.",
        "Yanaklarını şişirmeden sabit bir nefes üfleyerek kesintisiz tek bir ton çıkar."
      ],
      "success_criterion": "Cıyaklama olmadan en az 4 saniye süren sabit, tok bir klarnet tonu duyabiliyorsun.",
      "expected_outcome": "Gür, net ve titreşimsiz temel klarnet bek sesi.",
      "safety_note": "Kamışı asla ağzında unutma veya ucundan tutma; çalışma bitiminde kamışı çıkarıp kurulayarak koruma kabına yerleştir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kamış montajı ve bek sesi",
        "goal": "Doğru kamış hizasını ve ambüşürü kur.",
        "duration_minutes": 20,
        "activity": "Sadece bek ve fıçı ile 4-5 saniyelik sabit tonlar üfleyip dudak yorgunluğunu ölç."
      },
      {
        "day": 2,
        "title": "Tüm gövdeyi kurma ve açık Sol",
        "goal": "Klarneti güvenli birleştirip açık sesi duy.",
        "duration_minutes": 25,
        "activity": "Parçaları hafifçe döndürerek birleştir, mantarlara zarar verme ve parmak basmadan açık Sol sesini üfle."
      },
      {
        "day": 3,
        "title": "Başparmak ve Fa-Mi sesleri",
        "goal": "İlk parmak kapatmalarını hava kaçırmadan yap.",
        "duration_minutes": 25,
        "activity": "Sol başparmağınla arka deliği kapatıp Fa sesini, ardından işaret parmağıyla Mi sesini dene."
      },
      {
        "day": 4,
        "title": "Re ve Do seslerine iniş",
        "goal": "Sol elin üç parmağını senkronize et.",
        "duration_minutes": 25,
        "activity": "Mi-Re-Do seslerine sırayla inerken deliklerin ortasını parmak yastıklarınla kapattığından emin ol."
      },
      {
        "day": 5,
        "title": "Dil vuruşuyla nota ayırma",
        "goal": "Legato ve staccato farkını keşfet.",
        "duration_minutes": 25,
        "activity": "Dilin ucunu kamışın alt ucuna hafifçe dokundurarak 'da-da-da' şeklinde notaları ayır."
      },
      {
        "day": 6,
        "title": "Akıcılık ve nefes ekonomisi",
        "goal": "Beş nota arasında temiz geçiş yap.",
        "duration_minutes": 25,
        "activity": "Do-Re-Mi-Fa-Sol dizisini 60 BPM ile cıyaklama olmadan aşağı-yukarı çal."
      },
      {
        "day": 7,
        "title": "İlk kısa etüt",
        "goal": "Öğrendiğin beş notayla kısa bir parça çal.",
        "duration_minutes": 25,
        "activity": "Beş sesli basit bir melodiyi baştan sona akıcı nefesle çalıp kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için klarnet dersi kamış ve bek",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+klarnet+dersi+kam%C4%B1%C5%9F+ve+bek",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner clarinet first lesson embouchure",
        "url": "https://www.youtube.com/results?search_query=beginner+clarinet+first+lesson+embouchure",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kamışı beke yamuk veya ucundan taşacak şekilde takmak.",
      "Deliklere parmak ucuyla dik basıp kenarlardan hava sızdırmak.",
      "Yanakları şişirip nefes basıncını düşürmek."
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli istenmeyen tiz cıyaklama sesi çıkıyor.",
        "solution": "Sorun genellikle bir deliğin tam kapanmamasıdır; parmaklarını tek tek aynada kontrol edip 1.5 numara kamışa geç."
      },
      {
        "reason": "Alt dudağım 10 dakikada çok ağrıyor.",
        "solution": "Çenenle ısırmayı bırak ve dudağın altına ince sigara kağıdı katlamak yerine seansları 10 dakikalık parçalara böl."
      },
      {
        "reason": "Kalın oktavdan tiz oktava geçerken ses kırılıyor.",
        "solution": "İlk 3 hafta sadece alt (chalumeau) bölgedeki Mi-Do arası rahat seslerde kalıp nefes desteğini güçlendir."
      }
    ]
  },
  "saksafon": {
    "shortDescription": "Pirinç gövdeden yükselen sıcak, enerjik ve güçlü tonla ilk günden müziğin merkezine yerleşirsin. Tuş yerleşiminin sezgisel mantığı sayesinde kısa sürede caz ve pop melodilerine eşlik edersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.85,
      "creativity": 0.9,
      "physical_movement": 0.3,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "Başlangıç Alto Saksafon Seti (Bek, Askı ve Kutu Dahil)",
          "is_mandatory": true,
          "approx_cost": 18500,
          "note": "Alto saksafon hem ağırlık hem de nefes ihtiyacı açısından başlangıç için en dengelisidir."
        },
        {
          "item": "2 Numara Alto Saksafon Kamışı (5'li Paket)",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Yedekli kamış bulundurmak yıpranan kamışı anında değiştirmeyi sağlar."
        },
        {
          "item": "Dolgulu Boyun Askısı",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Enstrümanın ağırlığını boyuna eşit yayarak çalım konforu sağlar."
        },
        {
          "item": "Bek Dişliği ve Gövde Temizleme Bezi",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Beki korur ve gövde içi nemi alır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Boyun ve bek parçasıyla dengeli ton üretme",
      "duration_minutes": 20,
      "materials_needed": "Alto saksafon beki, boyun (neck) parçası, 2 numara kamış.",
      "home_alternative": "Saksafon henüz yoksa bir pipeti dudak kenarlarını toplayarak ağzına al ve yanaklarını şişirmeden 8 saniye kesintisiz üfle.",
      "steps": [
        "Kamışı 1 dakika nemlendirip beke ucu sıfır hizada kalacak şekilde bilezikle sabitle.",
        "Beki boyun parçasının mantarına yarısından biraz fazla geçir.",
        "Alt dudağını alt dişlerinin üzerine hafifçe yatır, üst dişlerini bekin üstüne koy.",
        "Dudak köşelerini bir büzgü ipi gibi ortaya toplayıp sıcak, geniş bir nefes ver.",
        "Çıkan sesin perdesini değiştirmeden 5 saniye boyunca düz tut."
      ],
      "success_criterion": "Boyun ve bekten çatlamayan, kesintisiz ve tok bir orta ton alıyorsun.",
      "expected_outcome": "Saksafonun gövdeye takılmaya hazır net başlangıç tonu.",
      "safety_note": "Gövdeyi kutudan çıkarırken asla üstteki oktav mekanizmasından tutma; alt kalak (bell) kenarından kavra."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bek ve boyun ısınması",
        "goal": "Gevşek ambüşür ile tok ses çıkar.",
        "duration_minutes": 20,
        "activity": "Yalnızca bek ve boyun parçasıyla 5 saniyelik sabit tonlar çalış."
      },
      {
        "day": 2,
        "title": "Gövde kurulumu ve Si-La-Sol",
        "goal": "Askı ayarıyla sol el perdelerini çal.",
        "duration_minutes": 25,
        "activity": "Saksafonu askıya takıp sol elin 1., 2. ve 3. parmağıyla Si, La, Sol notalarını üfle."
      },
      {
        "day": 3,
        "title": "Dil vuruşuyla net başlangıç",
        "goal": "Notaları temiz başlatıp bitir.",
        "duration_minutes": 25,
        "activity": "Si, La ve Sol notalarında nefesi kesmeden dilinle 'du' hecesi vererek ritmik vuruşlar yap."
      },
      {
        "day": 4,
        "title": "Sağ el notaları: Fa, Mi, Re",
        "goal": "İki el tuş koordinasyonunu kur.",
        "duration_minutes": 25,
        "activity": "Sol elde Sol tutulu kalırken sağ el parmaklarını indirip daha sıcak pes seslere in."
      },
      {
        "day": 5,
        "title": "Oktav anahtarını keşfet",
        "goal": "Sol başparmakla üst oktava geç.",
        "duration_minutes": 25,
        "activity": "Sol ve La notalarını oktav tuşuna basılı ve basılı değilken karşılaştır."
      },
      {
        "day": 6,
        "title": "İlk blues/pentatonik motif",
        "goal": "Üç notayla groovy bir kalıp kur.",
        "duration_minutes": 25,
        "activity": "Sol-La-Si veya Mi-Sol-La sesleriyle kısa ritmik bir melodi kalıbı tekrarla."
      },
      {
        "day": 7,
        "title": "Altyapı eşliğinde çalma",
        "goal": "İlk haftanın keyfini bir ritim eşliğinde çıkar.",
        "duration_minutes": 30,
        "activity": "Telefonundan yavaş bir davul ritmi aç ve öğrendiğin notalarla üzerine doğaçlama yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için alto saksafon dersi ilk ses",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+alto+saksafon+dersi+ilk+ses",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner alto saxophone first lesson embouchure",
        "url": "https://www.youtube.com/results?search_query=beginner+alto+saxophone+first+lesson+embouchure",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Enstrümanın ağırlığını boyun askısı yerine başparmaklarla taşımak.",
      "Alt çeneyi sıkarak sesin tizleşmesine ve kamışın boğulmasına yol açmak.",
      "Çalışma bitiminde kamışı bek üzerinde ıslak bırakıp eğilmesine neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Evde çok gürültü çıkıyor diye rahat üfleyemiyorum.",
        "solution": "Kalak kısmını içi giysi dolu bir dolaba doğru çevirip üflemek ses yansımasını yarı yarıya düşürür."
      },
      {
        "reason": "Kalın Do veya Si bemol notaları bir türlü çıkmıyor, titriyor.",
        "solution": "En pes perdeler ilk ayda daha fazla hava desteği ister; önce orta Si-Re arası seslere odaklan."
      },
      {
        "reason": "Enstrümanı kurup temizlemek üşendirici geliyor.",
        "solution": "Odanın güvenli bir köşesinde saksafon standı kullanırsan sadece beki silip kurulu bırakabilirsin."
      }
    ]
  },
  "mizika": {
    "shortDescription": "Cebine sığan küçücük bir gövdeden nefesini hem vererek hem çekerek blues, folk ve film ezgileri çıkarırsın. Pahalı ekipman gerektirmeden ilk günün sonunda akor ve tek nota çalmanın tadını alırsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0,
      "mental_focus": 0.75,
      "creativity": 0.8,
      "physical_movement": 0.15,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "10 Delikli Do (C) Majör Diyatonik Mızıka",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Başlangıç kaynaklarının neredeyse tamamı Do (C) majör mızıka için hazırlanır."
        },
        {
          "item": "Mikrofiber Temizlik Bezi",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Çalım sonrası ağızlığı kurulayıp kutusuna koymak hijyen ve kamış ömrü için şart."
        },
        {
          "item": "Boyun Askısı (Mızıka Tutucu)",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Gitarla birlikte eş zamanlı çalmak istediğinde kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4. delikte temiz tek nota ve tren ritmi",
      "duration_minutes": 15,
      "materials_needed": "10 delikli Do (C) majör diyatonik mızıka.",
      "home_alternative": "Mızıkan henüz gelmediyse işaret ve orta parmağını dudaklarının önüne koyup 'taka-tuka' nefes alma-verme ritmiyle diyafram kontrolü çalış.",
      "steps": [
        "Mızıkayı sol elinin başparmağı altta, işaret parmağı üstte olacak şekilde sayılar yukarı bakarak tut.",
        "Önce 1-2-3 numaralı delikleri birlikte kapsayıp yavaşça nefes al ve vererek tren sesi taklidi yap.",
        "Ardından dudaklarını büzüp mızıkayı hafifçe ağzına derinleştirerek sadece 4 numaralı deliği hedefle.",
        "4 numaralı deliğe sakinçe üfle (Do) ve hemen ardından aynı delikten nefes çek (Re).",
        "Aynı hareketi 4'ten 5'e kaydırıp tekrarlayarak temiz tek sesleri ayırt et."
      ],
      "success_criterion": "Yan delikler karışmadan 4. delikten üfleyerek ve çekerek net iki ayrı nota çıkarabiliyorsun.",
      "expected_outcome": "Bir yanda ritmik tren akoru, diğer yanda temiz ve parlak tekli Do-Re-Mi notaları.",
      "safety_note": "Çok sert üflemek veya çekmek içindeki ince metal lamelleri (kamışları) bozar; her zaman konuşma şiddetinde nefes kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tren ritmi ve nefes dengesi",
        "goal": "İlk 3 delikte nefes ver-çek kontrolü kur.",
        "duration_minutes": 15,
        "activity": "1-2-3 deliklerinde 'çuf-çuf' ritmiyle diyaframdan sakin nefes alıp ver."
      },
      {
        "day": 2,
        "title": "Tek nota avı (4. delik)",
        "goal": "Tek deliği izole etmeyi başar.",
        "duration_minutes": 15,
        "activity": "Dudak büzme tekniğiyle 4. delikte üfleme ve çekme notalarını netleştir."
      },
      {
        "day": 3,
        "title": "Orta oktav gamı (4-7 arası)",
        "goal": "4, 5, 6 ve 7. deliklerde tam Do majör dizisini çal.",
        "duration_minutes": 15,
        "activity": "4Ü-4Ç-5Ü-5Ç-6Ü-6Ç-7Ç-7Ü sırasıyla (7. delikte çek-üfle ters döner) diziyi inip çık."
      },
      {
        "day": 4,
        "title": "El efekti (wah-wah)",
        "goal": "Sağ elle ses rengini değiştir.",
        "duration_minutes": 15,
        "activity": "Sağ elini sol elinin üzerine kapatıp açarak çaldığın akora sıcak bir titreşim kat."
      },
      {
        "day": 5,
        "title": "Basit halk melodisi",
        "goal": "4-6 delikleri arasında şarkı çal.",
        "duration_minutes": 20,
        "activity": "Oh Susanna veya Küçük Yıldız gibi 4-6 arası deliklerde kalan bir ezgiyi yavaşça çal."
      },
      {
        "day": 6,
        "title": "Blues ritmi ve kaydırma",
        "goal": "1-4 arası akorlarda ritim yakala.",
        "duration_minutes": 15,
        "activity": "Nefes çekişine odaklanan basit bir blues akor yürüyüşünü 60 BPM'de tekrarla."
      },
      {
        "day": 7,
        "title": "Mini cep konseri",
        "goal": "Öğrendiğin melodi ve ritmi birleştir.",
        "duration_minutes": 20,
        "activity": "Tren ritmiyle başlayıp öğrendiğin kısa melodiyi temiz tek notalarla tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için mızıka dersi tek nota",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+m%C4%B1z%C4%B1ka+dersi+tek+nota",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner harmonica single notes lesson",
        "url": "https://www.youtube.com/results?search_query=beginner+harmonica+single+notes+lesson",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yemek yedikten hemen sonra mızıka çalıp delikleri tıkamak.",
      "Tek nota için dudakları aşırı sıkıp mızıkayı ağzın ucunda tutmak.",
      "2. delikten nefes çekerken zorlanıp mızıkayı bozuk sanmak (açık boğaz tekniği gerekir)."
    ],
    "quit_reasons": [
      {
        "reason": "2. deliği çekerken hiç temiz ses alamıyorum.",
        "solution": "Boğazını esniyor gibi genişletip nefesi dudakla emmek yerine doğrudan ciğerden sakin çek."
      },
      {
        "reason": "Hep birden fazla delikten ses geliyor.",
        "solution": "Mızıkayı hafifçe aşağı eğerek üst dudağını kapağa daha derinden yaslamak açıklığı otomatik daraltır."
      },
      {
        "reason": "Çalarken nefesim ya çok birikiyor ya bitiyor.",
        "solution": "Burundan fazlalık havayı eş zamanlı bırakıp almayı öğrenmek nefes dengesini çözer."
      }
    ]
  },
  "davul": {
    "shortDescription": "Bagetlerin sekmesini bileğinde hissederek bir şarkının nabzını ve temel ritmini bizzat sen belirlersin. Evde sessiz bir çalışma pediyle başlayıp el-ayak koordinasyonunu oyun gibi geliştirebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.7,
      "physical_movement": 0.7,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "12 İnç Çift Yüzeyli Davul Çalışma Pedi",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Apartman içinde sessizce gerçek trampet sekmesi hissiyle çalışmanı sağlar."
        },
        {
          "item": "5A Ahşap Baget Çifti",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Orta ağırlık ve kalınlığıyla başlangıç için en dengeli standart ölçüdür."
        },
        {
          "item": "Çalışma Pedi Sehpası",
          "is_mandatory": false,
          "approx_cost": 900,
          "note": "Pedi masa veya kucağa koymak yerine ayakta/taburede gerçek davul açısıyla çalışmak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Temel sekme vuruşu ve Paradiddle (RLRR LRLL) kalıbı",
      "duration_minutes": 20,
      "materials_needed": "Davul çalışma pedi, bir çift 5A baget ve telefon metronomu.",
      "home_alternative": "Pedin yoksa iki kalın dergi veya sert bir yastık üzerinde (yastıkta bilek çalışır) el sıralamasını kurabilirsin.",
      "steps": [
        "Sandalyede dik otur ve pedi göbek hizanın biraz altına, dirseklerin rahat büküleceği yere koy.",
        "Bagetleri arka üçte birlik denge noktasından tutup uçlarını pedin üzerinde geniş bir 'V' yapacak şekilde yaklaştır.",
        "60 BPM metronom eşliğinde her vuruşta bir kez Sağ-Sol-Sağ-Sol (Single Stroke) çal.",
        "Ardından her iki elle ikişer kez Sağ-Sağ-Sol-Sol (Double Stroke) vuruşunu dene.",
        "Son olarak Sağ-Sol-Sağ-Sağ ve Sol-Sağ-Sol-Sol (Paradiddle) kalıbını yavaşça 1 dakika kesintisiz tekrarla."
      ],
      "success_criterion": "Metronom tiklerini kaçırmadan el sıralamasını eşit ses yüksekliğiyle sürdürebiliyorsun.",
      "expected_outcome": "Akıcı, simetrik ve bilekten gelen temiz bir ritim düzeni.",
      "safety_note": "Bagetleri aşırı sıkı kavrarsan bilek ve ön kolda ağrı olur; vuruş anında parmaklarının geri sekmesine müsaade et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Denge noktası ve sekme",
        "goal": "Bageti sıkmadan sektirmeyi öğren.",
        "duration_minutes": 20,
        "activity": "Sadece tek elle başlayarak bageti pedin üzerine bırakıp kaç kez serbestçe sektiğini say."
      },
      {
        "day": 2,
        "title": "Tekli vuruş (Single Stroke)",
        "goal": "Sağ-Sol eşitliğini 60-70 BPM'de kur.",
        "duration_minutes": 20,
        "activity": "Metronom eşliğinde her vuruşta sağ ve sol eli nöbetleşe eşit yükseklikten indir."
      },
      {
        "day": 3,
        "title": "İkili vuruş (Double Stroke)",
        "goal": "Sekmeden yararlanarak çift vuruş yap.",
        "duration_minutes": 25,
        "activity": "Sağ-Sağ-Sol-Sol vuruşlarında ikinci vuruşu parmakların küçük itişiyle tamamla."
      },
      {
        "day": 4,
        "title": "Ayak ekleme (Hayali Kick)",
        "goal": "El ve ayak ayrımını başlat.",
        "duration_minutes": 25,
        "activity": "Eller pedde 8'lik çalarken sağ ayağınla 1. ve 3. vuruşlarda yere bas."
      },
      {
        "day": 5,
        "title": "Temel Rock ritmi (Gölge davul)",
        "goal": "Klasik 4/4 rock/pop ritmini simüle et.",
        "duration_minutes": 25,
        "activity": "Sağ el sağ bacakta veya pedin kenarında sabit vuruş tutarken sol el 2 ve 4'te trampet, sağ ayak 1 ve 3'te bas vursun."
      },
      {
        "day": 6,
        "title": "Paradiddle ve aksanlar",
        "goal": "Vurgulu ve vurgusuz vuruşları ayır.",
        "duration_minutes": 25,
        "activity": "RLRR LRLL kalıbında sadece her dörtlünün ilk vuruşunu daha yüksekten ve güçlü çal."
      },
      {
        "day": 7,
        "title": "Sevdiğin şarkıya eşlik",
        "goal": "Gerçek bir müzik parçasında tempo tut.",
        "duration_minutes": 25,
        "activity": "Orta tempolu sevdiğin bir pop veya rock şarkısını açıp öğrendiğin temel ritimle baştan sona eşlik et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için davul bateri dersi baget tutuşu",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+davul+bateri+dersi+baget+tutu%C5%9Fu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner drums practice pad rudiments lesson",
        "url": "https://www.youtube.com/results?search_query=beginner+drums+practice+pad+rudiments+lesson",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bagetleri beyzbol sopası gibi bütün avuçla sıkmak.",
      "Yavaş tempoda sabretmeden hemen hızlanmaya çalışıp ritmi kaydırmak.",
      "Gövdeyi sert tutup bilek yerine omuzdan vurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Evde akustik veya elektronik davulum yok, sıkıcı olur sanıyorum.",
        "solution": "Profesyonel davulcular bile tekniklerinin çoğunu tek bir çalışma pedinde geliştirir; şarkılara pedle eşlik etmek de çok keyiflidir."
      },
      {
        "reason": "El ve ayaklarım birbirine dolanıyor.",
        "solution": "Metronomu 50 BPM gibi çok yavaş bir hıza düşürüp önce sadece el + tek ayak eşleşmesini 3 dakika tekrarla."
      },
      {
        "reason": "Sol elim sağ elime göre çok hantal kalıyor.",
        "solution": "Her egzersizi zayıf elinle başlatmak birkaç hafta içinde iki el arasındaki farkı hızla kapatır."
      }
    ]
  },
  "darbuka": {
    "shortDescription": "Derin 'düm' ve keskin 'tek' vuruşlarını ellerinle harmanlayarak saniyeler içinde kıpır kıpır bir ritim kurarsın. Enstrüman gerektiren hobiler arasında öğrenme eşiği en hızlı ve arkadaş ortamlarında en neşeli olanlardan biridir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.75,
      "creativity": 0.75,
      "physical_movement": 0.55,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Alüminyum Döküm Film Derili Darbuka",
          "is_mandatory": true,
          "approx_cost": 1450,
          "note": "Sentetik film deri nemden etkilenmez ve yeni başlayanlar için en net tek-düm sesini verir."
        },
        {
          "item": "Akort Alyan Anahtarı",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Deri gerginliğini tüm vidalarda eşit ayarlamak için kullanılır."
        },
        {
          "item": "Yumuşak Taşıma Çantası",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Dışarı veya toplu çalışmalara götürürken deriyi çizilmekten korur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Düm-Tek-Tek-Düm-Tek (Maksüm / Çiftetelli) temel usulü",
      "duration_minutes": 15,
      "materials_needed": "Darbuka ve kolsuz bir sandalye.",
      "home_alternative": "Darbukan yoksa bir tencereyi dizinin arasına koyup ortasına ve kenarına vurarak vuruş bölgelerini çalışabilirsin.",
      "steps": [
        "Darbukanın geniş deri kısmını öne gelecek şekilde sol bacağına yatır ve sol kolunla gövdeyi sabitle.",
        "Sağ elinin parmaklarını birleştirip derinin tam ortasına vurarak hemen çek (Düm).",
        "Sağ elin yüzük ve orta parmağıyla derinin en sağ üst kenarına keskin bir vuruş yap (Tek).",
        "Sol elin yüzük parmağıyla derinin sol üst kenarına hafif karşılık ver (Ka).",
        "'Düm - Tek - Ka - Düm - Tek' hecelerini sesli söyleyerek döngüyü yavaşça tekrarla."
      ],
      "success_criterion": "Orta kısımdaki kalın 'düm' ile kenardaki ince 'tek' sesleri birbirinden açıkça ayrılıyor.",
      "expected_outcome": "Anında eşlik edilebilir, canlı bir Orta Doğu ve Anadolu ritim döngüsü.",
      "safety_note": "Saat, yüzük ve bileziklerini mutlaka çıkar; hem deri yırtılabilir hem de parmakların incinebilir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düm ve Tek ses ayrımı",
        "goal": "Temiz bas ve tiz tonları bul.",
        "duration_minutes": 15,
        "activity": "Sağ elle 10 kez düm, 10 kez tek vurarak vuruş sonrası eli hemen geri çekme refleksi kazan."
      },
      {
        "day": 2,
        "title": "Sol eli oyuna katma (Ka)",
        "goal": "Zayıf eli denge sesine alıştır.",
        "duration_minutes": 15,
        "activity": "Sağla Tek, solla Ka vuruşlarını nöbetleşe yaparak iki el arasındaki ses farkını azalt."
      },
      {
        "day": 3,
        "title": "Dört zamanlı Maksüm ritmi",
        "goal": "En yaygın ritim kalıbını oturt.",
        "duration_minutes": 20,
        "activity": "Düm-Tek-Tek-Düm-Tek kalıbını yavaş tempoda 3 dakika kesintisiz çal."
      },
      {
        "day": 4,
        "title": "Dokuz sekizlik Roman / Aksak girişi",
        "goal": "2+2+2+3 aksak sayımı hisset.",
        "duration_minutes": 20,
        "activity": "1-2, 1-2, 1-2, 1-2-3 şeklinde sayarak 'Düm-Tek-Düm-Tek-Tek' aksak ritmini dene."
      },
      {
        "day": 5,
        "title": "Parmak açma (Split Finger) denemesi",
        "goal": "İki parmakla hızlı çift vuruş yap.",
        "duration_minutes": 20,
        "activity": "Sağ işaret ve yüzük parmağını sırayla indirip Tek-Ka hızını artır."
      },
      {
        "day": 6,
        "title": "Ritim içinde süsleme ve tokat (Slap)",
        "goal": "Vurgu noktalarına kapalı slap sesi ekle.",
        "duration_minutes": 15,
        "activity": "Avuç içini derinin ortasına kapatarak keskin bir 'pak' (slap) vuruşu yapmayı dene."
      },
      {
        "day": 7,
        "title": "Şarkı eşliğinde şenlik",
        "goal": "Gerçek bir parçaya ritim tut.",
        "duration_minutes": 20,
        "activity": "Sevdiğin hareketli bir halk müziği veya pop parçasını açıp öğrendiğin ritimle baştan sona eşlik et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için darbuka dersi düm tek",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+darbuka+dersi+d%C3%BCm+tek",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner darbuka doumbek basic strokes lesson",
        "url": "https://www.youtube.com/results?search_query=beginner+darbuka+doumbek+basic+strokes+lesson",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yüzük veya saat takılıyken çalıp metal kasnağa çarpmak.",
      "Düm vurduktan sonra eli deride bekletip rezonansı boğmak.",
      "Darbukanın alt açıklığını bacakla tamamen kapatıp bas sesin çıkmasını engellemek."
    ],
    "quit_reasons": [
      {
        "reason": "Sol elimle vurduğum 'ka' sesi çok cılız çıkıyor.",
        "solution": "Sol eli sağ kolunu gövdeye sabitlerken çok kasma; bileğini gevşek tutmak sol parmakların sesini bir haftada güçlendirir."
      },
      {
        "reason": "Hızlanınca ritim bozuluyor.",
        "solution": "Önce yavaş tempoda heceleri ağızla sayarak elin ezberlemesini bekle, hız kendiliğinden gelecektir."
      },
      {
        "reason": "Komşular sesten rahatsız olur diye çekiniyorum.",
        "solution": "Alt ağzın içine hafif bir tişört veya havlu koyarsan ses seviyesi televizyon sesi kadar azalır."
      }
    ]
  },
  "kalimba": {
    "shortDescription": "Avucuna sığan ahşap bir kutunun üzerindeki metal tuşlara başparmaklarınla dokunarak müzik kutusunu andıran huzurlu ezgiler yaratırsın. Akort bozulsa bile nota mantığı o kadar sadedir ki ilk 15 dakikada tanıdık bir melodi çalabilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.7,
      "creativity": 0.75,
      "physical_movement": 0.1,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.95,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "17 Tuşlu Oyuk Ahşap Kalimba (Akort Çekici Dahil)",
          "is_mandatory": true,
          "approx_cost": 680,
          "note": "Ses delikli oyuk gövdeler daha tok yankı verir ve tremolo efekti yapmayı kolaylaştırır."
        },
        {
          "item": "Tuş Nota Etiketleri (Sayı ve Harf)",
          "is_mandatory": true,
          "approx_cost": 40,
          "note": "Genellikle kutudan çıkar; tuşları hızlı tanımayı sağlar."
        },
        {
          "item": "Silikon Başparmak Koruyucu",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Tırnakların çok kısaysa parmak ucunun acımasını engeller."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Zikzak gam yürüyüşü ve ilk 3 tuşlu akor süpürmesi",
      "duration_minutes": 15,
      "materials_needed": "17 tuşlu Do majör kalimba ve akort uygulaması.",
      "home_alternative": "Kalimba gelene kadar telefonuna ücretsiz bir kalimba simülatörü indirerek zikzak tuş dizilimini gözünle öğren.",
      "steps": [
        "Kalimbayı iki elinle yanlardan tut ve işaret parmaklarını arka gövdeye yasla.",
        "Sağ başparmağınla ortadaki en uzun '1' (Do) tuşunun ucuna dokunup aşağı kaydır.",
        "Sol başparmağınla hemen solundaki '2' (Re) tuşunu çal, ardından sağla sağdaki '3' (Mi) tuşunu çal.",
        "Sağ-sol sırasıyla 1'den 8'e (birinci oktav Do'dan üst Do'ya) kadar zikzak yürüyüşü tamamla.",
        "Tek seferde başparmağını yan yana üç tuşun (1-3-5) üzerinden hızlıca kaydırarak bir akor süpür."
      ],
      "success_criterion": "Yan tuşlara çarpmadan 1-8 arası notaları zikzak düzende pürüzsüz çalabiliyorsun.",
      "expected_outcome": "Müzik kutusu berraklığında sakin ve uyumlu bir melodi akışı.",
      "safety_note": "Başparmak tırnak kenarlarında acı hissedersen 10 dakika ara ver; tuşlara güç uygulamak yerine tırnak ucuyla hafifçe dokun."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Akort kontrolü ve zikzak gam",
        "goal": "Tuş düzenini ve zikzak yürüyüşü kavra.",
        "duration_minutes": 15,
        "activity": "Akort çekiciyle tuşları kontrol et ve 1'den 8'e kadar yavaşça inip çık."
      },
      {
        "day": 2,
        "title": "İki tuşlu akor dokunuşu",
        "goal": "Melodiye derinlik kat.",
        "duration_minutes": 15,
        "activity": "Yan yana duran 1-3 ve 2-4 tuşlarını tek başparmak hareketiyle birlikte kaydırarak çal."
      },
      {
        "day": 3,
        "title": "Basit sayı tabı okuma",
        "goal": "Rakamlı notalardan ilk ezgiyi çıkar.",
        "duration_minutes": 15,
        "activity": "1-1-5-5-6-6-5 (Küçük Yıldız) sayı dizisini bakmadan çalmayı dene."
      },
      {
        "day": 4,
        "title": "Wah-wah yankı efekti",
        "goal": "Arka ses deliklerini kullan.",
        "duration_minutes": 15,
        "activity": "Uzun bir akor çaldıktan sonra arka iki deliği orta parmaklarınla açıp kapatarak dalgalı yankı oluştur."
      },
      {
        "day": 5,
        "title": "İki elin uyumu (Melodi + Bas)",
        "goal": "Sağ elle melodi, sol elle eşlik kur.",
        "duration_minutes": 15,
        "activity": "Sağda 5-6-5 çalarken solla aynı anda 1 tuşunu basarak iki sesli basit bir uyum yarat."
      },
      {
        "day": 6,
        "title": "Favori film veya ninni ezgisi",
        "goal": "Tanıdık bir şarkıyı tamamla.",
        "duration_minutes": 20,
        "activity": "İnternetten basit rakamlı kalimba tabı seçip şarkının bir kıtasını hatasız çalış."
      },
      {
        "day": 7,
        "title": "Akşam doğaçlaması",
        "goal": "Kural olmadan özgürce tınlat.",
        "duration_minutes": 15,
        "activity": "Kalimba Do majörde olduğu için yanlış nota yoktur; gözlerini kapatıp rastgele tuşlarla sakin bir doğaçlama yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için kalimba nasıl çalınır kolay şarkılar",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+kalimba+nas%C4%B1l+%C3%A7al%C4%B1n%C4%B1r+kolay+%C5%9Fark%C4%B1lar",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner kalimba tutorial easy songs tabs",
        "url": "https://www.youtube.com/results?search_query=beginner+kalimba+tutorial+easy+songs+tabs",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Parmakların etli kısmıyla aşağı bastırıp donuk ses çıkarmak (tırnak ucu kullanılmalı).",
      "En uçtaki yüksek tiz tuşları çalarken tını çıkmadığını sanıp sert basmak.",
      "Tuşları akort ederken çekici yan açıyla vurup tuşu yana kaydırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Bazı tiz tuşlar hiç tınlamıyor gibi çok kısa ses veriyor.",
        "solution": "En uçtaki çok kısa tuşlar yapı gereği az yankılanır; önce orta bölgedeki 1-10 arası tuşları kullanan şarkıları seç."
      },
      {
        "reason": "Zikzak tuş dizilimi gözümü yoruyor.",
        "solution": "İki gün içinde kas hafızan sağ-sol ayrımını otomatik yapar; rakamlı tablarla başla."
      },
      {
        "reason": "Çalacak yeni şarkı bulamıyorum.",
        "solution": "Herhangi bir şarkının Do majör akorlarını veya basit piyano notalarını rakamlara (1=Do, 2=Re...) çevirerek çalabilirsin."
      }
    ]
  },
  "tavla": {
    "shortDescription": "Zarların şansını olasılık matematiği ve risk yönetimiyle dengeleyen dünyanın en köklü strateji oyunlarından birinde ustalaşabilirsin. Kapı alma, kırma ve mars stratejilerini kavradıkça her zar atışında onlarca olasılığı hızla tartan keskin bir zihin kazanırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.9,
      "creativity": 0.45,
      "physical_movement": 0.05,
      "discovery_curation": 0.4,
      "digital_making": 0.0,
      "relaxation": 0.5,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ahşap standart tavla takımı (30 pul ve 2 zar dahil)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Mıknatıslı kilit ve pürüzsüz oyun zemini oyun konforunu artırır."
        },
        {
          "item": "Vido (katlama) küpü ve deri zar fincanı",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Turnuva kuralları ve adil zar atışı için ileride ekleyebilirsin."
        },
        {
          "item": "Açılış hamleleri ve pip sayma cep defteri",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Klasik açılışları ve kritik zar pozisyonlarını not etmek için yararlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Açılış Zarları ve Temel Kapı Alma Tek Kişilik Simülasyonu",
      "duration_minutes": 20,
      "materials_needed": "Tavla takımı (pullar ve 2 zar)",
      "home_alternative": "Yanında tavla takımı yoksa kâğıda 24 üçgen çizip bozuk paralarla açılış ve pip sayma alıştırması yapabilirsin.",
      "steps": [
        "Pulları klasik dizilime (2-5-3-5 kuralıyla karşılıklı) yerleştir.",
        "Zarları at ve ilk çıkan zarı en verimli kapıyı (özellikle 5. ve 7. haneleri) almak veya bir taşı güvenli kaçırmak için oynat.",
        "Karşı taraf için de en mantıklı savunma ya da kırma hamlesini oynayarak ilk 5 turu iki taraflı yürüt.",
        "5. turun sonunda her iki tarafın da kalan toplam adım sayısını (pip count) hesaplayıp kimin yarışta önde olduğunu gör.",
        "Rakip evindeki son iki pulu güvenli biçimde çıkarana kadar blokaj (prime) kurmaya çalış."
      ],
      "success_criterion": "İlk 5 turda tek başına açık bırakmadan en az iki stratejik kapı kurabilmek ve pip farkını doğru sayabilmek.",
      "expected_outcome": "Rastgele zar oynamak yerine kapı önceliği ve yarış matematiğini uygulayabildiğin ilk analiz seansı.",
      "safety_note": "Özel bir tehlikesi yok; sadece zar atarken oyun tahtası dışındaki eşyalara çarpmamaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "36 Zar Olasılığı ve Açılışlar",
        "goal": "21 farklı ilk zar kombinasyonunun en iyi hamlesini öğrenmek",
        "duration_minutes": 25,
        "activity": "3-1, 4-2, 6-1, 5-3 ve 6-5 açılış zarlarını tahtada kurup neden en güçlü hamle olduklarını incele."
      },
      {
        "day": 2,
        "title": "5. Kapının Önemi (Altın Nokta)",
        "goal": "Rakibin kaçışını tıkayan kilit noktayı savunmak",
        "duration_minutes": 25,
        "activity": "Kendi evindeki 5. noktayı ve rakibin 5. noktasını (altın kapı) ele geçirme senaryoları çalış."
      },
      {
        "day": 3,
        "title": "Pip Sayma ve Yarış Kararı",
        "goal": "Ne zaman koşacağını ne zaman blokaj kuracağını bilmek",
        "duration_minutes": 25,
        "activity": "Tahtadaki 3 farklı rastgele pozisyonun toplam adım sayısını (pip) hızlıca sayma alıştırması yap."
      },
      {
        "day": 4,
        "title": "6'lı Kapı (Prime) Kurma",
        "goal": "Rakibin gerideki taşlarını hapseden geçilmez duvar örmek",
        "duration_minutes": 30,
        "activity": "Arka arkaya 4, 5 ve 6 kapıyı kapatıp rakibin 6 atsa bile kaçamadığı pozisyonu dene."
      },
      {
        "day": 5,
        "title": "Hesaplı Risk ve Kırma",
        "goal": "Hangi durumda açık bırakıp rakibi kırmanın kârlı olduğunu görmek",
        "duration_minutes": 25,
        "activity": "Kırılma ihtimali 11/36 ve altı olan riskli ama kazançlı hamleleri uygula."
      },
      {
        "day": 6,
        "title": "Toplama (Bear-off) Matematiği",
        "goal": "Taş toplarken kırılmadan ve en az zarla bitirmek",
        "duration_minutes": 25,
        "activity": "İçeride rakip taşı varken güvenli toplama düzeni kurmayı çalış."
      },
      {
        "day": 7,
        "title": "5 Puanlık Tam Maç ve Analiz",
        "goal": "Öğrenilen tüm stratejileri gerçek bir rakibe karşı uygulamak",
        "duration_minutes": 40,
        "activity": "Bir arkadaşınla 5 sayılık tam bir tavla maçı yap ve kritik bir hamleyi oyun sonrası tartış."
      }
    ],
    "learning_resources": [
      {
        "title": "Tavla stratejileri ve açılış hamleleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=tavla%20stratejileri%20a%C3%A7%C4%B1l%C4%B1%C5%9F%20hamleleri%20olas%C4%B1l%C4%B1k",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Backgammon strategy opening moves and pip count (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=backgammon%20strategy%20opening%20moves%20pip%20count",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her turda mutlaka açık kapatmaya çalışıp geleceğe yönelik güçlü kapılar kurma şansını kaçırmak.",
      "Arkadaki iki taşı (runner) rakip blokaj kurmadan önce dışarı kaçırmayı ihmal etmek.",
      "Yarışta gerideyken dahi bütün kapıları bozup sadece öndeki taşları toplamaya koşmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kötü zarlar geldiğinde stratejinin bir anlamı kalmadığını hissetmek.",
        "solution": "Tek el yerine 5 veya 7 sayılık maçlar oyna; seri uzadıkça zar şansı eşitlenir ve strateji öne çıkar."
      },
      {
        "reason": "Aynı seviyede veya yakınlarda oynayacak rakip bulamamak.",
        "solution": "Kendi kendine iki taraflı kritik pozisyon analizi yaparak veya yerel kahve/kültür kulüplerine katılarak pratik yap."
      },
      {
        "reason": "Hızlı pip saymanın başta kafa karıştırıcı gelmesi.",
        "solution": "Her taşı tek tek saymak yerine başlangıç diziliminin 167 pip olduğunu bilip büyük sıçramaları toplayarak ilerle."
      }
    ]
  },
  "turk-mangalasi": {
    "shortDescription": "Zar veya şans faktörü olmadan tamamen taş sayma, öngörü ve hamle zincirleme üzerine kurulu köklü zekâ oyunu Türk mangalasını öğrenebilirsin. Rakibin hamlesini kilitleyip hazineni doldururken hem hızlı aritmetik hem de derin strateji becerin gelişir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.9,
      "creativity": 0.5,
      "physical_movement": 0.05,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ahşap Türk mangalası tahtası (12 kuyu + 2 hazine) ve 48 taş",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Taşların ele oturan cam, ahşap veya doğal taş olması oyun hissini güzelleştirir."
        },
        {
          "item": "Açılış ve oyun sonu kombinasyon not defteri",
          "is_mandatory": false,
          "approx_cost": 70,
          "note": "Kuyu numaralarıyla (1–6) zincir hamleleri kaydetmek için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İlk Türk Mangalası Zincir Açılış ve Çift Yapma Turu",
      "duration_minutes": 15,
      "materials_needed": "Türk mangalası tahtası ve 48 taş",
      "home_alternative": "Tahtan yoksa 12'li yumurta kartonunun iki yanına iki kâse koyarak 48 adet nohut veya fasulye ile birebir aynı oyunu oynayabilirsin.",
      "steps": [
        "12 küçük kuyunun her birine 4'er taş koy; sağındaki büyük çukur senin hazinen, solundaki rakibin hazinesi olsun.",
        "İlk hamle olarak hazinenden 4 adım uzaktaki (soldan 3.) kuyudaki 4 taşı al; 1 tanesini aynı kuyuya bırakıp sağa doğru diğer üçünü dağıt.",
        "Son taş doğrudan kendi hazinene düştüğü için tekrar oynama hakkı kazan ve şimdi sağdan 1. veya 2. kuyudaki taşları dağıt.",
        "Rakibin bölgesindeki tek sayılı (örneğin 3 veya 5 taşlı) bir kuyuya son taşını getirip sayıyı çift (4 veya 6) yaparsan o kuyudaki tüm taşları hazinene topla.",
        "Kendi kuyundaki tek taşlardan birini hemen sağındaki boş bir kuyuya atarak 'boş kuyu yakalama' kuralını test et."
      ],
      "success_criterion": "İlk turda hazineye düşen ekstra hamle kuralını kesintisiz zincirlemek ve çift yapma kuralını hatasız uygulamak.",
      "expected_outcome": "Dört temel kuralı eksiksiz uyguladığın tempolu bir başlangıç oyunu.",
      "safety_note": "Özel bir tehlikesi yok; küçük cam veya ahşap taşları küçük çocukların erişemeyeceği yerde muhafaza et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört Temel Kural",
        "goal": "Dağıtım yönünü, kendi kuyusuna taş bırakmayı ve tek taş taşımayı oturtmak",
        "duration_minutes": 15,
        "activity": "Kendi kendine iki taraflı 3 dakikalık kısa turlar oynayarak dağıtım mekaniğini hızlandır."
      },
      {
        "day": 2,
        "title": "Hazine Zincirleme Açılışları",
        "goal": "İlk turda arka arkaya 2–3 kez oynayıp üstünlük kurmak",
        "duration_minutes": 20,
        "activity": "Soldan 3. kuyudan başlayan klasik açılış zincirini ve varyasyonlarını dene."
      },
      {
        "day": 3,
        "title": "Çift Yaparak Toplama Avı",
        "goal": "Rakibin tek sayılı kuyularını önceden hesaplayıp yakalamak",
        "duration_minutes": 20,
        "activity": "Her hamle öncesi rakip kuyulardaki taşları zihninden sayarak çiftlenebilecek hedefleri işaretle."
      },
      {
        "day": 4,
        "title": "Boş Kuyu Tuzağı",
        "goal": "Kendi boş kuyuna son taşı düşürüp karşı kuyudaki yığını almak",
        "duration_minutes": 20,
        "activity": "Büyük taş yığını biriken rakip kuyunun karşısındaki kendi kuyunu boşaltma planı kur."
      },
      {
        "day": 5,
        "title": "Savunma: Tek Sayıdan Kaçış",
        "goal": "Rakibin çiftleme hamlesini bozmak için kuyuları dengelemek",
        "duration_minutes": 20,
        "activity": "Tehdit altındaki 3 veya 5 taşlı kuyularını dağıtarak rakibin puan almasını engelle."
      },
      {
        "day": 6,
        "title": "Oyun Sonu Kuralı ve Temizlik",
        "goal": "Son hamleyle tüm kalan taşları kazanma kuralını lehine çevirmek",
        "duration_minutes": 20,
        "activity": "Oyun sonuna yaklaşırken kuyularını en son boşaltan taraf olmak için hamle biriktir."
      },
      {
        "day": 7,
        "title": "5 Setlik Turnuva Maçı",
        "goal": "Skor baskısı altında hızlı sayma ve taktik kurmak",
        "duration_minutes": 25,
        "activity": "Bir rakiple 5 setlik tam mangala maçı oyna (kazanan 1, beraberlik 0.5 puan)."
      }
    ],
    "learning_resources": [
      {
        "title": "Türk mangalası kuralları ve kazanma taktikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=t%C3%BCrk%20mangalas%C4%B1%20kurallar%C4%B1%20kazanma%20taktikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Turkish Mangala game rules and strategy (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=turkish%20mangala%20board%20game%20rules%20strategy",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Birden fazla taş alınan ilk kuyuda 1 taş bırakmayı unutup hepsini bir sonraki kuyudan dağıtmaya başlamak.",
      "Sadece kendi hazinene taş düşürmeye odaklanıp rakip kuyudaki büyük yığınları yakalamayı kaçırmak.",
      "Oyun sonunda kuyularını erkenden bitirip rakibin sahasındaki 10–15 taşı bedavaya rakibe kazandırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Açılış hamlelerini bilen rakiplere karşı sürekli aynı şekilde kaybetmek.",
        "solution": "İlk 3 hamlede ezbere açılışlara karşı 5. ve 6. kuyuları koruyan karşı savunma dizilimini öğren."
      },
      {
        "reason": "Taşları her seferinde tek tek saymanın yavaş ve yorucu gelmesi.",
        "solution": "Birkaç oyun sonra kuyudaki 4, 5 veya 6 taşı tek bakışta grup olarak tanımaya başlarsın."
      },
      {
        "reason": "Oyunun aşırı hızlı bittiğini düşünüp derinliği az sanmak.",
        "solution": "5 setlik turnuva formatında oynadığında her setin bir satranç açılışı gibi taktik savaşa dönüştüğünü göreceksin."
      }
    ]
  },
  "bric": {
    "shortDescription": "Dört kişi ve iki ortaklık halinde oynanan bu derin kart oyununda, ortağınla sadece deklarasyon diliyle anlaşarak en yüksek puanı toplamaya çalışırsın. Hafıza, olasılık hesabı ve sessiz ekip uyumunu bir araya getiren klasik bir zihin sporudur.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.95,
      "creativity": 0.45,
      "physical_movement": 0.05,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "2 adet standart 52'lik briç iskambil destesi",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Elde tutması kolay ince kesimli desteler eli sırayla dağıtırken hız kazandırır."
        },
        {
          "item": "Kurallar ve skor takibi için cep defteri ile kalem",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Onör puanlarını ve löve hesaplarını başlangıçta yazarak pratik yapabilirsin."
        },
        {
          "item": "4'lü plastik briç bordu ve bidding box seti",
          "is_mandatory": false,
          "approx_cost": 550,
          "note": "Turnuva düzeninde elleri tekrar oynayıp karşılaştırmak istediğinde edinebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "13 Kartlık El Değerleme ve Tek El Löve Planı",
      "duration_minutes": 20,
      "materials_needed": "1 deste iskambil kartı, kağıt ve kalem",
      "home_alternative": "Evdeki herhangi bir 52'lik iskambil destesi ve bir not kağıdı yeterli olur.",
      "steps": [
        "Desteyi karıştırıp masaya dört kişilik gibi 13'er kartlık iki açık el (kuzey ve güney) dağıt.",
        "Her iki elin As=4, Papaz=3, Kız=2, Vale=1 puanlarını toplayıp ortaklık toplam gücünü hesapla.",
        "En uzun ortak rengi koz seçip bu iki elin kaç löve (el) alabileceğini önceden kağıda yaz.",
        "Kalan 26 kartı da yanlara açmadan sıralayıp her turda büyük karttan küçüğe doğru elleri oyna.",
        "Oyun sonunda aldığın löve sayısını başlangıç tahmininle karşılaştır."
      ],
      "success_criterion": "Elindeki puan toplamını doğru hesaplayıp koz sayısını şaşırmadan löve planını tutturmak.",
      "expected_outcome": "Onör puanı hesabını ve iki el arasındaki köprü kurma mantığını kavramış olursun.",
      "safety_note": "Özel bir risk içermez; uzun masalarda boyun ağrısını önlemek için dik oturmaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Onör Puanı ve Renk Sıralaması",
        "goal": "El gücünü saniyeler içinde okuyabilmek",
        "duration_minutes": 20,
        "activity": "Art arda 10 kez 13'lü el dağıt ve her birinin puanını zihinden hesapla."
      },
      {
        "day": 2,
        "title": "Löve Alma ve Koz Mantığı",
        "goal": "Kozun sıradan renge üstünlüğünü kavramak",
        "duration_minutes": 25,
        "activity": "Masaya iki açık el koyup sanzatu ve kozlu oyun arasındaki farkı test et."
      },
      {
        "day": 3,
        "title": "Açış Deklarasyonuna Giriş",
        "goal": "Hangi elle konuşmaya başlanacağını öğrenmek",
        "duration_minutes": 25,
        "activity": "12-14 puan arası dengeli ellerde 1 renk ve 1NT açış senaryolarını çalış."
      },
      {
        "day": 4,
        "title": "Empas (Finesse) Tekniği",
        "goal": "Eksik onörlerin konumunu kullanarak ekstra löve kazanmak",
        "duration_minutes": 25,
        "activity": "Masadaki As-Kız diziliminden valeye doğru oynayarak basit empas pratiği yap."
      },
      {
        "day": 5,
        "title": "Koz Sayma Alıştırması",
        "goal": "Rakipte kaç koz kaldığını takip etmek",
        "duration_minutes": 30,
        "activity": "Küçük bir elde çıkan her kozu yüksek sesle sayıp kalanları tahmin et."
      },
      {
        "day": 6,
        "title": "Ortaklık Yanıtları",
        "goal": "Ortağın açışına 6+ puanla doğru cevap vermek",
        "duration_minutes": 25,
        "activity": "Örnek 8 el senaryosu hazırlayıp uygun destek veya yeni renk yanıtlarını yaz."
      },
      {
        "day": 7,
        "title": "Tam Dörtlü Mini Masa",
        "goal": "Konuşma ve kart oyununu kesintisiz uygulamak",
        "duration_minutes": 35,
        "activity": "Arkadaşlarınla ya da açık ellerle 4 bordluk tam bir briç eli oynayıp skorla."
      }
    ],
    "learning_resources": [
      {
        "title": "Briç nasıl oynanır başlangıç dersleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=bric%20nasil%20oynanir%20baslangic%20dersleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to play bridge for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20play%20bridge%20for%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk günden karmaşık turnuva konvansiyonlarını ezberlemeye çalışıp temel löve oyununu ihmal etmek.",
      "Ortağın verdiği negatif veya sınırlayıcı sinyalleri görmezden gelip tek başına yüksek kontratlara çıkmak.",
      "Rakipteki kozları temizlemeden yan renklerdeki sağlam kartları çekmeye kalkıp çakaya yakalanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Konuşma dilinin ve terimlerin başlangıçta çok yabancı gelmesi.",
        "solution": "İlk ay sadece doğal (natural) sistemin temel puan aralıklarını kullan, ileri konvansiyonları sonraya bırak."
      },
      {
        "reason": "Oyun grubu veya uyumlu ortak bulmakta zorlanmak.",
        "solution": "Yerel briç kulüplerinin başlangıç kurslarına katıl veya arkadaş grubuna mini puanlı alıştırma turları öner."
      },
      {
        "reason": "Hata yapınca ortağa karşı mahcup hissetmek.",
        "solution": "Her yanlış eli bir öğrenme verisi olarak gör; briçte en usta oyuncular bile her gün hata yapar."
      }
    ]
  },
  "turk-damasi": {
    "shortDescription": "Çapraz değil dikey ve yatay ilerleyen taşlarıyla satrançtan tamamen farklı bir geometri sunan geleneksel Türk damasını keşfedebilirsin. Zorunlu taş yeme kuralı sayesinde tek bir hamleyle çoklu taş feda edip rakip dizilişini bir anda çözebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.5,
      "physical_movement": 0.05,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.5,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Ahşap veya katlanır Türk daması takımı (8x8 tahta ve 32 taş)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Taşların 2. ve 3. yatay sıralara rahatça oturduğu net kontrastlı bir tahta seç."
        },
        {
          "item": "Hamle notasyonu için küçük kareli defter",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Klasik dama açmazlarını ve oyun sonu konumlarını kaydetmek istersen faydalı olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Zorunlu Yeme ve Üçlü Zincir Kapanı",
      "duration_minutes": 15,
      "materials_needed": "Dama tahtası ve 16 beyaz, 16 siyah taş",
      "home_alternative": "Satranç tahtası üzerine 16'şar adet bozuk para veya düğme dizerek de kolayca oynayabilirsin.",
      "steps": [
        "Tahtada ilk ve son sıraları boş bırakarak 2. ve 3. sıralara birer set taş diz.",
        "Orta alandan 4 beyaz ve 4 siyah taşı seçip diğerlerini kenara al.",
        "Siyah taşları aralarında birer boş kare kalacak şekilde L biçiminde yerleştir.",
        "Önlerine tek bir beyaz taş feda ederek siyahın zorunlu yeme hamlesini tetikle.",
        "Açılan hatta arkadaki beyaz taşla üç siyah taşı tek turda sırayla topla."
      ],
      "success_criterion": "Çoklu yeme yönü kuralına uyarak en yüksek taş sayısını toplayan hattı doğru seçmek.",
      "expected_outcome": "Türk damasının kalbi olan 'yem verip seri taş toplama' kombo mantığını ilk elde çözersin.",
      "safety_note": "Küçük taşları küçük çocukların ve evcil hayvanların ulaşamayacağı bir kutuda sakla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Diziliş ve Temel Yönler",
        "goal": "Dik hareket ve geri gitmeme kuralına alışmak",
        "duration_minutes": 15,
        "activity": "Taşları standart başlangıç konumuna dizip ilk 5 açılış hamlesini iki taraf için de oyna."
      },
      {
        "day": 2,
        "title": "Çoklu Yeme Önceliği",
        "goal": "En fazla taşı alan yönü zorunlu olarak seçmeyi öğrenmek",
        "duration_minutes": 15,
        "activity": "Tahta üzerinde iki farklı yeme seçeneği üreten 5 küçük konum kur ve doğru seçimi yap."
      },
      {
        "day": 3,
        "title": "Taş Fedası (Yem Verme)",
        "goal": "1 taş verip 2 veya 3 taş alma fikrini kavramak",
        "duration_minutes": 20,
        "activity": "Kendi başına 3 farklı 1'e 3 taş alma tuzağı kurgula."
      },
      {
        "day": 4,
        "title": "Dama Olma ve Yatay Hakimiyet",
        "goal": "Son sıraya ulaşan taşın gücünü etkili kullanmak",
        "duration_minutes": 20,
        "activity": "Tek damaya karşı 3 normal taşla oyun sonu savunması ve saldırısı çalış."
      },
      {
        "day": 5,
        "title": "Kanat Boşaltma Taktikleri",
        "goal": "Kenar sütunlardan sızma yolları açmak",
        "duration_minutes": 15,
        "activity": "A ve H dikeylerini zorlayarak rakip son sıraya sızma denemeleri yap."
      },
      {
        "day": 6,
        "title": "Oyun Sonu Teke Tek Durumlar",
        "goal": "Kalan 2-3 taşla kazanç veya beraberlik planı kurmak",
        "duration_minutes": 20,
        "activity": "2 damaya karşı 1 dama konumunu sıkıştırma manevrasıyla bitir."
      },
      {
        "day": 7,
        "title": "Tam Maç Deneyimi",
        "goal": "Açılıştan oyun sonuna kesintisiz bir parti oynamak",
        "duration_minutes": 20,
        "activity": "Bir arkadaşınla 20 dakikalık tam bir Türk daması maçı yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Türk daması kuralları ve taktikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=turk%20damasi%20kurallari%20ve%20taktikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Turkish draughts rules and combinations (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=turkish%20draughts%20rules%20and%20tactics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çapraz hamle veya çapraz yeme yapmaya çalışarak oyunu uluslararası dama ile karıştırmak.",
      "Rakibin zorunlu yeme tuzağını fark etmeden arka sıradaki koruyucu taşları erken boşaltmak.",
      "Dama olan taşın önündeki boş kareleri hesaplamadan dikkatsizce açık hat bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Peş peşe 4-5 taş kaybedilen tuzakları gördükten sonra oyunu şans işi sanmak.",
        "solution": "Kayıpların neredeyse tamamı hesaplanabilir zincirlerden doğar; her hamlede rakibinin zorunlu yeme ihtimalini kontrol et."
      },
      {
        "reason": "Yakın çevrede Türk daması bilen rakip bulamamak.",
        "solution": "Kuralları 5 dakikada bir arkadaşına veya aile üyenine öğretip başlangıçta elini hafifçe gevşeterek ortak zevk oluştur."
      },
      {
        "reason": "Oyun sonlarında tek kalan taşın kovalama sürecinin uzaması.",
        "solution": "Dama üstünlüğünü kurduktan sonra taşları köşeye sürmek için orta sıraları kapatma yöntemini uygula."
      }
    ]
  },
  "mahjong": {
    "shortDescription": "Özgün sembollerle işlenmiş 144 taşı karıştırıp çekerek uyumlu üçlü ve dörtlü gruplar oluşturduğun bu kadim masa oyunu, taşların sesiyle bile başlı başına bir ritüel sunar. Rakiplerin attığı taşlardan ellerini okumak hem dikkatini hem de öngörünü keskinleştirir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.9,
      "creativity": 0.45,
      "physical_movement": 0.05,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Taşıma çantalı 144 taşlık akrilik Mahjong seti",
          "is_mandatory": true,
          "approx_cost": 1600,
          "note": "Üzerinde Latin rakamları ve harfleri (index) bulunan setler yeni başlayanlar için okumayı çok hızlandırır."
        },
        {
          "item": "Ses emici keçe veya neopren masa örtüsü",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Akrilik taşları masada karıştırırken hem yüzeyi korur hem sesi yumuşatır."
        },
        {
          "item": "Ahşap taş ıstakası (4'lü set)",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Çin usulü taşlar genellikle tek başına dik durur ama ıstaka taş devrilmelerini önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "14 Taşlık Kazanma Eli (4 Set + 1 Çift) Kurma",
      "duration_minutes": 20,
      "materials_needed": "Mahjong taş seti, düz masa",
      "home_alternative": "Setin henüz yoksa okey taşları veya üzerine 1-9 Bambu/Daire/Karakter yazılmış 4 set kağıt kartla da el dizilimini çalışabilirsin.",
      "steps": [
        "Taşların arasından sadece 1-9 arası Bambu, Daire ve Karakter takımlarını çıkarıp yüzüstü karıştır.",
        "Masaya iki taşlık kalınlıkta küçük bir duvar ör ve kendi önüne 13 taş al.",
        "Taşlarını soldan sağa tür ve sayı sırasına göre diz.",
        "Duvardan 1 taş çek, işine yaramayan 1 taşı ortaya atarak 4 adet üçlü (ardışık veya aynı) ve 1 adet çift yapmaya çalış.",
        "14 taşla tam formasyona ulaştığında elleri açıp gruplarını kontrol et."
      ],
      "success_criterion": "4 adet üçlü grup (Chii veya Pong) ve 1 adet aynı çiftten oluşan eksiksiz 14 taşlık bir Mahjong eli kurmak.",
      "expected_outcome": "Oyun akışının temelindeki çek-at döngüsünü ve kazanan el iskeletini tamamen kavramış olursun.",
      "safety_note": "Ağır akrilik taşları sert cam masalara vurmamaya özen göster."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Taş Taksonomisi",
        "goal": "144 taşın tüm takımlarını ve onör taşlarını ezbersiz tanımak",
        "duration_minutes": 25,
        "activity": "Taşları Bambu, Daire, Karakter, Rüzgarlar, Ejderhalar ve Çiçekler olarak 6 gruba ayır."
      },
      {
        "day": 2,
        "title": "Duvar Örme ve Dağıtım Ritüeli",
        "goal": "Taş karıştırma, zar atma ve 13 taş alma düzenini oturtmak",
        "duration_minutes": 25,
        "activity": "Masada 4 kişilik taş duvarını kurup zarla açılacak noktayı belirleme pratiği yap."
      },
      {
        "day": 3,
        "title": "Chii, Pong ve Kong Çağrıları",
        "goal": "Atılan taşlara müdahale kurallarını netleştirmek",
        "duration_minutes": 25,
        "activity": "Hangi taşın kimden ne zaman alınabildiğini gösteren mini bir masa kartı hazırla."
      },
      {
        "day": 4,
        "title": "Tek Kişilik Hızlı El Kurma",
        "goal": "Çek-at karar hızını artırmak",
        "duration_minutes": 25,
        "activity": "Rastgele 13 taş çekip 15 tur içinde kapalı bir kazanan el kurmayı dene."
      },
      {
        "day": 5,
        "title": "Atık Havuzunu Okuma",
        "goal": "Ortaya atılan taşlardan rakiplerin ihtiyacını tahmin etmek",
        "duration_minutes": 30,
        "activity": "Örnek bir atık dizisi oluşturup hangi taşların güvenli atış olduğunu analiz et."
      },
      {
        "day": 6,
        "title": "Temel Puanlama ve Çiçek Taşları",
        "goal": "Basit el değerlemesini uygulamak",
        "duration_minutes": 25,
        "activity": "Sade el, tam takım ve çift puanlama örneklerini kağıt üzerinde hesapla."
      },
      {
        "day": 7,
        "title": "İlk Tam Tur",
        "goal": "Doğu rüzgarı turunu kurallara uygun tamamlamak",
        "duration_minutes": 35,
        "activity": "Arkadaşlarınla ya da 4 el simülasyonuyla eksiksiz bir Mahjong turu oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Mahjong nasıl oynanır rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=mahjong%20nasil%20oynanir%20kurallari",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to play Mahjong for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20play%20mahjong%20for%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her gördüğün taş için 'Pong' çağrısı yapıp elini erkenden açarak esnekliğini ve gizliliğini kaybetmek.",
      "Sağındaki veya karşındaki oyuncunun attığı taşı ardışık seri (Chii) için almaya çalışmak.",
      "Çift sayısını ikiye çıkarıp 4 set + 1 çift yapısını bozacak taşları elde tutmak."
    ],
    "quit_reasons": [
      {
        "reason": "Japon Riichi veya Amerikan Mahjong kurallarının aşırı karmaşık puan tablolarından gözün korkması.",
        "solution": "En sade klasik Çin / Hong Kong başlangıç kurallarıyla başla, puan hesabı olmadan sadece el bitirmeye oyna."
      },
      {
        "reason": "Sürekli dört kişi toplayamamak.",
        "solution": "İki veya üç kişilik basitleştirilmiş kurallarla da gayet akıcı el pratiği yapabilirsin."
      },
      {
        "reason": "Karakter sembollerini okuyamamak.",
        "solution": "Köşesinde rakam yazılı modern setlerden al veya ilk birkaç oyunda 1-9 karakter referans kağıdını yanında tut."
      }
    ]
  },
  "okey": {
    "shortDescription": "Taş sayma, olasılık takibi ve psikolojik blöfü sıcak bir masa sohbetiyle buluşturan okeyde her el yeni bir bulmacaya dönüşür. Sadece şansa değil, yanındakinin ne biriktirdiğini okuyup taş kesme zamanlamana da dayanır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.65,
      "creativity": 0.3,
      "physical_movement": 0.05,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "4 ahşap ıstakalı ve 106 taşlı standart okey takımı",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Büyük ve silinmez baskılı melamin taşlar uzun ömürlü olur."
        },
        {
          "item": "Oyun puanı takip defteri ve kalem",
          "is_mandatory": false,
          "approx_cost": 50,
          "note": "20'den düşmeli veya eşli skor tutarken karışıklığı önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Istaka Çoklu Per Optimizasyonu",
      "duration_minutes": 15,
      "materials_needed": "Okey takımı",
      "home_alternative": "İki deste iskambil kartının aynı yüzlü 1'den 13'e kağıtlarıyla da aynı per kurma mantığını deneyebilirsin.",
      "steps": [
        "106 taştan 1 adet gösterge belirle ve okey taşını tanımla.",
        "Istakana yüzüstü duran havuzdan 15 taş çek ve tüm taşları renk ve sayı sırasına göre diz.",
        "Önce sadece aynı renk ardışık dizileri (seri per) bir araya getirip boşta kalanları say.",
        "Sonra taşları farklı renklerdeki aynı sayılar (grup per) olarak yeniden düzenle.",
        "En az boş taş bırakan dizilimi seçip ortaya en az işlevsel 15. taşı bırak."
      ],
      "success_criterion": "14 taşı en az 3 hazır per ve minimum bağımsız taş kalacak şekilde optimize etmek.",
      "expected_outcome": "Aynı taşa birden fazla per ihtimali görmeyi ve taş kesme önceliğini kurmayı öğrenirsin.",
      "safety_note": "Özel bir tehlikesi yoktur; ıstakaları düşürmemeye dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Taş Dizme ve Gösterge Mantığı",
        "goal": "Gösterge ve okey taşını hatasız belirlemek",
        "duration_minutes": 15,
        "activity": "Farklı gösterge örnekleriyle okey ve sahte okey kullanımını 5 kez kurgula."
      },
      {
        "day": 2,
        "title": "Seri ve Grup Esnekliği",
        "goal": "4 taşlı perleri bölerek yeni kombinasyonlar açmak",
        "duration_minutes": 15,
        "activity": "Istakadaki 14 taşı her defasında 2 farklı per düzenine çevir."
      },
      {
        "day": 3,
        "title": "İkili Beklemeleri Okuma",
        "goal": "Çift taraflı açılan beklemelere öncelik vermek",
        "duration_minutes": 20,
        "activity": "Kısmi perlerin (örneğin 5-6 vs 5-7) geliş ihtimallerini kıyasla."
      },
      {
        "day": 4,
        "title": "Taş Takibi ve Hafıza",
        "goal": "Masadan ikişer kez çıkan taşları not etmek",
        "duration_minutes": 20,
        "activity": "Tek kişilik bir simülasyonda yerdeki taşlara bakıp hangi taşın tükendiğini say."
      },
      {
        "day": 5,
        "title": "Çifte Dönüş Zamanlaması",
        "goal": "Ne zaman çifte gidileceğine karar vermek",
        "duration_minutes": 15,
        "activity": "Rastgele 14'lü eller çekip per mi çift mi daha hızlı biteceğini test et."
      },
      {
        "day": 6,
        "title": "Eşli İletişim ve Blöf",
        "goal": "Taş atışlarıyla karşıtları yanıltmadan bilgi yönetmek",
        "duration_minutes": 20,
        "activity": "Son taşa kalındığında okeyle bitme veya el saklama senaryolarını çalış."
      },
      {
        "day": 7,
        "title": "Tam Masa Oyunu",
        "goal": "Keyifli bir 20'den düşmeli tur oynamak",
        "duration_minutes": 25,
        "activity": "Ailenle veya arkadaşlarınla tam kurallı bir okey partisi yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Okey kuralları ve kazanma taktikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=okey%20nasil%20oynanir%20taktikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to play Okey Rummikub tile game (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20play%20okey%20tile%20game",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gösterge ile okey taşını karıştırıp yanlış taşı jokere dönüştürmek.",
      "Elindeki 12-13 sayılarını sırf renkli büyük taş diye hiç per bağlantısı yokken son ana kadar bekletmek.",
      "Sağındaki oyuncunun yerden çektiği taşlara dikkat etmeyip aynı rengin devamını atmaya devam etmek."
    ],
    "quit_reasons": [
      {
        "reason": "Oyunun tamamen şansa bağlı olduğunu düşünüp strateji geliştirmemek.",
        "solution": "Masadan iki kez çıkan taşları saymaya başladığında kararlarının skoru ne kadar etkilediğini hemen fark edeceksin."
      },
      {
        "reason": "Dört kişi bir araya gelmenin her zaman mümkün olmaması.",
        "solution": "İki veya üç kişilik hızlı turlarla da oynayabilir, taş sayısını biraz azaltarak tempolu oyunlar kurabilirsin."
      },
      {
        "reason": "Skor tartışmaları ve kural farklılıkları.",
        "solution": "Oyuna başlamadan önce elden bitme, okeyle bitme ve gösterge puanlarını masadaki herkesle netleştir."
      }
    ]
  },
  "domino": {
    "shortDescription": "Sadece 28 taştan oluşan bu yalın klasik, rakibin elinde kalan sayıları tahmin etme ve hamle kilitleme sanatıdır. Dakikalar içinde öğrenilse de taş sayımıyla derinleşen, hem ikili hem dörtlü oynanabilen zamansız bir masa oyunudur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.75,
      "creativity": 0.35,
      "physical_movement": 0.05,
      "discovery_curation": 0.25,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Çift altılı (Double-6) 28 taşlı domino seti",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Ortasında pirinç pim (spinner) bulunan setler taşların kolay dönmesini sağlar ve yüzleri çizilmez."
        },
        {
          "item": "Puan hesaplama kağıdı ve kalem",
          "is_mandatory": false,
          "approx_cost": 40,
          "note": "Beşin katları (All Fives) veya 100 puanlık blok domino oynarken skor takibi için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "7 Taşla Sayı Kontrolü ve Kilit Kurma",
      "duration_minutes": 15,
      "materials_needed": "28'lik Double-6 domino seti",
      "home_alternative": "Kalın kağıttan kestiğin 28 küçük dikdörtgene 0-0'dan 6-6'ya tüm ikilileri yazarak kendi setini yapabilirsin.",
      "steps": [
        "Tüm taşları ters çevirip karıştır ve iki el için 7'şer taş ayır (biri açık pratik eli olsun).",
        "Elindeki her rakamın (0-6) kaç kez göründüğünü sayarak en güçlü sayını bul.",
        "En büyük çift taşla veya en çok sahip olduğun sayıyla zinciri başlat.",
        "Sıra sana geldikçe iki uçtaki sayıları kendi en çok sahip olduğun sayıya çevirmeye çalış.",
        "Taşlar bittiğinde veya iki taraf da oynayamadığında kalan noktaları topla."
      ],
      "success_criterion": "Zincirin iki ucunu kendi elindeki dominant sayılarla kontrol altında tutarak eli daha az puanla veya boş elde bitirmek.",
      "expected_outcome": "Dominonun sadece eşleştirme değil, sayı hakimiyeti ve pas okuma oyunu olduğunu deneyimlersin.",
      "safety_note": "Küçük çocuklar için yutma riskine karşı taşları kutusunda kaldır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "28 Taşın Matematiği",
        "goal": "Her rakamın toplam 7 taşta (8 yarım yüzde) göründüğünü kavramak",
        "duration_minutes": 15,
        "activity": "Taşları 0'dan 6'ya kadar gruplayıp diz ve tüm kombinasyonları gör."
      },
      {
        "day": 2,
        "title": "Çift Taş Yönetimi",
        "goal": "Yüksek puanlı çiftleri elde sıkışmadan oynama",
        "duration_minutes": 15,
        "activity": "İki çiftli bir başlangıç elinde çiftleri en erken nasıl eritebileceğini test et."
      },
      {
        "day": 3,
        "title": "Dominant Sayı Stratejisi",
        "goal": "Elinde en çok bulunan sayıyı iki uca sabitlemek",
        "duration_minutes": 20,
        "activity": "Rastgele 7 taş çekip tek sayıyı kontrol eden 3 açılış hamlesi oyna."
      },
      {
        "day": 4,
        "title": "Pas Takibi (Çıkarım)",
        "goal": "Rakibin elinde olmayan sayıları tespit etmek",
        "duration_minutes": 15,
        "activity": "İki elli simülasyonda bir tarafın pas geçtiği sayıyı diğer elle açık bırakma pratiği yap."
      },
      {
        "day": 5,
        "title": "Kilit (Block) Oyun Sonu",
        "goal": "Taş bitmese bile düşük puanla kazanmak",
        "duration_minutes": 20,
        "activity": "Kilitlenme ihtimali olan bir elde puan düşürme ve rakibe büyük taş bırakma denemesi yap."
      },
      {
        "day": 6,
        "title": "Beşler (All Fives) Varyasyonu",
        "goal": "Uçların toplamını 5'in katına eşitleyen versiyonu denemek",
        "duration_minutes": 15,
        "activity": "Sıra sendeyken iki ucun toplamını 5, 10, 15 yapacak şekilde hızlı puan oyunu kur."
      },
      {
        "day": 7,
        "title": "100 Puanlık Mini Turnuva",
        "goal": "Öğrenilen tüm sayma becerilerini gerçek maçta uygulamak",
        "duration_minutes": 20,
        "activity": "Bir arkadaşınla 100 puana ulaşan kazanır formatında seri oynayıp skor tut."
      }
    ],
    "learning_resources": [
      {
        "title": "Domino nasıl oynanır taktikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=domino%20nasil%20oynanir%20kurallari",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to play dominoes strategy tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20play%20dominoes%20strategy%20tips",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Elindeki iki seçeneği düşünmeden sadece ilk gördüğün eşleşen taşı masaya sürmek.",
      "Çift taşları (5-5, 6-6) sona saklayıp elinde kaldığında rakibe yüksek puan vermek.",
      "Masada bir rakamın tüm 7 taşının çıktığını fark etmeyip o sayıyı beklemek."
    ],
    "quit_reasons": [
      {
        "reason": "Oyunu sadece çocukluk oyunu sanıp stratejik derinliğini görmemek.",
        "solution": "Rakibin çektiği veya pas geçtiği taşlardan elindekileri tahmin etmeye odaklandığında tam bir akıl oyununa dönüşür."
      },
      {
        "reason": "Yerde taş çekme (Draw) kuralının fazla şans getirdiğini düşünmek.",
        "solution": "Tüm taşların kapalı havuz yerine sadece 7'şer taşla oynandığı Block Domino veya 4 kişilik eşli domino dene."
      },
      {
        "reason": "Küçük alanlarda taş zincirinin masadan taşması.",
        "solution": "Zinciri tahtanın veya masanın kenarına yaklaştığında 90 derece döndürerek L biçiminde devam ettir."
      }
    ]
  },
  "pisti": {
    "shortDescription": "Hızlı temposu ve keskin hafıza gerektiren yapısıyla iki veya dört kişiyle oynanan pişti, ortadaki tek kartı yakalayıp 10 puanlık pişti vurma heyecanıyla öne çıkar. Her el çıkan Valeleri, Asları ve ikilileri takip ederek şansı kendi lehine çevirebilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.7,
      "creativity": 0.2,
      "physical_movement": 0.05,
      "discovery_curation": 0.2,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "2 adet standart 52'lik plastik kaplı iskambil destesi",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Yıpranmaya dayanıklı plastik kaplı kartlar sık karıştırmada çok daha uzun ömürlü olur."
        },
        {
          "item": "Skor takibi için küçük not kağıdı ve kalem",
          "is_mandatory": false,
          "approx_cost": 30,
          "note": "101 veya 151 sayılık turlarda elde toplanan kart ve pişti puanlarını yazmak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Güvenli Kart Atışı ve Kritik Kart Takibi",
      "duration_minutes": 15,
      "materials_needed": "1 deste iskambil kartı, kağıt ve kalem",
      "home_alternative": "Evdeki herhangi bir tek deste iskambil kağıdı hemen başlaman için yeterli.",
      "steps": [
        "Desteyi karıştırıp yere 3 kapalı, 1 açık kart koy ve iki kişilik 4'er kart dağıt.",
        "Yalnızca şu 10 kritik kartı aklında tutmaya odaklan: 4 Vale, 4 As, Karo 10 ve Sinek 2.",
        "Sıra sendeyken yer boşsa elinden daha önce yere düşmüş (tükenmeye yakın) bir sayıyı at.",
        "Orta deste biriktiğinde elindeki Valeyi veya eşleşen kartı kullanarak puanları topla.",
        "Deste bittiğinde topladığın kart sayısını (26+ = +3 puan) ve özel kart puanlarını hesapla."
      ],
      "success_criterion": "Kritik 10 karttan kaçının çıktığını hatırlayarak son dağıtımda güvenli kart seçimi yapmak.",
      "expected_outcome": "Pişti oyununun hızlı bir şans oyunu değil, kısa süreli hafıza egzersizi olduğunu görürsün.",
      "safety_note": "Özel bir riski yoktur; kartları sıvı temasından uzak bir masada oyna."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Puan Tablosunu İçselleştirme",
        "goal": "Pişti puan değerlerini hiç düşünmeden saymak",
        "duration_minutes": 15,
        "activity": "Karışık iki kart yığınını 1 dakikadan kısa sürede puanlarına göre sayma alıştırması yap."
      },
      {
        "day": 2,
        "title": "Özel Kartların (As, J, 10♦, 2♣) Takibi",
        "goal": "Kritik 10 kartın akıbetini unutmamak",
        "duration_minutes": 15,
        "activity": "Bir elde çıkan tüm As ve Valeleri sayarak destenin son 8 kartında ne kaldığını tahmin et."
      },
      {
        "day": 3,
        "title": "Ölü Kartları (Safe Discard) Tanıma",
        "goal": "Pişti olma ihtimali en düşük kartı yere bırakmak",
        "duration_minutes": 20,
        "activity": "Elindeki 4 kart içinden rakibin elinde olma olasılığı en düşük olanı seçme alıştırması yap."
      },
      {
        "day": 4,
        "title": "Vale Zamanlaması",
        "goal": "Jokey görevindeki Valeyi boşa harcamamak",
        "duration_minutes": 15,
        "activity": "Yerde en az 4-5 puan veya büyük yığın varken Vale kullanma disiplini çalış."
      },
      {
        "day": 5,
        "title": "Son El (Son 4 Kart) Hesabı",
        "goal": "Oyunun sonundaki kalan yer kartlarını almak",
        "duration_minutes": 20,
        "activity": "Destenin son turunda son alan oyuncunun yerdeki kalanları alacağını hesaplayarak hamle sırala."
      },
      {
        "day": 6,
        "title": "Eşli (4 Kişilik) Pişti İletişimi",
        "goal": "Ortağının topladığı turu bozmamak",
        "duration_minutes": 15,
        "activity": "Eşli oyunda kendi eşinin piştisini bozmayacak güvenli atış senaryoları çalış."
      },
      {
        "day": 7,
        "title": "101 Puanlık Maç",
        "goal": "Tam bir pişti maçını baştan sona hafıza takibiyle oynamak",
        "duration_minutes": 20,
        "activity": "Bir arkadaşınla 101 puana kadar 3-4 el süren tempolu bir pişti maçı yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Pişti nasıl oynanır puanlama ve taktikler (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pisti%20nasil%20oynanir%20kurallari%20taktikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Turkish Pisti card game rules (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pisti%20card%20game%20rules%20turkish",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yerdeki ilk açık kartın hemen Vale ile alınması gereken büyük bir kazanç olduğunu sanmak.",
      "Toplam kart çoğunluğunun (+3 puan) önemini küçümseyip boş turları takip etmemek.",
      "Daha önce üç kez atılmış bir sayının sonuncusunu elinde tutarken boş yere pişti riskinden korkmak."
    ],
    "quit_reasons": [
      {
        "reason": "Peş peşe şanssız eller gelince stratejinin işe yaramadığını hissetmek.",
        "solution": "Tek elde değil, 101 veya 151 puanlık tam maçlarda kart saymanın farkını net şekilde göreceksin."
      },
      {
        "reason": "Saymaya odaklanınca oyunun eğlenceli sohbet akışından kopmak.",
        "solution": "Tüm 52 kartı değil sadece Asları, Valeleri ve Karo 10 / Sinek 2'yi saymak hem kolay hem keyiflidir."
      },
      {
        "reason": "Bölgesel puan kuralları yüzünden tartışma çıkması.",
        "solution": "Başta puan tablosunu (ör. Vale 1, As 1, Karo 10 = 3, Sinek 2 = 2, pişti = 10) net şekilde yaz."
      }
    ]
  },
  "masaustu-rol-yapma-oyunlari": {
    "shortDescription": "Kağıt, kalem ve çok yüzlü zarlar eşliğinde arkadaşlarınla birlikte interaktif bir hikaye evreni kurabilirsin. Bir karakterin gözünden kararlar verip zarların getirdiği sürprizlere doğaçlama yanıtlar üretmek yaratıcılığını ve ekip çalışmanı besler.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.15,
      "mental_focus": 0.75,
      "creativity": 0.95,
      "physical_movement": 0.05,
      "discovery_curation": 0.5,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "7'li çok yüzlü TTRPG zar seti (d4, d6, d8, d10, d%, d12, d20)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kontrastlı rakamlara sahip okunaklı bir reçine veya akrilik set seç."
        },
        {
          "item": "Karakter kağıtları, kurşun kalem ve silgi dosyası",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Can puanı ve envanter sürekli değiştiği için silinebilir kurşun kalem şart."
        },
        {
          "item": "Başlangıç seviyesi basılı kural kitapçığı veya çıktı seti",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Ücretsiz SRD / Basic Rules PDF'lerinden çıktı alarak da başlayabilirsin."
        },
        {
          "item": "Silinebilir kareli harita (battle mat) ve tahta kalemi",
          "is_mandatory": false,
          "approx_cost": 480,
          "note": "Taktiksel konumlanma gerektiren karşılaşmaları görselleştirmek istediğinde çok işe yarar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Kişilik 3 Sahnede Mini Macera Testi",
      "duration_minutes": 25,
      "materials_needed": "d20 veya normal 6 yüzlü zar, kalem, A4 kağıt",
      "home_alternative": "Çok yüzlü zarın yoksa evdeki normal iki 6'lık zarla toplam sonucun 7 ve üstü olduğu atışları başarılı sayarak aynı mantığı deneyebilirsin.",
      "steps": [
        "Kağıda bir karakter adı, güçlü olduğu bir alan (+2) ve zayıf olduğu bir alan (-1) yaz.",
        "Karakterinin kilitli bir kule kapısı önünde durduğunu hayal et ve engeli aşmak için bir yöntem seç (kırmak, kilidi açmak veya muhafızı ikna etmek).",
        "Zorluk derecesini 12 belirle, zarını at ve ilgili bonusu ekle.",
        "Sonuç 12 veya üzeriyse başarının kapıyı nasıl açtığını; altındaysa ortaya çıkan yeni bir komplikasyonu bir cümleyle yaz.",
        "Oluşan yeni durum için ikinci ve üçüncü sahneyi aynı döngüyle oynayıp hikayeyi sonuca bağla."
      ],
      "success_criterion": "Kurallara takılmadan zar sonucunu hikaye akışına dönüştüren 3 ardışık sahne tamamlamak.",
      "expected_outcome": "Rol yapma oyunlarının temel çekirdeği olan 'karar - zar - sonuç anlatımı' döngüsünü bizzat deneyimlersin.",
      "safety_note": "Özel bir fiziksel risk içermez; duygusal sınırları korumak için grup oyunlarında hassas temaları baştan konuş."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sistem Seçimi ve Temel Mekanik",
        "goal": "Başarı zarı ve zorluk derecesi mantığını kavramak",
        "duration_minutes": 30,
        "activity": "Seçtiğin popüler bir başlangıç sisteminin (örn. D&D Basic Rules veya hafif bir sistem) 5 sayfalık özetini oku."
      },
      {
        "day": 2,
        "title": "Karakter Yaratma Pratiği",
        "goal": "Boş karakter kağıdını tek başına doldurabilmek",
        "duration_minutes": 35,
        "activity": "Adım adım bir seviye-1 karakter oluştur ve geçmiş hikayesini 3 cümlede özetle."
      },
      {
        "day": 3,
        "title": "Rol Yapma ve Doğaçlama",
        "goal": "Karakterin tepkilerini kişiliğine göre kurgulamak",
        "duration_minutes": 30,
        "activity": "Karakterini 3 farklı sosyal ikilem (handa tartışma, tuzak, ihanet) karşısında konuştur."
      },
      {
        "day": 4,
        "title": "Çatışma ve Tur Sırası",
        "goal": "İnisiyatif ve aksiyon ekonomisini anlamak",
        "duration_minutes": 30,
        "activity": "Basit bir kağıt ızgara üzerinde karakterin ile tek bir rakip arasında 3 turluk deneme çarpışması yönet."
      },
      {
        "day": 5,
        "title": "Tek Oturumluk Senaryo Hazırlığı",
        "goal": "Arkadaşlarına önerebileceğin hazır kısa bir macera bulmak",
        "duration_minutes": 35,
        "activity": "Başlangıç için tasarlanmış 2-3 saatlik bir one-shot senaryo oku ve 3 ana sahnesini not et."
      },
      {
        "day": 6,
        "title": "Session Zero (Grup Uyumu) Planı",
        "goal": "Masa beklentilerini ve karakter bağlarını kurmak",
        "duration_minutes": 30,
        "activity": "Oynayacağın arkadaşlarına kısa bir davet mesajı ve karakter seçenekleri listesi hazırla."
      },
      {
        "day": 7,
        "title": "İlk Masa Oturumu",
        "goal": "Gerçek bir grup oturumu veya solo macera başlatmak",
        "duration_minutes": 50,
        "activity": "Arkadaşlarınla ilk tanıtım sahnesini ve başlangıç karşılaşmasını masa başında oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "Masaüstü rol yapma oyunu FRP nasıl oynanır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=frp%20masaustu%20rol%20yapma%20oyunu%20nasil%20oynanir",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to play tabletop RPG for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20play%20tabletop%20rpg%20beginners%20guide",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk oturumda tüm kural kitabını ezberlemeye çalışıp oyunu sürekli kural aramak için durdurmak.",
      "Grup oyununda sadece kendi karakterine odaklanıp diğer oyunculara sahne alanı bırakmamak.",
      "Oyun Yöneticisinin (DM/GM) kurduğu hikayeyi rayından çıkarmaktan korkup yaratıcı fikirler önermemek."
    ],
    "quit_reasons": [
      {
        "reason": "Takvim uyuşmazlığı yüzünden grubun haftalarca toplanamaması.",
        "solution": "Sabit haftalık buluşma yerine iki haftada bir kesin gün belirle veya her biri kendi içinde biten kısa maceralar oyna."
      },
      {
        "reason": "Karmaşık sistemlerin matematik ve büyü listeleri altında bunalmak.",
        "solution": "Kuralları daha hafif (rules-light) sistemlere veya hazır seviye-1 karakterlerle başlayan başlangıç kutularına geç."
      },
      {
        "reason": "Yüz yüze rol yaparken ses tonu değiştirme baskısı hissetmek.",
        "solution": "Seslendirme yapmak zorunda değilsin; karakterinin neyi neden yaptığını sakin bir dille tarif etmen fazlasıyla yeterli."
      }
    ]
  },
  "minyatur-savas-oyunlari": {
    "shortDescription": "Ölçekli figürleri kendin birleştirip boyadıktan sonra mezurayla mesafe ölçerek taktiksel bir masa savaşında komuta edebilirsin. Maketçiliğin el emeğini satranç benzeri alan kontrolü ve zar stratejisiyle birleştiren çok katmanlı bir hobidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.55,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Küçük ölçekli başlangıç skirmish minyatür kutusu (5–10 figür)",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "Dev ordular yerine az figürle oynanan skirmish kutuları bütçe ve zaman açısından idealdir."
        },
        {
          "item": "Yan keski (sprue cutter) ve plastik maket yapıştırıcısı",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Parçaları çerçeveden iz bırakmadan ayırmak ve sağlam birleştirmek için gereklidir."
        },
        {
          "item": "Başlangıç seviyesi akrilik maket boya seti, astar ve 2 adet ince fırça",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Su bazlı akrilik boyalar kokusuzdur ve suyla temizlenir."
        },
        {
          "item": "İnç/santimetre işaretli şerit mezura ve birkaç d6 zar",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Masa üstünde hareket ve menzil ölçümü için standart şerit mezura yeterlidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Figür Montajı, Boyama ve Mini Çatışma Testi",
      "duration_minutes": 25,
      "materials_needed": "1 adet minyatür figür (veya basit plastik oyuncak asker), ince fırça, akrilik boya, mezura, zar",
      "home_alternative": "Kutu henüz elinde yoksa evdeki bir şişe kapağına yapıştırdığın küçük figür veya karton siluetle masa üstünde mezura ölçümü ve siper kurallarını test edebilirsin.",
      "steps": [
        "Figürün parçalarını kesip çapaklarını temizledikten sonra kuru montajla pozunu kontrol et.",
        "Parçaları az miktarda yapıştırıcıyla sabitle ve kuruması için 5 dakika bekle.",
        "Figürü ince bir tabaka mat astarla kaplayıp kuruduktan sonra iki ana renk sür.",
        "Masa üstüne iki kitap ve bir kupa koyup figürü mezurayla 15 cm ilerleterek siper arkasına al.",
        "Karşıdaki bir hedefe görüş hattı (Line of Sight) kontrolü yapıp 6'lık zarla isabet atışı dene."
      ],
      "success_criterion": "Detayları kapanmamış temiz bir figür montajı ve mezurayla ölçülü bir siper hareketi tamamlamak.",
      "expected_outcome": "Hem boyama masasının keyfini hem de alan-mesafe ölçümüne dayalı taktiksel oynanışı aynı anda tadarsın.",
      "safety_note": "Yan keskiyle parça keserken parçanın fırlamaması için elinle siper al; plastik yapıştırıcı kullanırken odayı havalandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Takım Montajı",
        "goal": "Parça kesme, temizleme ve tabana oturtma pratiği yapmak",
        "duration_minutes": 30,
        "activity": "Başlangıç setinden 3 figürü çapaklarını temizleyerek birleştir."
      },
      {
        "day": 2,
        "title": "Astar ve İnceltilmiş Baz Katlar",
        "goal": "Boyayı suyla inceltip detayları koruyarak sürmek",
        "duration_minutes": 35,
        "activity": "3 figürü astarlayıp ana zırh ve kumaş renklerini iki ince kat halinde uygula."
      },
      {
        "day": 3,
        "title": "Gölgeleme (Wash) ve Kuru Fırça",
        "goal": "Hızlı derinlik ve doku efekti kazandırmak",
        "duration_minutes": 35,
        "activity": "Koyu sulu gölge boyası geçip kenarlara kuru fırça ile açık ton vurgusu yap."
      },
      {
        "day": 4,
        "title": "Taban (Base) Dekorasyonu",
        "goal": "Figürün bastığı zemini canlandırmak",
        "duration_minutes": 30,
        "activity": "Tabana ince kum/tutkal sürüp boyayarak figürü tamamlama hissi yaşa."
      },
      {
        "day": 5,
        "title": "Ev Eşyalarıyla Savaş Alanı",
        "goal": "Görüş hattı ve siper kurallarını masa üstünde kurgulamak",
        "duration_minutes": 35,
        "activity": "Kitap, kutu ve bardaklarla 60x60 cm alanda simetrik bir arazi düzeni kur."
      },
      {
        "day": 6,
        "title": "Hareket ve Atış Mekaniği",
        "goal": "Mezura kullanımı ve zar olasılıklarını öğrenmek",
        "duration_minutes": 35,
        "activity": "İki mini ekip arasında yalnızca hareket ve temel saldırı kurallarıyla 2 tur oyna."
      },
      {
        "day": 7,
        "title": "İlk Skirmish Senaryosu",
        "goal": "Görev noktası tutmaya dayalı tam bir mini maç oynamak",
        "duration_minutes": 45,
        "activity": "Ortada bir hedef noktası belirleyip 4 turluk küçük bir masa savaşı tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Minyatür boyama ve wargame başlangıç rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=minyatur%20boyama%20baslangic%20warhammer",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Miniature painting and wargaming for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=miniature%20painting%20and%20wargaming%20for%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Boyayı kutudan çıktığı yoğunlukta doğrudan fırçayla figüre sürüp yüz ve zırh hatlarını doldurmak.",
      "İlk hevesle yüzlerce figür satın alıp 'gri plastik dağı' biriktirmek.",
      "Masa oyununu sadece rakipleri yok etmek sanıp görev (objective) puanlarını ihmal etmek."
    ],
    "quit_reasons": [
      {
        "reason": "Profesyonel boyacıların sergilediği modellerle kendi ilk figürlerini kıyaslayıp moral bozmak.",
        "solution": "Figürleri oyun masası mesafesinden (yaklaşık 70 cm) incele; temel gölge ve temiz renkler masada harika görünür."
      },
      {
        "reason": "Oyunların 3-4 saat sürecek kadar ağır ve kurallı gelmesi.",
        "solution": "Az figürlü (5-10 model) ve 45 dakikada biten skirmish oyun formatlarını seç."
      },
      {
        "reason": "Malzeme ve figür maliyetlerinin sürekli artması.",
        "solution": "Tam bir ekip tamamlanmadan yeni kutu açmama kuralı koy ve ev eşyalarından kendi siper arazilerini üret."
      }
    ]
  },
  "koleksiyon-kart-oyunlari": {
    "shortDescription": "Kendi seçtiğin kartlarla sinerjik bir deste inşa edip rakibin stratejisini bozmaya çalıştığın bu dinamik oyun türünde her kart eşsiz bir kuralı değiştirir. Kaynak yönetimi, doğru zamanlama ve deste mühendisliği ile her maç bambaşka bir bulmacaya dönüşür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.85,
      "creativity": 0.75,
      "physical_movement": 0.05,
      "discovery_curation": 0.7,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Oynamaya hazır başlangıç destesi (Starter / Structure Deck)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Rastgele paket (booster) almak yerine dengeli kurulmuş bir başlangıç destesiyle başlamak çok daha ekonomiktir."
        },
        {
          "item": "100'lü mat kart koruyucu kılıf (Sleeve)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kartların kenar aşınmasını önler ve desteyi çok daha akıcı karıştırmanı sağlar."
        },
        {
          "item": "Plastik deste kutusu ve can sayacı zarı",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Kılıflı desteni çantada bükülmeden taşımak için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Açılış Eli (Mulligan) ve 4 Turluk Kaynak Eğrisi Testi",
      "duration_minutes": 20,
      "materials_needed": "1 adet başlangıç destesi (veya 40-60 kart), kart koruyucular",
      "home_alternative": "Henüz fiziksel desten yoksa boş kağıtlara maliyet ve güç değerleri yazılmış kendi 30 kartlık deneme desteni keserek aynı el testini yapabilirsin.",
      "steps": [
        "Desteni iyice karıştırıp 7 kartlık bir başlangıç eli çek.",
        "Elindeki kartların ilk 2 turda oynanabilir olup olmadığına bak; uygun değilse karıştırıp tekrar çek (mulligan).",
        "Masada hayali bir rakibe karşı 4 tur boyunca kaynak (mana/enerji) yatırıp kartlarını sırayla sahaya indir.",
        "Her tur sonunda elinde oynanacak kart ve masada savunma/saldırı dengesinin kalıp kalmadığını kontrol et.",
        "Bu testi 3 kez tekrarlayıp destenin en sık takıldığı maliyeti not al."
      ],
      "success_criterion": "İlk 3 turu hiç kaynak veya aksiyon boşluğu vermeden akıcı şekilde oynayabilmek.",
      "expected_outcome": "Deste kurmanın kalbi olan 'maliyet eğrisi' (mana curve) ve açılış eli değerlendirmesini pratik olarak öğrenirsin.",
      "safety_note": "Özel bir tehlikesi yoktur; kartları nemli veya yapışkan yüzeylerden uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tur Fazlarını Öğrenme",
        "goal": "Çekme, ana faz, savaş ve bitiş sırasını hatasız uygulamak",
        "duration_minutes": 25,
        "activity": "Seçtiğin TCG oyununun tur akış şemasını çıkarıp kartlarını masada bu adımlarla hareket ettir."
      },
      {
        "day": 2,
        "title": "Kart Kılıflama ve Karıştırma",
        "goal": "Kılıflı kartlara zarar vermeden hızlı karıştırmak",
        "duration_minutes": 25,
        "activity": "Desteni kılıflayıp yandan kaydırma (mash shuffle) tekniğiyle temiz karıştırma pratiği yap."
      },
      {
        "day": 3,
        "title": "Maliyet Eğrisi ve Sinerji Analizi",
        "goal": "Destendeki kartların birbirini nasıl desteklediğini görmek",
        "duration_minutes": 30,
        "activity": "Desteni maliyet sütunlarına dizip hangi iki kartın birlikte en güçlü etkiyi ürettiğini not et."
      },
      {
        "day": 4,
        "title": "Etkileşim ve Zamanlama",
        "goal": "Kartları en erken değil en verimli anda oynamak",
        "duration_minutes": 25,
        "activity": "İki yönlü deneme elinde bir yok etme (removal) kartını küçük bir tehdit yerine büyük tehdide saklama senaryosu çalış."
      },
      {
        "day": 5,
        "title": "Can Puanı Bir Kaynaktır",
        "goal": "Gereksiz bloklardan kaçınıp kart avantajını korumak",
        "duration_minutes": 25,
        "activity": "Küçük hasarları kabul edip kilit birimini hayatta tuttuğun bir deneme simülasyonu oyna."
      },
      {
        "day": 6,
        "title": "Deste Güncelleme Denemesi",
        "goal": "Desteden 3 zayıf kartı çıkarıp yerine daha tutarlı seçenekler koymak",
        "duration_minutes": 25,
        "activity": "Test oyunlarında elde kalan 3 kartı belirleyip daha hızlı alternatiflerle değiştir."
      },
      {
        "day": 7,
        "title": "İkili Başlangıç Düellosu",
        "goal": "İki dengeli başlangıç destesiyle kesintisiz 3 maçlık seri oynamak",
        "duration_minutes": 35,
        "activity": "Bir arkadaşınla başlangıç desteleriyle '3'te 2 kazanır' formatında ilk tam maçını yap."
      }
    ],
    "learning_resources": [
      {
        "title": "TCG kart oyunları başlangıç rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=koleksiyon%20kart%20oyunlari%20baslangic%20deste",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Trading card game deck building basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=tcg%20deck%20building%20basics%20for%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Desteye tek seferde çok fazla pahalı ve nadir kart doldurup ilk 4 tur boyunca hiçbir şey oynayamamak.",
      "Kartların altındaki efekt sırasını veya zamanlama şartlarını sonuna kadar okumadan hamle yapmak.",
      "Sırf nadir kart çıkacak umuduyla bütçeyi kapalı paketlere harcayıp oynanabilir bir deste kuramamak."
    ],
    "quit_reasons": [
      {
        "reason": "Turnuva oyuncularının çok pahalı desteleri karşısında sürekli kaybetmek.",
        "solution": "Yerel mağazalardaki başlangıç (casual) veya bütçe dostu format (Pauper/Starter) masalarını tercih et."
      },
      {
        "reason": "Yeni setler çıktıkça eski kartların geride kaldığını hissetmek.",
        "solution": "Arkadaş grubunda sabit iki-üç hazır desteyi kutu oyunu gibi saklayıp rotasyondan bağımsız oyna."
      },
      {
        "reason": "Kurallardaki istisna ve etkileşimlerden bunalmak.",
        "solution": "Önce kuralları sadeleştirilmiş yeni oyuncu kitleriyle oynayıp yalnızca elindeki kartların mekaniklerine odaklan."
      }
    ]
  },
  "yapboz": {
    "shortDescription": "Yüzlerce dağınık karton parçasını renk, doku ve form ipuçlarıyla birleştirerek zihnini günlük gürültüden tamamen koparabilirsin. Ekranlara bakmadan dikkati tek bir görsel bütüne odaklayan en erişilebilir sakinleşme rutinlerinden biridir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.45,
      "mental_focus": 0.8,
      "creativity": 0.25,
      "physical_movement": 0.05,
      "discovery_curation": 0.4,
      "digital_making": 0.0,
      "relaxation": 0.9,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "500 veya 1000 parçalık mat dokulu karton yapboz",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "İlk deneme için çok renkli, belirgin nesneler içeren 500 parçalık bir görsel işini çok kolaylaştırır."
        },
        {
          "item": "Parça ayırma tepsileri veya büyük mukavva altlık",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Parçaları renklere göre ayırmak ve masayı yemek için boşaltmak gerektiğinde yapbozu kaydırmak için çok pratiktir."
        },
        {
          "item": "Rulo keçe yapboz matı",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "Sabit bir masan yoksa yarım kalan yapbozu dağılmadan sarıp kaldırmanı sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çerçeve Kurulumu ve İlk Odak Adacığı",
      "duration_minutes": 20,
      "materials_needed": "500 veya 1000 parçalık yapboz, 3-4 adet tabak veya karton kapak, aydınlık masa",
      "home_alternative": "Ayırma tepsin yoksa evdeki yemek tabaklarını, kapakları veya boş A4 kağıtları parça grupları için kullanabilirsin.",
      "steps": [
        "Masayı temizle ve üstten parlama yapmayan iyi bir aydınlatma aç.",
        "Tüm parçaları tek katman halinde çevirirken kenar parçalarını bir tabağa, belirgin 2-3 renk bölgesini diğer tabaklara ayır.",
        "Önce dört köşeyi bulup dış çerçeveyi tamamen birleştir.",
        "Kutu görselindeki en yüksek kontrastlı alanı (örneğin bir bina penceresi veya parlak çiçek) seç.",
        "Bu bölgenin ayırdığın parçalarını birleştirerek çerçevenin içinde ilk 15-20 parçalık adacığını kur."
      ],
      "success_criterion": "Dış çerçevenin eksiksiz kurulması ve içinde en az bir belirgin görsel bölgenin tamamlanması.",
      "expected_outcome": "Rastgele parça aramak yerine sistematik ayırmanın hızını ve zihinsel rahatlığını hemen hissedersin.",
      "safety_note": "Parçaları düşürmemek ve evcil hayvanların/küçük çocukların ağzına almamasını sağlamak için yerleri kontrol et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sınıflandırma ve Çerçeve",
        "goal": "Tüm parçaları çevirip kenar çerçevesini bitirmek",
        "duration_minutes": 20,
        "activity": "Parçaları ön yüzü yukarı gelecek şekilde yay, kenarları ve ana renkleri ayırıp çerçeveyi birleştir."
      },
      {
        "day": 2,
        "title": "Yüksek Kontrastlı Alanlar",
        "goal": "Çizgi, yazı veya keskin renk sınırlarını tamamlamak",
        "duration_minutes": 25,
        "activity": "Görseldeki en kolay ayırt edilen nesneleri seçip ada ada birleştir."
      },
      {
        "day": 3,
        "title": "Orta Tonlar ve Geçişler",
        "goal": "Doku yönünü (ahşap damarı, çim, tuğla) okuyarak ilerlemek",
        "duration_minutes": 25,
        "activity": "Parçalardaki yönlü çizgilere bakarak adaları birbirine ve çerçeveye bağla."
      },
      {
        "day": 4,
        "title": "Şekil Matrisi Kurulumu",
        "goal": "Zorlu alanlar için parçaları formuna göre dizmek",
        "duration_minutes": 30,
        "activity": "Kalan benzer renkli parçaları çıkıntı sayısına göre sıralayıp sistematik yerleştir."
      },
      {
        "day": 5,
        "title": "Işık ve Açı Kontrolü",
        "goal": "Hafif ton farklarını doğru açıda yakalamak",
        "duration_minutes": 25,
        "activity": "Gün ışığında veya yandan gelen masa lambasıyla koyu bölgelerdeki ince ton farklarını eşleştir."
      },
      {
        "day": 6,
        "title": "Son 50 Parça Sprinti",
        "goal": "Geriye kalan boşlukları hızla doldurmak",
        "duration_minutes": 30,
        "activity": "Boşlukların kenar geometrisine bakarak doğrudan uygun şekli seçip tamamla."
      },
      {
        "day": 7,
        "title": "Tamamlama ve Saklama Kararı",
        "goal": "Bitmiş eseri incelemek ve bir sonraki adıma karar vermek",
        "duration_minutes": 30,
        "activity": "Son parçaları tak, elini yüzeyde gezdirip düzlüğü kontrol et; istersen parçalayıp değiş-tokuşa hazırla veya çerçevele."
      }
    ],
    "learning_resources": [
      {
        "title": "Yapboz yapma teknikleri ve hızlı bitirme ipuçları (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=yapboz%20yapma%20teknikleri%20ipuclari",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Jigsaw puzzle tips and sorting strategies (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=jigsaw%20puzzle%20tips%20and%20sorting%20strategies",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk deneme olarak gökyüzü veya orman gibi dev tek renkli 2000 parçalık bir görsel seçmek.",
      "Parçaları kutunun içinde karıştırarak arayıp masaya yaymamak.",
      "Parlak vernikli yapbozları tam tepeden vuran spot ışık altında çözmeye çalışıp yansımadan görememek."
    ],
    "quit_reasons": [
      {
        "reason": "Saatlerce bakıp tek bir parça bile bulamayınca sıkılmak.",
        "solution": "Parçaları renge değil şekle göre sıralamaya geç ve her oturumu 25 dakikayla sınırlayıp taze gözle dön."
      },
      {
        "reason": "Sonunda bir parçanın kaybolduğunu fark edip hayal kırıklığı yaşamak.",
        "solution": "Başlangıçtan itibaren tepsi kullan, masa altını kontrol et ve bitenleri kayıp parça garantisi sunan markalardan seç."
      },
      {
        "reason": "Biten yapbozları evde koyacak yer bulamamak.",
        "solution": "Çerçevelemek yerine fotoğrafını çekip boz, arkadaşlarınla veya yapboz takas gruplarında yeni kutularla değiştir."
      }
    ]
  },
  "kacis-odasi-oyunlari": {
    "shortDescription": "Kilitli şifreler, gizli örüntüler ve mantık bulmacalarını zamana karşı çözerek bir senaryonun kilidini açtığın kaçış odası oyunları hem evde kutu halinde hem de gerçek mekanlarda oynanabilir. Takım içi iletişimi ve yaratıcı düşünceyi hızla test eden sürükleyici bir maceradır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.9,
      "creativity": 0.75,
      "physical_movement": 0.25,
      "discovery_curation": 0.75,
      "digital_making": 0.0,
      "relaxation": 0.3,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 500,
      "starter_kit": [
        {
          "item": "Ev tipi kaçış odası kutu oyunu (ör. Exit veya Unlock serisi)",
          "is_mandatory": true,
          "approx_cost": 680,
          "note": "İlk deneyim için düşük veya orta zorluk (1–2 yıldız) etiketli bir senaryo kutusu seç."
        },
        {
          "item": "Not defteri ve yumuşak uçlu kurşun kalem",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Bulunan ipuçlarını, alfabe kaydırmalarını ve sayı kombinasyonlarını temize çekmek için gereklidir."
        },
        {
          "item": "Geri sayım için masa zamanlayıcısı veya kronometre",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "60 dakikalık tatlı zaman baskısını telefon ekranına dalmadan hissetmeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Adımlı Ev İçi Mini Şifre Zinciri",
      "duration_minutes": 20,
      "materials_needed": "Kalem, 3 adet küçük not kağıdı, basit bir sözlük veya kitap",
      "home_alternative": "Hiç kutu almadan iki kişi birbiriniz için 15 dakikada ev eşyalarını kullanan 3 aşamalı bir hazine avı hazırlayabilirsiniz.",
      "steps": [
        "Bir defter sayfasına sırayla A'dan Z'ye alfabeyi ve altına 1'den 29'a numaraları yaz.",
        "Bir sayının ters çevrilince başka bir sayıya dönüştüğü veya harf-rakam eşleşmesi içeren 3 haneli bir kod belirle.",
        "Örnek bir bulmaca olarak 'Kırmızı kitabın 14. sayfasındaki 3. kelimenin ilk harfi' gibi iki aşamalı bir ipucu kurgula.",
        "Çözdüğün sayıyı bir şifreli asma kilitte veya hayali kod diskinde test ederek sonraki basamağı aç.",
        "Toplam süreni ölçüp hangi şifre tipinde en hızlı düşündüğünü not al."
      ],
      "success_criterion": "Verilen ham ipuçlarını dışarıdan yardım almadan 3 haneli tutarlı bir koda dönüştürmek.",
      "expected_outcome": "Kaçış odalarının temel mantığı olan 'gözlem -> ilişkilendirme -> kod üretimi' zincirini çözmüş olursun.",
      "safety_note": "Fiziksel kaçış odalarına gittiğinde dekorlara aşırı güç uygulamaktan kaçın; çözümler kuvvet değil dikkat gerektirir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Klasik Şifre Alfabeleri",
        "goal": "Sezar, Mors ve ızgara (Polybius/Pigpen) şifrelerini tanımak",
        "duration_minutes": 15,
        "activity": "Bu üç klasik şifre tablosunu defterine çizip iki kısa cümle çöz."
      },
      {
        "day": 2,
        "title": "Görsel ve Perspektif İpuçları",
        "goal": "Resimlerde saklı sayıları ve gizli simetriyi fark etmek",
        "duration_minutes": 15,
        "activity": "Kağıt üzerindeki nokta veya çizgi desenlerine farklı açılardan (yandan/aynadan) bakma pratiği yap."
      },
      {
        "day": 3,
        "title": "Paralel Arama ve İletişim",
        "goal": "Bulunan her nesneyi yüksek sesle seslendirmek",
        "duration_minutes": 20,
        "activity": "Bir arkadaşınla 10 dakikalık mini bilmece setinde birinizin ipucu okuyup diğerinin not almasını prova et."
      },
      {
        "day": 4,
        "title": "İlk Ev Kaçış Kutusu - 1. Perde",
        "goal": "Başlangıç kutu oyununun ilk 3 kilidini açmak",
        "duration_minutes": 20,
        "activity": "Aldığın başlangıç kutusunu açıp ilk üç bulmaca kartını acele etmeden çöz."
      },
      {
        "day": 5,
        "title": "Çıkmazları Aşma Disiplini",
        "goal": "Yanlış varsayımları hızlıca elemek",
        "duration_minutes": 15,
        "activity": "Çözemediğin bir bilmecede elindeki tüm kullanılmamış materyalleri yeniden listeleyip taze gözle bak."
      },
      {
        "day": 6,
        "title": "Mantık Izgarası ve Eleme",
        "goal": "Sözel ipuçlarından tablo çıkararak doğru eşleşmeyi bulmak",
        "duration_minutes": 20,
        "activity": "Einstein bilmecesi tarzı 4 değişkenli bir mantık ızgarası çözerek sistematik eleme hızını artır."
      },
      {
        "day": 7,
        "title": "Tam Senaryo Finali",
        "goal": "Senaryoyu zamanlayıcı eşliğinde tamamlamak",
        "duration_minutes": 25,
        "activity": "Kutu oyununun son bölümünü tamamla veya bir ekip toplayıp gerçek bir kaçış odası seansı planla."
      }
    ],
    "learning_resources": [
      {
        "title": "Kaçış odası bulmacaları ve şifre teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kacis%20odasi%20bulmaca%20taktikleri%20escape%20room",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Escape room tips and puzzle types (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=escape%20room%20tips%20and%20common%20puzzles",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çözülmüş veya artık kullanılmış bir kartı masada bırakıp yeni ipuçlarıyla karıştırmak.",
      "İpuçlarını yüksek sesle paylaşmayıp herkesin aynı anda sessizce kağıtlara bakması.",
      "Fiziksel odalarda kilitli veya uyarı etiketi olan mekanizmaları zorlayarak zaman ve düzen kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Fiziksel mekanlardaki seans ücretlerinin her hafta gitmek için pahalı gelmesi.",
        "solution": "Ev tipi kaçış odası kutu oyunlarına veya kağıt-kalem bulmaca kitaplarına yönelip maliyeti çok aşağı çekebilirsin."
      },
      {
        "reason": "Çok zor bir senaryoyla başlayıp hiçbir kilidi açamadan sürenin bitmesi.",
        "solution": "Mutlaka başlangıç (1-2 yıldız) zorluğundaki senaryolarla başla ve ipucu sistemini oyunun doğal parçası olarak kullan."
      },
      {
        "reason": "Grup içinde tek bir kişinin kontrolü ele alıp diğerlerinin sıkılması.",
        "solution": "Masadaki görevleri (şifre okuyucu, not tutucu, malzeme düzenleyici) oyun başında gönüllü olarak bölüşün."
      }
    ]
  },
  "kelime-turetme-oyunlari": {
    "shortDescription": "Önündeki yedi harften hem anlamlı kelimeler hem de tahta üzerindeki çarpım karelerini yakalayan hamleler üreterek sözcük dağarcığını ve geometrik öngörünü birleştirirsin. Boggle'dan Scrabble'a uzanan bu oyunlar dil kıvraklığını her oturumda tazeler.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.7,
      "physical_movement": 0.0,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Türkçe alfabe taşlı kelime tahta oyunu (Scrabble / Kelimelik fiziksel seti)",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Türkçe özel karakterlerin (Ç, Ğ, İ, Ö, Ş, Ü) tam olduğu bir set tercih et."
        },
        {
          "item": "Cep Türkçe sözlük ve skor defteri",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Anlaşmazlıklarda hakemlik yapması ve iki harfli kelimeleri doğrulaması için basılı sözlük çok keyiflidir."
        },
        {
          "item": "Döner oyun altlığı (Lazy Susan)",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Tahtayı her oyuncunun kendine doğru rahatça çevirmesi için pratik bir eklentidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "7 Harften Paralel Bağlantı ve İki Harfli Çengeller",
      "duration_minutes": 15,
      "materials_needed": "Kelime oyunu taşları veya kağıda yazılmış harfler, kareli kağıt",
      "home_alternative": "Kutun yoksa kareli bir deftere 15x15 ızgara çizip 20 küçük kağıt parçasına harf yazarak aynı pratiği yapabilirsin.",
      "steps": [
        "Tahtanın tam ortasına 4 veya 5 harfli sade bir kelime (örneğin KALEM) yerleştir.",
        "Torbadan rastgele 7 harf çek ve ıstakanda sesliler solda, sessizler sağda olacak şekilde grupla.",
        "Yeni kelimeni mevcut kelimeye sadece dikey saplamak yerine paralel (iki harfin yan yana anlamlı iki harfli yeni kelimeler oluşturduğu) bir yerleştirme ara.",
        "En yüksek harf puanlı taşını '2x Harf' veya '3x Harf' karesine denk getirmeyi hedefle.",
        "Hem ana kelimeni hem de yan bağlantılardan doğan iki harfli yan kelimeleri toplayarak hamle puanını hesapla."
      ],
      "success_criterion": "Tek bir hamleyle aynı anda en az iki geçerli kelime oluşturup puan çarpanı tetiklemek.",
      "expected_outcome": "Kelime oyunlarının yalnızca uzun kelime bulmak değil, yan yana paralel bağlantılarla puan katlamak olduğunu görürsün.",
      "safety_note": "Özel bir tehlikesi yoktur; taşları oyun sonrası kumaş torbasında muhafaza et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İki Harfli Kelimeler Kütüphanesi",
        "goal": "Tahtada paralel bağlantı açan kısa kelimeleri öğrenmek",
        "duration_minutes": 15,
        "activity": "Sözlükten günlük yaşamda geçerli 20 adet iki harfli kelime çıkarıp defterine not et."
      },
      {
        "day": 2,
        "title": "Istaka Dengesi (Sesli-Sessiz Oranı)",
        "goal": "Elinde 3 sesli + 4 sessiz harf dengesini korumak",
        "duration_minutes": 20,
        "activity": "5 tur üst üste el çekip kötü dengede sadece kısa eritme hamleleri yapmayı çalış."
      },
      {
        "day": 3,
        "title": "Paralel Yerleştirme Pratiği",
        "goal": "Kelimeleri birbirine teğet dizerek puanı ikiye katlamak",
        "duration_minutes": 15,
        "activity": "Tahtadaki 5 harfli bir kelimenin hemen altına 3 harfli yeni bir kelimeyi tüm dikey kesişimler anlamlı olacak şekilde koy."
      },
      {
        "day": 4,
        "title": "Kanca (Hook) Harfler",
        "goal": "Mevcut kelimelerin başına veya sonuna tek harf ekleyerek uzatmak",
        "duration_minutes": 20,
        "activity": "Eski kelimelere -lar/-ler veya tek harfli ön-son ekler takarak çift yönlü puan kazanma alıştırması yap."
      },
      {
        "day": 5,
        "title": "Yüksek Puanlı Harfler (J, Ğ, F, V, Z)",
        "goal": "Zor harfleri çarpan karelerinde değerlendirmek",
        "duration_minutes": 15,
        "activity": "Elindeki en yüksek puanlı taşları 2x veya 3x harf karesine oturtan kısa kelimeler türet."
      },
      {
        "day": 6,
        "title": "Savunma ve Kapatma",
        "goal": "3x Kelime Puanı karelerini rakibe açmamak",
        "duration_minutes": 20,
        "activity": "Köşe çarpanlarına giden açık hatları nasıl tıkayabileceğini gösteren 3 tahta kurulumu incele."
      },
      {
        "day": 7,
        "title": "Tam Rekabetçi Kelime Maçı",
        "goal": "Torba bitene kadar akıcı bir oyun tamamlamak",
        "duration_minutes": 20,
        "activity": "Bir arkadaşınla veya iki el simülasyonuyla tam kurallı bir kelime maçı oynayıp puanla."
      }
    ],
    "learning_resources": [
      {
        "title": "Scrabble kelime oyunu stratejileri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=scrabble%20nasil%20oynanir%20kelime%20oyunu%20taktikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Scrabble strategy and parallel play tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=scrabble%20strategy%20parallel%20play%20tips",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sürekli 6-7 harfli uzun kelimeler arayıp kolay 3 harfli yüksek puan fırsatlarını kaçırmak.",
      "Elindeki bozuk harf dengesini düzeltmek için taş değiştirme (pas geçip değişme) hakkını hiç kullanmamak.",
      "Türkçe kelime oyununda çekim eklerinin (ismin halleri, çoğul ekleri) serbest olup olmadığını oyuna başlamadan kararlaştırmamak."
    ],
    "quit_reasons": [
      {
        "reason": "Sadece ezber kelime bilgisi yüksek kişilerin kazanabildiğini düşünmek.",
        "solution": "Kare çarpanları ve paralel oynayış stratejisi sayesinde sade kelimelerle bile çok daha yüksek puan toplayabilirsin."
      },
      {
        "reason": "Kelime geçerliliği konusunda masada sürekli tartışma çıkması.",
        "solution": "Oyuna başlamadan önce tek bir hakem kaynak (ör. TDK Güncel Sözlük veya masadaki basılı sözlük) üzerinde anlaşın."
      },
      {
        "reason": "Turların 5-10 dakika düşünme yüzünden aşırı yavaşlaması.",
        "solution": "Her hamle için 2 dakikalık bir kum saati veya telefon zamanlayıcısı koyarak oyuna tempo kazandır."
      }
    ]
  },
  "dedektiflik-ve-cinayet-gizemi-oyunlari": {
    "shortDescription": "Olay yeri fotoğrafları, sahte polis tutanakları, faturalar ve sorgu kayıtları arasında gizlenen çelişkileri yakalayarak soğuk bir vakayı tek başına veya arkadaşlarınla çözebilirsin. Okuma, dikkatli kanıt analizi ve tümdengelim becerisini bir polisiye roman atmosferiyle sunar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.9,
      "creativity": 0.65,
      "physical_movement": 0.0,
      "discovery_curation": 0.85,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "Basılı soğuk vaka / cinayet dosyası kutu oyunu",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Gerçekçi gazete kupürü, otopsi raporu ve harita içeren Türkçe bir vaka dosyası ile başla."
        },
        {
          "item": "Dedektif not defteri ve renkli işaretleme kalemleri",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Her şüpheliyi farklı renkle işaretlemek zaman çizelgesindeki yalanları anında gösterir."
        },
        {
          "item": "Küçük büyüteç ve yapışkan not kağıtları (Post-it)",
          "is_mandatory": false,
          "approx_cost": 95,
          "note": "Olay yeri fotoğraflarındaki ufak tarih veya saat detaylarını incelemek için hem işlevsel hem atmosferiktir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 Şüphelili Zaman Çizelgesi ve Mazeret (Alibi) Testi",
      "duration_minutes": 20,
      "materials_needed": "Vaka dosyası (veya kısa bir polisiye bulmaca metni), A4 kağıt, iki renkli kalem",
      "home_alternative": "Henüz vaka kutun yoksa internette ücretsiz sunulan kısa 'Murdle' mantık bulmacalarından birini kağıda aktararak aynı tabloyu kurabilirsin.",
      "steps": [
        "Kağıdın üstüne olay saatini ve tüm şüphelilerin isimlerini yan yana yaz.",
        "Her şüphelinin 'O saatte neredeydim?' iddiasını kendi sütununun altına not et.",
        "Elindeki fiziksel belgelerdeki (fiş, kamera kaydı, telefon arama saati, hava durumu) nesnel verileri kırmızı kalemle altına ekle.",
        "Şüphelilerin ifadeleri arasındaki çakışan noktaları çizgiyle birbirine bağla.",
        "Mazereti fiziksel bir kanıtla çürütülen ve fırsat-motivasyon üçgenini tamamlayan kişiyi belirle."
      ],
      "success_criterion": "Sadece hisse değil, mutlaka iki farklı belgenin kesişiminden çıkan somut bir çelişkiye dayanarak sonuca varmak.",
      "expected_outcome": "Dağınık belgeleri soğukkanlı bir zaman çizelgesine çevirip yalancı ifadeyi yakalama yöntemini öğrenirsin.",
      "safety_note": "Özel bir tehlikesi yoktur; gerçekçi vaka kurgularındaki gerilim dozunun sana uygun olduğundan emin ol."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kanıt Sınıflandırma Masası",
        "goal": "Dosyadaki belgeleri türüne göre düzenlemek",
        "duration_minutes": 25,
        "activity": "Vaka zarfını aç; ifadeleri, adli raporları, fotoğrafları ve yan belgeleri dört ayrı gruba ayır."
      },
      {
        "day": 2,
        "title": "Ana Zaman Çizelgesi",
        "goal": "Olay gününü dakika dakika şemaya dökmek",
        "duration_minutes": 25,
        "activity": "Büyük bir A4 kağıda olay öncesi ve sonrası 24 saatlik kronolojik çizelge çıkar."
      },
      {
        "day": 3,
        "title": "Şüpheli Profilleme ve İlişki Ağı",
        "goal": "Kimin kiminle bağı olduğunu görselleştirmek",
        "duration_minutes": 25,
        "activity": "Şüphelileri yuvarlak içine alıp aralarındaki borç, akrabalık veya husumet bağlarını oklarla çiz."
      },
      {
        "day": 4,
        "title": "Mikro Detay Avı",
        "goal": "Belgelerdeki küçük tarih, saat ve imza tutarsızlıklarını taramak",
        "duration_minutes": 25,
        "activity": "Fişlerdeki saatleri, mektup pullarını ve fotoğraf arka planlarını satır satır yeniden kontrol et."
      },
      {
        "day": 5,
        "title": "Alibi Çürütme Egzersizi",
        "goal": "Şüphelilerin mazeretlerini harita ve mesafeyle sınamak",
        "duration_minutes": 25,
        "activity": "Verilen harita üzerinden bir şüphelinin iddia ettiği sürede iki nokta arasına ulaşıp ulaşamayacağını hesapla."
      },
      {
        "day": 6,
        "title": "Hipotez Testi",
        "goal": "En güçlü iki teoriyi eldeki tüm verilerle sınamak",
        "duration_minutes": 25,
        "activity": "Kendi teorine karşı bir avukat gibi açık ara ve çürüten tek bir delil var mı kontrol et."
      },
      {
        "day": 7,
        "title": "Final Raporu ve Çözüm Zarfı",
        "goal": "Suçluyu, yöntemi ve nedeni kesinleştirip dosyayı kapatmak",
        "duration_minutes": 35,
        "activity": "Nihai suçlamanı kağıda yazıp çözüm zarfını veya kontrol anahtarını açarak doğrula."
      }
    ],
    "learning_resources": [
      {
        "title": "Dedektiflik kutu oyunu soğuk vaka çözümü (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=dedektiflik%20kutu%20oyunu%20nasil%20oynanir",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to solve murder mystery case file games (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20solve%20cold%20case%20mystery%20games",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Belgelerin içindeki küçük dipnotları ve saat bilgilerini 'önemsiz süs' sanıp atlamak.",
      "Tek bir ayrıntıya takılıp tüm hikayenin büyük resmini ve motivasyon zincirini kurmamak.",
      "Doğrudan çözüm zarfına bakıp gizemi çözme tatminini yarım bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Okunacak metin miktarının yoğunluğu yüzünden yorulmak.",
        "solution": "Tek oturuşta bitirmeye çalışma; dosyayı bir polisiye roman gibi birkaç akşamlık bölümlere böl veya arkadaşlarınla okuyup bölüşün."
      },
      {
        "reason": "Vaka kutusunu bitirdikten sonra tekrar oynayamamak.",
        "solution": "Kağıtları temiz tutarak arkadaş gruplarınla diğer vakalarla takas et."
      },
      {
        "reason": "Küçük bir ipucunu kaçırdığın için sonuca ulaşamamak.",
        "solution": "Çıkmaza girdiğinde tüm kağıtları temiz bir masaya yeniden serip özellikle tarih ve saatlere odaklan."
      }
    ]
  },
  "kutu-oyunu-tasarimi": {
    "shortDescription": "Karton, makas ve indeks kartlarıyla tamamen kendi kurallarını, mekaniklerini ve stratejik ikilemlerini sıfırdan inşa edip masadaki oyuncuların tepkilerini gözlemleyebilirsin. Yaratıcı yazarlığı, sistem düşüncesini ve el yapımı prototiplemeyi tek masada buluşturan benzersiz bir üretim hobisidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.75,
      "mental_focus": 0.85,
      "creativity": 0.95,
      "physical_movement": 0.1,
      "discovery_curation": 0.55,
      "digital_making": 0.15,
      "relaxation": 0.4,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "200 adet boş indeks kartı ve kalın maket kartonu",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "İlk prototipte çizim yaptırmaya gerek yok; hızlıca yazıp değiştirebileceğin boş kartlar kullan."
        },
        {
          "item": "Ahşap piyonlar, renkli küpler ve çoklu d6 zar seti",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Mevcut eski oyunlardan kalan parçalarla da destekleyebileceğin temel prototip bileşenleridir."
        },
        {
          "item": "Makas, metal cetvel ve siyah asetat/keçeli kalem seti",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Kartları okunaklı yazmak ve oyun tahtası ızgaralarını çizmek için yeterlidir."
        },
        {
          "item": "Şeffaf kart koruyucu kılıflar (eski kartların içine kağıt koymak için)",
          "is_mandatory": false,
          "approx_cost": 160,
          "note": "Kılıfın içine normal kağıt ve eski bir kart koyarak anında sert prototip kartlar elde edersin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "18 Kartlık Mikro Strateji Oyunu Prototipi",
      "duration_minutes": 25,
      "materials_needed": "18 adet boş kart veya kesilmiş A4 kağıt, siyah kalem, 2 zar veya 6 küçük jeton",
      "home_alternative": "Evdeki 3 adet A4 kağıdı 6'şar eşit parçaya katlayıp keserek 18 kartlık prototipini 3 dakikada üretebilirsin.",
      "steps": [
        "Oyuncunun tek bir hedefi ('İlk 10 puana ulaşan kazanır') ve 2 eylem seçeneği ('Kart çek' veya 'Masaya kart oyna') olsun.",
        "18 karta 1'den 3'e kadar basit puanlar ve kısa tek cümlelik etkiler ('Rakipten 1 puan çal', 'Bir tur fazladan oyna') yaz.",
        "Masada iki el açarak başlangıçta 3'er kart dağıt ve kuralları 3 cümle halinde yanına not et.",
        "Kendi kendine iki taraf adına 5 dakika oynayarak oyunun kilitlenip kilitlenmediğini veya tek bir kartın aşırı güçlü olup olmadığını gör.",
        "Oyun sırasında fark ettiğin 2 aksaklığı kurşun kalemle kartların üzerinde düzeltip tekrar dene."
      ],
      "success_criterion": "Kilitlenmeden sona ulaşan, oyunculara her turda anlamlı bir seçim sunan oynanabilir bir ilk prototip üretmek.",
      "expected_outcome": "Fikir aşamasından çıkıp fiziksel olarak eline alabileceğin ve test edebileceğin çalışan bir oyun döngüsü kurarsın.",
      "safety_note": "Karton keserken makas veya maket bıçağı kullanıyorsan kesim matı kullanıp parmaklarını kesim hattından uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Mekanik Keşfi ve Çekirdek Döngü",
        "goal": "Oyuncunun turda yapacağı temel seçimi belirlemek",
        "duration_minutes": 30,
        "activity": "Oyunun 'ana gerilimini' (ör. risk alma mı kaynak biriktirme mi) tek paragrafta yaz ve 2 temel aksiyon seç."
      },
      {
        "day": 2,
        "title": "Çirkin Prototip Üretimi",
        "goal": "En hızlı şekilde masaya koyulabilecek fiziksel parçaları hazırlamak",
        "duration_minutes": 30,
        "activity": "Boş kağıt/indeks kartlarına siyah kalemle ilk 20 kartlık ve basit tahtalı taslağını çiz."
      },
      {
        "day": 3,
        "title": "Tek Kişilik Kırılma Testi",
        "goal": "Kurallardaki açıkları ve sonsuz döngüleri erkenden yakalamak",
        "duration_minutes": 35,
        "activity": "İki veya üç hayali oyuncu yerine geçip oyunu baştan sona oyna, tıkandığı yerleri listele."
      },
      {
        "day": 4,
        "title": "İlk Revizyon ve Sayı Dengeleme",
        "goal": "Oyunu kazanma hızını ve kart maliyetlerini ayarlamak",
        "duration_minutes": 35,
        "activity": "Aşırı güçlü çıkan kartları zayıflat, hiç seçilmeyen seçeneklere ekstra ödül ekle."
      },
      {
        "day": 5,
        "title": "Tek Sayfalık Kural Kitapçığı",
        "goal": "Oyunu dışarıdan birine kafa karıştırmadan anlatabilmek",
        "duration_minutes": 35,
        "activity": "Kurulum, tur sırası ve oyun sonunu madde madde 1 sayfaya sığdır."
      },
      {
        "day": 6,
        "title": "Kör Playtest (İlk Gerçek Oyuncular)",
        "goal": "İnsanların kuralları nasıl anladığını gözlemlemek",
        "duration_minutes": 35,
        "activity": "Bir arkadaşına veya aile üyenine oyunu oynat; oyun sırasında müdahale etmeden sadece not al."
      },
      {
        "day": 7,
        "title": "Geri Bildirim Sentezi ve 2. Versiyon",
        "goal": "Gözlemleri somut tasarım kararına dönüştürmek",
        "duration_minutes": 40,
        "activity": "Notlarını incele, en sık sorulan kural karmaşasını çöz ve güncellenmiş v0.2 prototipini hazırla."
      }
    ],
    "learning_resources": [
      {
        "title": "Kutu oyunu tasarımı ve prototipleme rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kutu%20oyunu%20tasarimi%20nasil%20yapilir%20prototip",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Board game design prototyping for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=board%20game%20design%20prototyping%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Oyun mekanikleri henüz test edilip oturmadan haftalarca grafik tasarım ve illüstrasyonla uğraşmak.",
      "Playtest sırasında oyuncular yanlış anladığında sessizce not almak yerine sürekli araya girip kuralları savunmak.",
      "Oyuncuya gerçek bir karar alanı bırakmayıp sonucu tamamen zar atışına veya kart çekişine bağlamak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk playtestte oyunun hiç eğlenceli olmadığını görüp hayal kırıklığı yaşamak.",
        "solution": "İlk prototipler neredeyse her tasarımcıda bozuk çıkar; ilk testin amacı beğenilmek değil hatayı bulmaktır."
      },
      {
        "reason": "Karmaşık fikirleri kağıda dökmeye çalışırken boğulmak.",
        "solution": "Oyunun üç mekaniğinden ikisini acımadan sil; tek bir güçlü fikri parlatmak her zaman daha iyidir."
      },
      {
        "reason": "Sürekli yeni test oyuncusu bulmakta zorlanmak.",
        "solution": "Yerel kutu oyunu kafelerindeki tasarımcı buluşmalarına katıl veya 10 dakikalık hızlı oyunlar tasarlayarak daha kolay test et."
      }
    ]
  },
  "kacis-odasi-tasarimi": {
    "shortDescription": "Şifreli kilitler, gizli mektuplar ve mantık bulmacalarını birbirine bağlayarak kendi evinde arkadaşların için nefes kesen bir kaçış oyunu kurgulayabilirsin. Hem hikâye anlatıcılığı hem de fiziksel problem kurma becerisini birleştiren son derece sosyal bir tasarım uğraşıdır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.75,
      "mental_focus": 0.85,
      "creativity": 0.9,
      "physical_movement": 0.25,
      "discovery_curation": 0.5,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 50,
      "starter_kit": [
        {
          "item": "3 veya 4 haneli şifreli asma kilit ve küçük kilitlenebilir kutu",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Kilit açma anındaki fiziksel tatmin oyuncuları oyuna hemen bağlar."
        },
        {
          "item": "Kalın karton, renkli zarflar ve keçeli kalem seti",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "İpucu kartları, harita parçaları ve kesilebilir şablonlar için temel malzemedir."
        },
        {
          "item": "UV (morötesi) mini fener ve görünmez mürekkepli kalem",
          "is_mandatory": false,
          "approx_cost": 190,
          "note": "Gizli mesajları ortaya çıkarmada klasik ama çok sevilen bir sürpriz ekler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Kilitli 15 Dakikalık Masaüstü Mini Kaçış Kutusu",
      "duration_minutes": 25,
      "materials_needed": "Şifreli kilit veya kapalı zarf, 3 parça A4 kâğıt, makas, kalem",
      "home_alternative": "Asma kilidin yoksa son ödül zarfını bantlayıp üzerine 4 haneli şifre sorusu yaz; doğru cevabı söyleyen kişi zarfı açma hakkı kazansın.",
      "steps": [
        "Oyunu tersinden kur: Önce 4 haneli final şifreni belirle (örneğin 4-7-2-9) ve ödülü kutuya kilitle.",
        "İlk iki rakamı buldurmak için kartondan penceresi kesilmiş bir şablon (maske) hazırla; bir mektubun üzerine koyunca '4' ve '7' ortaya çıksın.",
        "Diğer iki rakam için odadaki tanıdık bir nesneye veya kısa bir Sezar şifresine bağlı bir bilmece kartı yaz.",
        "Sembollerle bu iki adımın hangi sırayla birleştirileceğini (örneğin önce kare, sonra üçgen rakamları) görsel olarak işaretle.",
        "Hazırladığın mini kutuyu bir ev arkadaşına veya aile üyesine verip hiç konuşmadan nasıl çözdüğünü gözlemle."
      ],
      "success_criterion": "Test oyuncusunun dışarıdan yardım almadan 15 dakika içinde kilidi açabilmesi.",
      "expected_outcome": "Tersine mühendislik ve bulmaca bağımlılık şeması (puzzle dependency chart) mantığını deneyimlemek.",
      "safety_note": "Elektrik prizlerinin veya yüksek raf eşyalarının içine asla ipucu saklama; oyuncuların güvenli sınırlar içinde arama yapacağını baştan belirt."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tema ve Final Hedefi",
        "goal": "Oyuncunun neden odada olduğunu açıklayan kısa bir hikâye kurmak",
        "duration_minutes": 20,
        "activity": "Mekân ve kitleye uygun bir tema (örneğin 'Kayıp Kütüphane') ve tek cümlelik çıkış amacı yaz."
      },
      {
        "day": 2,
        "title": "Bulmaca Bağımlılık Akışı",
        "goal": "Hangi ipucunun hangi kilidi açtığını şemayla netleştirmek",
        "duration_minutes": 25,
        "activity": "Üç aşamalı paralel akışı (2 başlangıç ipucu -> 1 ara kilit -> final) kâğıda çiz."
      },
      {
        "day": 3,
        "title": "Görsel ve Fiziksel Şifre Üretimi",
        "goal": "Matematik sorusu sormadan yaratıcı bulmacalar kurmak",
        "duration_minutes": 30,
        "activity": "Kesilmiş harita parçası veya renk-sembol eşleşmeli iki fiziksel bulmaca kartı üret."
      },
      {
        "day": 4,
        "title": "Gözlem ve Arama İpuçları",
        "goal": "Oyunculara küçük keşif anları yaratmak",
        "duration_minutes": 25,
        "activity": "Kitap ayracı veya zarf içi gizli not gibi odada doğal duracak iki saklama noktası hazırla."
      },
      {
        "day": 5,
        "title": "İpucu Sistemi ve Kırmızı Ringalar",
        "goal": "Yanıltıcı fazlalıkları temizleyip ipucu kartları yazmak",
        "duration_minutes": 25,
        "activity": "Her bulmaca için küçük dürtme ve tam çözüm içeren ikişer acil durum ipucu kartı hazırla."
      },
      {
        "day": 6,
        "title": "Tek Kişilik Prova Testi",
        "goal": "Kurguyu başkasına oynatıp takılma noktalarını yakalamak",
        "duration_minutes": 30,
        "activity": "Bir arkadaşını davet et, not alarak sessizce izle ve kafa karıştıran metni sadeleştir."
      },
      {
        "day": 7,
        "title": "Arkadaş Grubuyla Oyun Gecesi",
        "goal": "Tasarladığın ilk ev yapımı kaçış oyununu sunmak",
        "duration_minutes": 40,
        "activity": "Odayı kur, giriş mektubunu oku ve 45 dakikalık fon müziği eşliğinde ekibi içeri al."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde kaçış odası oyunu nasıl tasarlanır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20kacis%20odas%C4%B1%20oyunu%20nasil%20tasarlanir",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to design an escape room puzzle flow (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20design%20an%20escape%20room%20puzzle%20flow",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çözümü sadece kendi bildiğin popüler kültür bilgisine veya zor genel kültür sorularına bağlamak.",
      "Oyunu uzatmak için onlarca alakasız şaşırtmaca (red herring) koyup oyuncunun vaktini çalmak.",
      "İlk kez başkasına test ettirmeden kalabalık bir grupla oynamaya kalkmak."
    ],
    "quit_reasons": [
      {
        "reason": "Fiziksel mekanizma ve elektronik kilit yapmanın maliyetli olduğunu düşünmek.",
        "solution": "Kâğıt katlama, ayna yazısı, ışık filtresi ve basit asma kilitlerle sıfır elektronikle de unutulmaz oyunlar kurabilirsin."
      },
      {
        "reason": "Kurulan oyunun sadece bir kez oynanıp sonra kaldırılması.",
        "solution": "Bulmacaları kutu içine sığacak taşınabilir bir 'kaçış kutusu' formatında yapıp farklı arkadaş gruplarına tekrar oynat."
      },
      {
        "reason": "Oyuncuların bulmacaları senin istediğin sırayla çözmemesi.",
        "solution": "Her kilit ve ipucu arasına net şekil, renk veya numara etiketleri ekleyerek görsel işaret dilini güçlendir."
      }
    ]
  },
  "fantastik-dunya-kurma": {
    "shortDescription": "Haritalar çizip kıtalar şekillendirerek kendi büyü sistemini, kültürlerini, tarihini ve efsanelerini sıfırdan inşa edebilirsin. İster bir roman ister masaüstü rol yapma oyunu için olsun, hayal gücünü tutarlı bir evren mimarisine dönüştüren sınırsız bir uğraştır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.4,
      "mental_focus": 0.75,
      "creativity": 1.0,
      "physical_movement": 0.0,
      "discovery_curation": 0.7,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Noktalı veya çizgisiz kalın dünya tasarım defteri",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Hem metin notları hem de kıta eskizleri için noktalı sayfalar büyük kolaylık sağlar."
        },
        {
          "item": "İnce uçlu siyah çizim kalemleri (0.1 mm ve 0.5 mm)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Dağ, nehir ve kıyı şeridi çizimlerine temiz gravür havası katar."
        },
        {
          "item": "İndeks kartları veya ayraçlı klasör",
          "is_mandatory": false,
          "approx_cost": 85,
          "note": "Şehirleri, fraksiyonları ve karakterleri sonradan kolayca yeniden düzenlemeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Sayfada Bir Şehir Devleti ve Büyü Kuralı Tasarımı",
      "duration_minutes": 25,
      "materials_needed": "A4 veya defter sayfası, kurşun kalem, siyah ince kalem",
      "home_alternative": "Evdeki herhangi bir çizgisiz defter veya fotokopi kâğıdı ve tek bir tükenmez kalemle hemen başlayabilirsin.",
      "steps": [
        "Kâğıdın üst yarısına bir yarımada, bir sıradağ ve dağdan şehre inen tek bir nehir çiz.",
        "Nehrin ağız kısmına bir ticaret şehri yerleştir ve bu şehrin ayakta kalmasını sağlayan ana kaynağı (örneğin tuz madeni veya uçan taş) yaz.",
        "Dünyana tek bir sıra dışı kural ekle ama bedelini de belirle (örneğin 'büyü sadece gece ay ışığında yapılır ama kullanıcının anılarını siler').",
        "Bu kaynağın ve kuralın şehirdeki iki grubu nasıl karşı karşıya getirdiğini üç cümleyle not et.",
        "Şehrin sokaklarından gelen sıradan bir esnafın bir günlük rutinini kısa bir kutucuğa yazarak dünyayı canlandır."
      ],
      "success_criterion": "Coğrafyası, ekonomisi, sıra dışı kuralı ve çatışması birbiriyle tutarlı tek sayfalık bir dünya özeti çıkarmak.",
      "expected_outcome": "Soyut fikirleri birbiriyle bağlantılı, yaşayan bir yerleşim yerine dönüştürmek.",
      "safety_note": "Özel bir tehlikesi yok; kalem ucu açarken maket bıçağı yerine standart kalemtıraş tercih et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kıta Silueti ve Yer Şekilleri",
        "goal": "Doğal görünümlü kıyı, dağ ve nehir yerleşimi çizmek",
        "duration_minutes": 25,
        "activity": "Bir bölgenin harita taslağını kurşun kalemle kurup dağların yağmur gölgelerini işaretle."
      },
      {
        "day": 2,
        "title": "İklim ve Yerleşim Mantığı",
        "goal": "Şehirlerin neden tam olarak orada kurulduğunu belirlemek",
        "duration_minutes": 25,
        "activity": "Haritana üç ana yerleşim yeri ve bunları bağlayan iki eski ticaret yolu ekle."
      },
      {
        "day": 3,
        "title": "Büyü veya Teknoloji Kuralı",
        "goal": "Sınırlamaları ve bedelleri net bir sistem kurgulamak",
        "duration_minutes": 25,
        "activity": "Dünyandaki temel olağanüstü gücün ne yapabildiğini ve ne yapamadığını listele."
      },
      {
        "day": 4,
        "title": "Kültür, Mutfak ve Günlük Yaşam",
        "goal": "Sadece kralları değil sıradan halkın alışkanlıklarını da yazmak",
        "duration_minutes": 25,
        "activity": "Başkentte yenilen tipik bir yemeği, yaygın bir selamlaşmayı ve bir bayramı tasarla."
      },
      {
        "day": 5,
        "title": "Fraksiyonlar ve Çatışma",
        "goal": "Dünyayı durağan bir ansiklopediden dinamik bir sahneye çevirmek",
        "duration_minutes": 30,
        "activity": "Çıkarları çakışan üç grup tanımlayıp aralarındaki gizli ittifakları çiz."
      },
      {
        "day": 6,
        "title": "Kısa Tarih ve Üç Efsane",
        "goal": "Şimdiki zamanı açıklayan geçmiş olayları kurmak",
        "duration_minutes": 25,
        "activity": "Son 200 yılda dünyayı değiştiren üç tarihi dönüm noktasını zaman şeridine diz."
      },
      {
        "day": 7,
        "title": "Haritayı Mürekkepleme ve İsimlendirme",
        "goal": "Tasarımı görsel olarak tamamlamak",
        "duration_minutes": 30,
        "activity": "Harita çizgilerini ince siyah kalemle netleştir, pusula gülü ve bölge isimlerini yaz."
      }
    ],
    "learning_resources": [
      {
        "title": "Fantastik evren ve dünya kurma rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=fantastik%20evren%20ve%20dunya%20kurma%20rehberi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Worldbuilding tips fantasy map and magic systems (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=worldbuilding%20tips%20fantasy%20map%20magic%20systems",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yüzlerce elf veya ejderha alt türü icat edip hepsini tek bir özellikle özetlemek (tek tip kültür hatası).",
      "Büyü sistemine hiçbir sınır ve bedel koymadığı için tüm sorunların büyüyle çözülmesi.",
      "Sürekli yeni bir evren başlatıp hiçbirini ilk şehrin ötesine taşımamak."
    ],
    "quit_reasons": [
      {
        "reason": "Kurulan dünyanın bir roman veya oyun olmadan 'boşa yazıldığı' hissine kapılmak.",
        "solution": "Dünya kurmanın başlı başına bir tasarım sanatı olduğunu kabul et; istersen tek bir arkadaş grubunla bu dünyada tek gecelik masaüstü oyun oynat."
      },
      {
        "reason": "Özel bir dil (conlang) veya gerçek jeoloji bilmeden amatör göründüğünü sanmak.",
        "solution": "Tutarlı ve akılda kalıcı isimler için basit ses kalıpları yeterlidir; gerçekçilikten önce iç tutarlılığı hedefle."
      },
      {
        "reason": "Harita çizim yeteneğinin profesyonel çizerler gibi olmaması.",
        "solution": "Kıyı şeritlerini küçük titrek çizgilerle geçip dağları basit üçgen kümeleriyle çizmek bile harika sonuç verir."
      }
    ]
  },
  "canli-rol-yapma-larp": {
    "shortDescription": "Masadaki zarları bir kenara bırakıp kostümünle, aksesuarlarınla ve beden dilinle oluşturduğun karaktere bizzat bürünebilirsin. Doğaçlama tiyatro ile kolektif hikâye anlatımını fiziksel oyun alanında buluşturan unutulmaz bir topluluk deneyimidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.45,
      "mental_focus": 0.6,
      "creativity": 0.9,
      "physical_movement": 0.75,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Temel karakter kostümü (keten gömlek, pelerin veya kemer-kese seti)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "İlk oyunda dolabındaki düz renk kıyafetleri deri görünümlü bir kemer ve keseyle kolayca dönüştürebilirsin."
        },
        {
          "item": "Güvenli sünger kaplı oyun silahı (boffer) veya karakter aksesuarı",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "Aksiyon odaklı oyunlarda yumuşak köpük ve banttan yapılan güvenli ekipman kullanılır; salon oyunlarında ise bir şapka veya baston yeterlidir."
        },
        {
          "item": "Küçük deri görünümlü oyun içi not defteri ve mühürlü kâğıtlar",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Diğer oyuncularla oyun içi mektup ve sözleşme paylaşmak için harika bir araçtır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "15 Dakikalık Tek Sahne Doğaçlama Karakter Provası",
      "duration_minutes": 20,
      "materials_needed": "Kâğıt, kalem, evdeki kıyafetlerden basit bir aksesuar (şal, ceket veya gözlük)",
      "home_alternative": "Henüz kalabalık bir etkinliğe katılmadan önce bir veya iki arkadaşınla salonda 'Bir hancıyla gizemli bir yolcu' temalı 15 dakikalık masa etrafı doğaçlama sahnesi oynayabilirsin.",
      "steps": [
        "Karakterin için üç kısa bilgi belirle: Mesleği, herkesten sakladığı küçük sırrı ve odadaki başka bir karakterden istediği tek şey.",
        "Evdeki kıyafetlerinden karakterin havasını yansıtan tek bir parça (örneğin omuz şalı veya eski bir şapka) seçip tak.",
        "Aksesuarı taktığın anda oyun moduna geç; normal günlük sesinden biraz daha ağır veya hızlı bir konuşma temposu seç.",
        "Sahneye gir ve diğer oyuncuya (ya da hayali muhataba) kendi amacına ulaşmak için doğrudan bir soru veya teklif yönelt.",
        "Süre dolunca aksesuarı çıkarıp rol dışına çık ve hangi anların doğal aktığını not et."
      ],
      "success_criterion": "Rol dışına çıkmadan ve kendi kimliğine dönmeden en az 10 dakika karakterin ağzından sohbet edebilmek.",
      "expected_outcome": "Sahne korkusunu kırıp oyun içi/oyun dışı ayrımını rahatça yönetebilmek.",
      "safety_note": "Açık alan veya köpük silahlı etkinliklerde göz ve yüz bölgesini asla hedef alma; koşu gerektiren alanlarda uygun tabanlı spor ayakkabı veya bot giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Karakter Çekirdeği ve Kusurlar",
        "goal": "Oynaması kolay ve etkileşime açık bir karakter taslağı yazmak",
        "duration_minutes": 25,
        "activity": "Karakterinin iki güçlü yanını, bir zaafını ve diğer oyunculara soracağı 3 soruyu yaz."
      },
      {
        "day": 2,
        "title": "Evdeki Gardıroptan Kostüm",
        "goal": "Büyük masraf yapmadan silueti dönüştürmek",
        "duration_minutes": 30,
        "activity": "Kemer, kumaş parçası ve düz renk üstlerle katmanlı bir başlangıç kostümü dene."
      },
      {
        "day": 3,
        "title": "Duruş, Ses ve Aksesuar",
        "goal": "Karaktere özgü beden dili oluşturmak",
        "duration_minutes": 20,
        "activity": "Ayna karşısında karakterinin yürüyüşünü, bakışını ve tipik bir cümlesini prova et."
      },
      {
        "day": 4,
        "title": "Güvenli Ekipman ve Oyun Kuralları",
        "goal": "Güvenlik kelimelerini ve çatışma çözümünü öğrenmek",
        "duration_minutes": 25,
        "activity": "Köklü LARP topluluklarının güvenli dövüş ve onay (consent) mekaniklerini oku."
      },
      {
        "day": 5,
        "title": "Oyun İçi Dekor (Prop) Hazırlığı",
        "goal": "Etkileşimi başlatacak fiziksel bir nesne üretmek",
        "duration_minutes": 30,
        "activity": "Çay/kahveyle eskitilmiş kâğıttan karakterine ait bir borç senedi veya harita parçası yap."
      },
      {
        "day": 6,
        "title": "Yerel Topluluk ve Etkinlik Keşfi",
        "goal": "Yakınındaki parlor (salon) veya açık alan LARP gruplarını bulmak",
        "duration_minutes": 20,
        "activity": "Şehrindeki rol yapma kulüplerini araştır veya 3 arkadaşla mini salon senaryosu planla."
      },
      {
        "day": 7,
        "title": "İlk Mini Salon Oyunu",
        "goal": "Diğer oyuncularla canlı sahneye çıkmak",
        "duration_minutes": 40,
        "activity": "Küçük bir grupla 40 dakikalık tek odalı gizem veya diplomasi sahnesini baştan sona oyna."
      }
    ],
    "learning_resources": [
      {
        "title": "LARP nedir nasıl oynanır Türkiye toplulukları (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=larp%20nedir%20nasil%20oynanir%20rol%20yapma",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to start LARPing beginner tips costume and roleplay (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20start%20larping%20beginner%20tips%20roleplay",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk etkinlik için aylarca pahalı zırh yaptırıp aslında sosyal rol yapma kısmından keyif alıp almadığını test etmemek.",
      "Başka oyuncuların kurduğu sahneyi görmezden gelip hep tek başına gizemli köşede durmak.",
      "Karakterler arası tartışmayı gerçek kişisel gerginlik gibi algılayıp oyun sonrası konuşmamak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk kez kalabalık bir grubun içinde doğaçlama yaparken tutukluk yaşamak.",
        "solution": "İlk oyunda lider değil; hancı, haberci veya tüccar gibi diğerleriyle sohbet etmesi kolay bir destek rolü seç."
      },
      {
        "reason": "Şehrinde düzenli açık alan ortaçağ LARP etkinliği bulamamak.",
        "solution": "Büyük kostümler gerektirmeyen 4–8 kişilik 'Parlor LARP' (salon rol yapma) senaryolarını arkadaşlarınla evde düzenle."
      },
      {
        "reason": "Uzun etkinliklerde fiziksel yorgunluk ve hava şartlarından etkilenmek.",
        "solution": "Kostümün içine iklime uygun termal veya nefes alan iç katmanlar giy ve oyun içi matara taşı."
      }
    ]
  },
  "amator-meteoroloji": {
    "shortDescription": "Başını gökyüzüne kaldırıp bulut tiplerini okuyabilir, kendi basit ölçümlerinle basınç, nem ve yağış değişimlerini takip ederek yerel hava tahminleri yapabilirsin. Günlük yürüyüşlerini ve pencereden dışarı bakışını canlı bir doğa gözlem laboratuvarına dönüştüren sakin bir bilim hobisidir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.2,
      "mental_focus": 0.7,
      "creativity": 0.25,
      "physical_movement": 0.3,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Dış ortam uyumlu dijital veya analog termometre-higrometre",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Gölge bir balkon veya pencere dışında gerçek sıcaklık ve nem değişimini ölçmeni sağlar."
        },
        {
          "item": "Ölçekli bahçe/balkon yağış ölçer (plüviyometre)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Düşen yağmurun milimetre cinsinden gerçek miktarını kaydetmek için kullanılır."
        },
        {
          "item": "Hava durumu gözlem günlüğü ve bulut kartları",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Her gün aynı saatte yapılan kısa kayıtlar mevsimlik desenleri ortaya çıkarır."
        },
        {
          "item": "Basınç ölçerli (barometreli) ev tipi hava istasyonu",
          "is_mandatory": false,
          "approx_cost": 2200,
          "note": "Hobiye ısınıp rüzgâr hızı ve barometrik eğilimi otomatik kaydetmek istersen sonradan ekleyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ev Yapımı Yağış Ölçer ve İlk Gökyüzü Gözlem Kaydı",
      "duration_minutes": 20,
      "materials_needed": "Düz kenarlı boş bir cam kavanoz veya şeffaf plastik şişe, cetvel, bant, defter",
      "home_alternative": "Ölçüm cihazın yoksa düz kenarlı bir cam kavanozun dışına milimetrik cetvel bantlayıp balkona koyabilir ve gökyüzü fotoğrafıyla ilk kaydını tutabilirsin.",
      "steps": [
        "Düz kenarlı silindirik bir şeffaf şişenin veya kavanozun yanına sıfır noktası tabana denk gelecek şekilde küçük bir cetvel şeridi bantla.",
        "Kabını ağaç veya çatı saçağının altına girmeyecek şekilde açık bir balkona veya bahçe zeminine sabitle.",
        "Gökyüzüne bakıp bulut örtüsü oranını (örneğin yarı bulutlu), rüzgâr yönünü ve bulutların şeklini defterine yaz.",
        "Ağaç yapraklarının hareketine bakarak Beaufort rüzgâr ölçeğine göre tahmini rüzgâr şiddetini (örneğin 'hafif esinti') ekle.",
        "Bu gözleme dayanarak önümüzdeki 6 saatte havanın açıp açmayacağına dair kendi küçük tahminini not et."
      ],
      "success_criterion": "Yerel gökyüzü, rüzgâr yönü ve sıcaklık verilerini tek bir düzenli gözlem satırına kaydedip sonraki 6 saatle kıyaslamak.",
      "expected_outcome": "Hava olaylarını pasif bir tahminden ibaret görmek yerine bulut ve rüzgâr diliyle okumaya başlamak.",
      "safety_note": "Gök gürültülü sağanak ve şimşekli havalarda açık çatı veya balkonlarda metal çubuk ve cihazlara dokunma, gözlemi kapalı pencere arkasından sürdür."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üç Temel Bulut Ailesi",
        "goal": "Yüksek sirüs, katmanlı stratus ve kabarık kümülüs bulutlarını tanımak",
        "duration_minutes": 15,
        "activity": "Gün içinde üç farklı saatte gökyüzünün fotoğrafını çekip ana bulut tipini adlandır."
      },
      {
        "day": 2,
        "title": "Gölge Ölçüm Noktası Kurulumu",
        "goal": "Doğru sıcaklık ve nem verisi almak için uygun yeri belirlemek",
        "duration_minutes": 20,
        "activity": "Termometre-higrometreni güneş görmeyen havadar bir köşeye yerleştirip ilk 3 saatlik kaydı tut."
      },
      {
        "day": 3,
        "title": "Rüzgâr Yönü ve Beaufort Ölçeği",
        "goal": "Anemometre olmadan çevre işaretleriyle rüzgâr okumak",
        "duration_minutes": 15,
        "activity": "Bayrak, duman veya yaprak hareketlerinden rüzgârın geldiği yönü ve şiddet seviyesini not et."
      },
      {
        "day": 4,
        "title": "Basınç Eğilimi ve Nem İlişkisi",
        "goal": "Havanın yaklaşan yağış veya açıklık sinyallerini okumak",
        "duration_minutes": 20,
        "activity": "Telefonundaki barometre sensöründen veya yerel istasyon verisinden son 12 saatlik basınç eğrisini çiz."
      },
      {
        "day": 5,
        "title": "Küçük Yağış ve Çiy Takibi",
        "goal": "Gece soğuması ile çiy noktası arasındaki bağı gözlemlemek",
        "duration_minutes": 15,
        "activity": "Sabah erken saatte yapraklardaki çiy veya kırağıyı inceleyip gece en düşük sıcaklıkla kıyasla."
      },
      {
        "day": 6,
        "title": "Kendi 12 Saatlik Tahmin Denemen",
        "goal": "Gözlemleri yorumlayıp kendi tahminini sınamak",
        "duration_minutes": 15,
        "activity": "Sabah verilerine ve bulut değişimine göre akşam havanın nasıl olacağını defterine yaz."
      },
      {
        "day": 7,
        "title": "Haftalık Hava Günlüğü Özeti",
        "goal": "Yedi günlük veriyi küçük bir grafiğe dönüştürmek",
        "duration_minutes": 20,
        "activity": "Haftanın en yüksek/düşük sıcaklıklarını ve baskın rüzgâr yönünü tek bir özet sayfasında topla."
      }
    ],
    "learning_resources": [
      {
        "title": "Bulut türleri ve amatör hava tahmini nasıl yapılır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=bulut%20turleri%20ve%20amator%20hava%20tahmini",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Cloud identification and amateur meteorology basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=cloud%20identification%20amateur%20meteorology%20basics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sıcaklığı beton güneşli duvara asılı sensörden ölçüp şehir sıcağını aşırı yüksek kaydetmek.",
      "Yağmur ölçeri duvar dibine veya ağaç altına koyup rüzgâr gölgesi yüzünden eksik ölçüm almak.",
      "Tek bir günlük veriden büyük iklim genellemeleri çıkarmak."
    ],
    "quit_reasons": [
      {
        "reason": "Günlerce güneşli ve bulutsuz durağan hava gidince gözlem yapacak bir şey bulamamak.",
        "solution": "Açık havalarda gece-gündüz sıcaklık farkını, gün batımı renklerini ve nem değişimlerini izlemeye odaklan."
      },
      {
        "reason": "Profesyonel meteoroloji istasyonlarının çok pahalı olduğunu düşünmek.",
        "solution": "Basit bir dış mekân termometresi, kavanoz yağış ölçer ve ücretsiz radar verileriyle bilimsel kalitede gözlem yapabilirsin."
      },
      {
        "reason": "Her gün aynı saatte ölçüm almayı unutup serinin bozulması.",
        "solution": "Ölçümü sabah kahvesini içerken veya akşam eve dönüşte yapılan 2 dakikalık bir rutine bağla."
      }
    ]
  },
  "vatandas-bilimi": {
    "shortDescription": "Profesyonel bir laboratuvara ihtiyaç duymadan kendi mahallendeki doğayı, gökyüzünü veya hava koşullarını gözlemleyerek gerçek bilimsel araştırmalara veri sağlayabilirsin. Meraklı gözlerinle bilimin aktif bir parçası olmak günlük yürüyüşlerine yepyeni bir anlam katar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.15,
      "mental_focus": 0.85,
      "creativity": 0.3,
      "physical_movement": 0.55,
      "discovery_curation": 0.95,
      "digital_making": 0.2,
      "relaxation": 0.6,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Cep boyu gözlem defteri ve kurşun kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki herhangi bir küçük defter ve kalemle hemen saha notları tutmaya başlayabilirsin."
        },
        {
          "item": "Mevcut akıllı telefon kamerası veya kol saati",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Tarih, saat ve görsel kanıt kaydetmek için evdeki mevcut cihazın yeterlidir."
        },
        {
          "item": "10x cep büyüteci (lup)",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Böcek, liken ve bitki dokularını yakından incelemek istediğinde büyük kolaylık sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "15 Dakikalık Mahalle Biyoçeşitlilik Sayımı",
      "duration_minutes": 15,
      "materials_needed": "Küçük defter, kalem, saat",
      "home_alternative": "Dışarı çıkamıyorsan balkondan veya pencereden geçen kuşları ve bulut örtüsünü gözlemleyebilirsin.",
      "steps": [
        "Evinin yakınında tek bir ağaç, park köşesi veya çiçeklik belirle ve saatini not al.",
        "Hava durumunu (açık, parçalı bulutlu, rüzgarlı) defterinin en üstüne yaz.",
        "10 dakika boyunca kıpırdamadan sadece bu alana gelen böcek, kuş veya bitki türlerini say.",
        "Her gözlemin yanına rengini, yaklaşık boyutunu ve davranışını (kondu, uçtu, beslendi) ekle.",
        "Eve döndüğünde gözlemlerini temiz bir tabloya geçir ve sonraki günlerle kıyaslamak üzere sakla."
      ],
      "success_criterion": "En az üç farklı canlı veya doğa gözlemini saat, konum ve davranış notuyla kaydetmiş olman.",
      "expected_outcome": "İlk standartlaştırılmış saha gözlem kaydın ve veri toplama disiplinin.",
      "safety_note": "Tanımadığın bitki, mantar veya böceklere çıplak elle dokunmadan yalnızca uzaktan gözlem yap."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Saha Gözlemi",
        "goal": "Gözlem protokolü oluşturmak",
        "duration_minutes": 15,
        "activity": "Belirlediğin noktada 10 dakikalık canlı veya gökyüzü sayımı yapıp standart formatta kaydet."
      },
      {
        "day": 2,
        "title": "Işık Kirliliği Ölçümü",
        "goal": "Gece gökyüzü netliğini değerlendirmek",
        "duration_minutes": 15,
        "activity": "Akşam açık havada belirli bir takımyıldızdaki görünür yıldız sayısını not al."
      },
      {
        "day": 3,
        "title": "Mikro Habitat İncelemesi",
        "goal": "Küçük ölçekli detayları fark etmek",
        "duration_minutes": 20,
        "activity": "Bir ağacın kabuğundaki veya duvar dibindeki yosun ve liken çeşitliliğini incele."
      },
      {
        "day": 4,
        "title": "Sabah ve Akşam Karşılaştırması",
        "goal": "Zaman dilimine göre değişimi görmek",
        "duration_minutes": 20,
        "activity": "İlk gün seçtiğin noktayı bu kez farklı bir saatte gözlemleyip sayıları karşılaştır."
      },
      {
        "day": 5,
        "title": "Ses Ortamı Haritası",
        "goal": "İşitsel gözlem verisi üretmek",
        "duration_minutes": 15,
        "activity": "5 dakika gözlerini kapatıp duyduğun doğal ve yapay ses kaynaklarını listele."
      },
      {
        "day": 6,
        "title": "Proje Alanı Seçimi",
        "goal": "Düzenli katkı vereceğin temayı belirlemek",
        "duration_minutes": 20,
        "activity": "Kuş, bitki, yağış veya gökyüzü projelerinden sana en yakın olanını seçip kendi haftalık formunu hazırla."
      },
      {
        "day": 7,
        "title": "Haftalık Veri Özeti",
        "goal": "Toplanan notları anlamlı bir rapora dönüştürmek",
        "duration_minutes": 20,
        "activity": "Altı günlük tüm kayıtlarını tek sayfada özetle ve gelecek hafta tekrarlayacağın gözlem noktasını sabitle."
      }
    ],
    "learning_resources": [
      {
        "title": "Vatandaş bilimi nedir ve nasıl başlanır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=vatanda%C5%9F+bilimi+nedir+do%C4%9Fa+g%C3%B6zlemi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to get started with citizen science (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=citizen+science+beginners+guide",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek seferde tüm mahallenin verisini toplamaya çalışıp gözlem alanını çok geniş tutmak.",
      "Tarih, saat ve hava durumu gibi temel metadata bilgilerini yazmayı atlamak.",
      "Sadece nadir türleri arayıp sıradan görünen yerel türlerin kaydını önemsiz saymak."
    ],
    "quit_reasons": [
      {
        "reason": "Gözlem yaparken sıkılmak veya yeterince ilginç bir şeye rastlamadığını düşünmek.",
        "solution": "Veri bilimi sıradan olanın kaydını da ister; 15 dakikalık kısa süreler koy ve değişimi izle."
      },
      {
        "reason": "Tür isimlerini ve bilimsel sınıflandırmaları ezberlemekte zorlanmak.",
        "solution": "İlk ay sadece şekil, renk ve sayı kaydet; isimlendirme zamanla kendi kendine oturur."
      },
      {
        "reason": "Haftalık rutini sürdürüp notları düzenli tutamamak.",
        "solution": "Gözlemi sabah kahvesi veya akşam yürüyüşü gibi mevcut bir alışkanlığına ekle."
      }
    ]
  },
  "soy-agaci-arastirmasi": {
    "shortDescription": "Aile büyüklerinin anılarını, eski fotoğrafları ve resmi kayıtları bir dedektif titizliğiyle birleştirerek köklerinin izini sürebilirsin. Her yeni isim ve tarih, geçmişinle bugünün arasında canlı bir köprü kurar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.35,
      "mental_focus": 0.85,
      "creativity": 0.4,
      "physical_movement": 0.1,
      "discovery_curation": 1.0,
      "digital_making": 0.15,
      "relaxation": 0.55,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "A3 veya büyük boy kareli çizim kâğıdı ve ince uçlu kalem",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Kuşaklar arası bağlantıları görsel bir şema üzerinde rahatça kurmanı sağlar."
        },
        {
          "item": "Arşiv klasörü ve şeffaf dosya föyleri",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Eski belge kopyalarını, röportaj notlarını ve fotoğraf baskılarını düzenlemek için idealdir."
        },
        {
          "item": "Renkli post-it ve ayraç seti",
          "is_mandatory": false,
          "approx_cost": 75,
          "note": "Anne ve baba tarafını farklı renklerle ayırarak karışıklığı önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Kuşaklık Çekirdek Aile Şeması Çıkarma",
      "duration_minutes": 25,
      "materials_needed": "A4 veya A3 kâğıt, kurşun kalem, silgi",
      "home_alternative": "Evdeki herhangi bir çizgisiz defter sayfasını yan çevirerek kullanabilirsin.",
      "steps": [
        "Sayfanın alt ortasına kendi adını, doğum yılını ve doğduğun şehri bir kutucuk içine yaz.",
        "Hemen üst satıra anne ve babanın kutucuklarını çizip aralarına evlilik yılı bilgisini ekle.",
        "Her ikisinin üzerine büyükanne ve büyükbabalarının dört ayrı kutucuğunu yerleştir.",
        "Bildiklerini kesin, tahmin ettiklerini soru işaretiyle işaretleyerek boşlukları belirle.",
        "En büyük aile üyesini arayıp eksik kalan tek bir doğum yeri veya meslek bilgisini sor."
      ],
      "success_criterion": "Kendinle birlikte en az üç kuşağı içeren, eksikleri işaretlenmiş bir temel şemaya sahip olman.",
      "expected_outcome": "Araştırmanın yol haritasını gösteren ilk soy ağacı taslağın.",
      "safety_note": "Aile bireylerinin kişisel kimlik numaralarını ve özel bilgilerini herkese açık ortamlarda paylaşma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üç Kuşaklık Şema",
        "goal": "Mevcut bildiklerini görünür kılmak",
        "duration_minutes": 25,
        "activity": "Kendi bilgilerinle üç kuşaklık ilk soy ağacı taslağını çiz ve soru işaretli boşlukları listele."
      },
      {
        "day": 2,
        "title": "İlk Aile Görüşmesi",
        "goal": "Sözlü tarih verisi toplamak",
        "duration_minutes": 30,
        "activity": "Bir aile büyüğüyle 5 temel soruluk (köy/mahalle, lakaplar, meslekler, göçler, kardeş sayıları) kısa bir sohbet yap."
      },
      {
        "day": 3,
        "title": "Fotoğraf Arkası Okuması",
        "goal": "Görsel belgeleri tarihlemek",
        "duration_minutes": 25,
        "activity": "Evdeki eski fotoğraf albümünden 5 fotoğraf seçip arkalarındaki yazıları, kıyafet ve mekân ipuçlarını not et."
      },
      {
        "day": 4,
        "title": "Kişi Kartları Oluşturma",
        "goal": "Bilgileri standartlaştırmak",
        "duration_minutes": 25,
        "activity": "Büyükbaba ve büyükannelerin için ayrı birer sayfa açıp bildiğin tüm yaşam olaylarını kronolojik sırala."
      },
      {
        "day": 5,
        "title": "Lakap ve Göç İzleri",
        "goal": "Yerel tarih bağlamını yakalamak",
        "duration_minutes": 25,
        "activity": "Ailede anlatılan eski köy adlarını, sülale lakaplarını ve taşınma hikâyelerini bir sayfada topla."
      },
      {
        "day": 6,
        "title": "İkinci Kaynaktan Doğrulama",
        "goal": "Çelişkili bilgileri temizlemek",
        "duration_minutes": 25,
        "activity": "Başka bir akrabaya aynı tarih veya isimleri sorup tutarlılık kontrolü yap."
      },
      {
        "day": 7,
        "title": "Temiz Arşiv Dosyası",
        "goal": "İlk haftanın verisini kalıcı hale getirmek",
        "duration_minutes": 25,
        "activity": "Doğrulanan bilgileri büyük şemana geçir ve belgeleri klasöründeki şeffaf föylere yerleştir."
      }
    ],
    "learning_resources": [
      {
        "title": "Soy ağacı nasıl çıkarılır araştırma yöntemleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=soy+a%C4%9Fac%C4%B1+nas%C4%B1l+%C3%A7%C4%B1kar%C4%B1l%C4%B1r+aile+tarihi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Genealogy research for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=genealogy+family+tree+research+beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bilgiyi nereden aldığını (kaynak kişi veya belge) not etmeden şemaya kesinmiş gibi yazmak.",
      "Soyadı değişimlerini ve evlilik öncesi soyadlarını göz ardı edip kadın kollarını kayıtlarda kaybetmek.",
      "Tek seferde beş-altı kuşak geriye gitmeye çalışıp yakın kuşakların detaylarını atlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Belirli bir kuşaktan sonra yazılı belge bulamayıp tıkanmak.",
        "solution": "Düz hat yerine yan dallara (kardeşler, dayılar, halalar) yönelerek dolaylı ipuçları topla."
      },
      {
        "reason": "Akrabaların geçmiş hakkında konuşmaya çekinmesi.",
        "solution": "Sorgu gibi soru sormak yerine çocukluk anıları veya yemek tarifleri üzerinden sohbet aç."
      },
      {
        "reason": "Notların dağınık kâğıtlarda birikip karışması.",
        "solution": "Her sohbet sonunda bilgileri tek bir ana deftere veya klasöre aktarmadan masadan kalkma."
      }
    ]
  },
  "amator-mikroskopi": {
    "shortDescription": "Çıplak gözle sıradan görünen bir yaprak parçasının, bir damla göl suyunun veya tuz kristalinin içinde gizlenen bambaşka bir evreni keşfedebilirsin. Masa başında odak ayarını yakaladığın an gördüğün hücresel mimari seni hayran bırakacak.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.25,
      "mental_focus": 0.9,
      "creativity": 0.35,
      "physical_movement": 0.1,
      "discovery_curation": 1.0,
      "digital_making": 0.05,
      "relaxation": 0.65,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi optik mikroskop (40x–1000x)",
          "is_mandatory": true,
          "approx_cost": 2450,
          "note": "Metal gövdeli ve kaba-ince ayar düğmeli bir model net odaklamayı çok kolaylaştırır."
        },
        {
          "item": "Cam lam ve lamel seti (50'li paket)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kendi taze örneklerini hazırlayıp incelemek için temel sarf malzemesidir."
        },
        {
          "item": "Plastik damlalık, ince cımbız ve örnek kapları",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Örnekleri ezmeden lama taşımak ve su damlası eklemek için kullanılır."
        },
        {
          "item": "Metilen mavisi veya iyot çözeltisi",
          "is_mandatory": false,
          "approx_cost": 140,
          "note": "Şeffaf hücre çekirdeklerini ve zarlarını belirgin hale getirir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Soğan Zarı Hücre Duvarı Preparatı Hazırlama",
      "duration_minutes": 20,
      "materials_needed": "Optik mikroskop, lam, lamel, cımbız, damlalık, taze soğan",
      "home_alternative": "Henüz mikroskobun yoksa bir damla suyu şeffaf cam üzerine damlatıp güçlü bir el büyüteci veya telefon makro kamerasıyla kristal ve lif dokularını inceleyerek ön pratik yapabilirsin.",
      "steps": [
        "Soğanın iç etli tabakasından cımbızla ince, şeffaf bir zar parçası soy.",
        "Temiz bir lamın tam ortasına damlalıkla tek bir damla musluk suyu koy.",
        "Soğan zarını kıvrılmadan su damlasının içine yay.",
        "Lameli 45 derece açıyla suyun kenarına değdirip hava kabarcığı bırakmadan yavaşça kapat.",
        "Mikroskobu en düşük objektife (4x) al, lamı yerleştir ve ince ayar düğmesiyle dikdörtgen hücre duvarlarını netleştir."
      ],
      "success_criterion": "Birbirine tuğla gibi dizilmiş soğan epidermal hücrelerinin sınırlarını net görebilmen.",
      "expected_outcome": "İlk kendi hazırladığın yaş preparat ve net hücresel görüntü.",
      "safety_note": "Cam lameller çok incedir ve kolay kırılır; kırık camları elinle toplama, kâğıt peçeteye sarıp çöpe at."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Mikroskop Kalibrasyonu",
        "goal": "Odak düğmeleri ve diyaframı tanımak",
        "duration_minutes": 25,
        "activity": "Soğan zarı örneğini 40x ve 100x büyütmelerde inceleyip diyafram ışığını kısarak kontrast değişimini gözlemle."
      },
      {
        "day": 2,
        "title": "Mutfak Kristalleri",
        "goal": "Kuru örnek hazırlamayı öğrenmek",
        "duration_minutes": 20,
        "activity": "Sofra tuzu ve toz şeker tanelerini lamel kullanmadan düşük büyütmede karşılaştır ve şekillerini çiz."
      },
      {
        "day": 3,
        "title": "Tekstil Lifleri",
        "goal": "Doğal ve sentetik dokuları ayırt etmek",
        "duration_minutes": 25,
        "activity": "Pamuk ipliği, saç teli ve sentetik kumaş lifini yan yana lama koyup örgü yapılarını incele."
      },
      {
        "day": 4,
        "title": "Yaprak Altı Gözenekleri",
        "goal": "Bitki stomalarını gözlemlemek",
        "duration_minutes": 30,
        "activity": "Taze bir yaprağın alt yüzeyinden ince bir parça alıp bitki gözeneklerini ara."
      },
      {
        "day": 5,
        "title": "Durgun Su Dünyası",
        "goal": "Mikroskobik hareketi izlemek",
        "duration_minutes": 30,
        "activity": "Vazo veya birikinti suyundan bir damla alıp 100x büyütmede hareketli mikroorganizma veya alg ara."
      },
      {
        "day": 6,
        "title": "Gözlem Eskizi Çizme",
        "goal": "Bilimsel gözlem kaydı tutmak",
        "duration_minutes": 25,
        "activity": "Seçtiğin bir örneği okülerden bakarak defterine daire içinde ölçekli olarak çiz ve büyütme oranını yaz."
      },
      {
        "day": 7,
        "title": "Bakım ve Temizlik",
        "goal": "Optik ekipmanı korumak",
        "duration_minutes": 25,
        "activity": "Lam ve lamelleri yıka, objektif merceklerini lens kâğıdıyla temizle ve mikroskobu toz kılıfıyla kapat."
      }
    ],
    "learning_resources": [
      {
        "title": "Mikroskop kullanımı ve preparat hazırlama (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=mikroskop+nas%C4%B1l+kullan%C4%B1l%C4%B1r+preparat+haz%C4%B1rlama",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Beginner microscopy wet mount slides (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=beginner+microscopy+how+to+make+wet+mount+slide",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yüksek büyütme (40x veya 100x objektif) takılıyken kaba ayar vidasını hızlıca çevirip lameli kırmak.",
      "Objektif merceklerini sıradan tişört veya kâğıt havluyla silip camı çizmek.",
      "Diyaframı sonuna kadar açıp şeffaf hücreleri aşırı ışıkta görünmez hale getirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Görüntü netleştirmekte zorlanıp sürekli bulanık lekeler görmek.",
        "solution": "İlk hafta yüksek büyütme objektifini hiç kullanma; 4x ve 10x ile net görüntü almanın tadını çıkar."
      },
      {
        "reason": "İncelenecek yeni örnek bulamadığını hissetmek.",
        "solution": "Mutfak baharatları, meyve kabukları, küf ve saksı toprağı suyu sınırsız kaynak sunar."
      },
      {
        "reason": "Her seferinde mikroskobu kurup kaldırmanın üşendirici gelmesi.",
        "solution": "Mikroskoba masanın bir köşesinde toz örtüsü altında kalıcı bir yer ayır."
      }
    ]
  },
  "jeoloji-yuruyusleri": {
    "shortDescription": "Doğa yürüyüşlerinde bastığın kayaların, katmanlı yarların ve dere çakıllarının milyonlarca yıllık hikâyesini okumayı öğrenebilirsin. Bir el büyüteciyle taşların kristal yapısına baktığında sıradan bir patika açık hava müzesine dönüşür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.1,
      "mental_focus": 0.8,
      "creativity": 0.2,
      "physical_movement": 0.85,
      "discovery_curation": 1.0,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "10x jeolog el büyüteci (lup)",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Kayaç içindeki mineral tanelerini ve fosil izlerini seçmek için vazgeçilmezdir."
        },
        {
          "item": "Arazi not defteri ve kilitli numune poşetleri",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Taşı nereden bulduğunu yazmadan eve getirirsen bilimsel bağlamı kaybolur."
        },
        {
          "item": "Koruyucu şeffaf iş gözlüğü",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kayaç yüzeylerini incelerken veya taşları birbirine sürterken göz güvenliğini sağlar."
        },
        {
          "item": "Jeolog çekici",
          "is_mandatory": false,
          "approx_cost": 950,
          "note": "İlerleyen aylarda taze kırılma yüzeyi görmek istediğinde edinebilirsin; başlangıçta yerdeki taşlar yeterlidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Farklı Taşla Sertlik ve Doku Analizi",
      "duration_minutes": 25,
      "materials_needed": "Yürüyüşte toplanmış 3 farklı taş, madeni para, çelik çivi veya bıçak ucu, su",
      "home_alternative": "Evdeki saksı veya bahçe taşlarını yıkayıp masada test edebilirsin.",
      "steps": [
        "Birbirinden farklı renk ve dokuda üç taş seçip suyla yıka ve kurula.",
        "Her taşın yüzeyini önce tırnağınla, sonra bakır madeni parayla, ardından çelik bir çiviyle çizmeye çalış.",
        "Çizilme durumuna göre üç taşı en yumuşaktan en serte doğru sırala.",
        "Taşların yüzeyine yakından bakarak tek renkli homojen mi yoksa parlak benekli taneli mi olduklarını defterine yaz.",
        "Taşları bulduğun konumu ve tarihini kâğıt etiketlere yazıp yanlarına koy."
      ],
      "success_criterion": "Üç taşı sertlik derecesine ve yüzey dokusuna göre ayırt edip not edebilmen.",
      "expected_outcome": "Mohs sertlik mantığını uygulamalı kavrayacağın ilk mini kayaç arşivin.",
      "safety_note": "Dik kayalık yamaçların veya yol yarmalarının hemen dibinde gevşek taş düşme riskine karşı kask/mesafe önlemi almadan durma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Taş Toplama ve Yıkama",
        "goal": "Gözlem alanından örnek seçmek",
        "duration_minutes": 35,
        "activity": "Yakın çevrede 30 dakikalık yürüyüşte 4 farklı taş toplayıp temizle ve etiketle."
      },
      {
        "day": 2,
        "title": "Sertlik ve Çizgi Testi",
        "goal": "Temel fiziksel testleri uygulamak",
        "duration_minutes": 25,
        "activity": "Topladığın taşları tırnak, madeni para ve çelik ile çizerek sertlik sırasına diz."
      },
      {
        "day": 3,
        "title": "Üç Ana Kayaç Grubu",
        "goal": "Magmatik, tortul ve metamorfik farkını öğrenmek",
        "duration_minutes": 30,
        "activity": "Katmanlı, kristal taneli ve bantlı yapıların nasıl oluştuğunu şematik olarak defterine çiz."
      },
      {
        "day": 4,
        "title": "Kent Jeolojisi Turu",
        "goal": "Şehirdeki yapı taşlarını tanımak",
        "duration_minutes": 40,
        "activity": "Eski binaların duvarlarındaki mermer, bazalt, traverten veya küfeki taşlarını yerinde incele."
      },
      {
        "day": 5,
        "title": "Büyüteçle Tane Okuması",
        "goal": "El büyütecini doğru odaklamak",
        "duration_minutes": 25,
        "activity": "Lup büyüteci gözüne yakın tutarak taşlardaki mineral parıltılarını ve gözenekleri tarif et."
      },
      {
        "day": 6,
        "title": "Doğal Yüzey Kesiti Gözlemi",
        "goal": "Tabakalanma ve kıvrımları görmek",
        "duration_minutes": 45,
        "activity": "Bir dere kenarında veya güvenli açık arazide kaya katmanlarının eğimini ve renk değişimlerini fotoğrafla."
      },
      {
        "day": 7,
        "title": "Kutu İçi Mini Müze",
        "goal": "Haftalık örnekleri düzenlemek",
        "duration_minutes": 30,
        "activity": "Bölmeli bir kutuya seçtiğin en iyi örnekleri tarih, konum ve kısa doku notlarıyla yerleştir."
      }
    ],
    "learning_resources": [
      {
        "title": "Kayaç türleri ve arazi jeolojisi temelleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kaya%C3%A7+t%C3%BCrleri+nas%C4%B1l+anla%C5%9F%C4%B1l%C4%B1r+jeoloji",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to identify rocks in the field (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how+to+identify+rocks+field+geology+beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çantaya kilolarca taş doldurup dönüş yolunda yorulmak ve evde hepsini karıştırmak.",
      "Sadece parlak veya tuhaf şekilli taşları toplayıp çevredeki ana kayaç yapısını incelememek.",
      "Koruma alanı veya yasaklı kazı bölgelerinden izinsiz numune almak."
    ],
    "quit_reasons": [
      {
        "reason": "Her taşın birbirine benzediğini düşünüp türünü ayırt edememek.",
        "solution": "Önce doğal ortamda değil, kentteki işlenmiş mermer ve kaldırım taşlarında doku farklarını gör."
      },
      {
        "reason": "Yeterli boş vakit veya uzak arazi rotası bulamamak.",
        "solution": "Şehir parkları, sahiller ve eski taş yapılar da harika birer jeoloji dersliğidir."
      },
      {
        "reason": "Evde biriken taşların yer kaplayıp dağınıklık yaratması.",
        "solution": "Her yürüyüşten yalnızca bir avuç içi büyüklüğünde en iyi tek bir örnek getirme kuralı koy."
      }
    ]
  },
  "haritacilik": {
    "shortDescription": "Adım sayımı, pusula açıları ve ölçekli çizimlerle bulunduğun mahallenin, bir parkın veya hayali bir adanın kendi haritasını üretebilirsin. Mekânı kuş bakışı okuyup kâğıda aktarmak yön algını ve görsel belleğini olağanüstü keskinleştirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.7,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.4,
      "discovery_curation": 0.85,
      "digital_making": 0.15,
      "relaxation": 0.6,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 60,
      "starter_kit": [
        {
          "item": "Plaka pusulası ve şeffaf ölçekli cetvel",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Kuzey yönünü ve nesneler arası açıları (kerteriz) hatasız ölçmek için temel araçtır."
        },
        {
          "item": "Milimetrik veya kareli eskiz defteri ve ince uçlu teknik kalem (0.3 mm)",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Kareler ölçek kurmanı ve düzgün hatlar çizmeni çok kolaylaştırır."
        },
        {
          "item": "İnce uçlu renkli harita işaretleme kalemleri",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Yolları, yeşil alanları ve su öğelerini standart sembollerle ayırmanı sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Adım Ölçümüyle Odanın Ölçekli Kuş Bakışı Planı",
      "duration_minutes": 25,
      "materials_needed": "Kareli kâğıt, kurşun kalem, cetvel, silgi",
      "home_alternative": "Pusulan yoksa pencereden güneşin doğduğu veya battığı yönü baz alarak yaklaşık kuzey oku belirleyebilirsin.",
      "steps": [
        "Odanın en uzun ve en kısa duvarını normal adımlarla (veya mezurayla) ölçüp kenara not et.",
        "Kareli kâğıtta her 1 cm'lik iki kareyi 1 metreye denk gelecek şekilde ölçek belirle.",
        "Odanın dış duvarlarını cetvelle çizip kapı ve pencerelerin yerlerini boşluk veya yay olarak işaretle.",
        "Masa, yatak ve dolap gibi büyük mobilyaların yerlerini ölçeğe uygun dikdörtgenlerle ekle.",
        "Köşeye bir kuzey oku, ölçek çubuğu (örneğin 1:50) ve kullandığın işaretleri açıklayan küçük bir lejant çiz."
      ],
      "success_criterion": "Odaya başka biri girdiğinde çizdiğin planla kapı, pencere ve eşyaların yerini hatasız bulabilmesi.",
      "expected_outcome": "Ölçek, kuzey oku ve lejant içeren ilk teknik mekân haritan.",
      "safety_note": "Açık alanda adım ölçümü yaparken yürüyüş yolundan ve trafik akışından uzak dur, kalabalık caddelerde dikkatini dağıtma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Oda Planı ve Ölçek",
        "goal": "Kuş bakışı oran kurmak",
        "duration_minutes": 25,
        "activity": "Kendi odanı ölçerek 1:50 ölçeğinde kuzey oku ve lejantıyla birlikte kareli kâğıda çiz."
      },
      {
        "day": 2,
        "title": "Adım Katsayısı Kalibrasyonu",
        "goal": "Vücudunu ölçüm aracına dönüştürmek",
        "duration_minutes": 20,
        "activity": "Düz bir zeminde belirlediğin 20 metrelik mesafeyi üç kez yürüyüp ortalama adım boyunu hesapla."
      },
      {
        "day": 3,
        "title": "Pusula ile Kerteriz Alma",
        "goal": "Yön ve açı ölçümünü kavramak",
        "duration_minutes": 25,
        "activity": "Bahçede veya parkta durduğun noktadan üç belirgin ağacın veya direğin kuzeye göre açısını ölç."
      },
      {
        "day": 4,
        "title": "Sembol ve Lejant Tasarımı",
        "goal": "Görsel okunurluğu artırmak",
        "duration_minutes": 25,
        "activity": "Bank, çeşme, merdiven, ağaç ve patika için 10 sade harita sembolü tasarlayıp bir sözlük kartı hazırla."
      },
      {
        "day": 5,
        "title": "Küçük Park Saha Krokisi",
        "goal": "Açık alanda veri toplamak",
        "duration_minutes": 30,
        "activity": "Yakınındaki küçük bir parkın yürüyüş yollarını adım sayımı ve pusula açısıyla taslak defterine kaydet."
      },
      {
        "day": 6,
        "title": "Temiz Harita Çizimi",
        "goal": "Taslağı sunum kalitesine taşımak",
        "duration_minutes": 30,
        "activity": "Dünkü saha taslağını masanda ince uçlu teknik kalem ve cetvelle temiz bir sayfaya temize çek."
      },
      {
        "day": 7,
        "title": "Eşyükselti Eğrisi Alıştırması",
        "goal": "Üç boyutlu araziyi iki boyutta göstermek",
        "duration_minutes": 20,
        "activity": "Kâğıt hamuru veya üst üste koyduğun farklı boyda kapakların tepeden görünümünü eşyükselti halkaları olarak çiz."
      }
    ],
    "learning_resources": [
      {
        "title": "Harita okuma pusula ve ölçek kullanımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=harita+okuma+pusula+%C3%B6l%C3%A7ek+kullan%C4%B1m%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Hand drawn mapmaking and cartography basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=hand+drawn+cartography+map+making+basics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Haritayı ölçek belirlemeden çizmeye başlayıp sayfanın ortasında yer bitirmek.",
      "Haritanın her yerine aşırı yazı yazıp sembollerin okunmasını zorlaştırmak.",
      "Kuzey yönünü ve ölçek bilgisini sayfanın üzerinde belirtmeyi unutmak."
    ],
    "quit_reasons": [
      {
        "reason": "Ölçümlerin birbiriyle tam örtüşmemesi ve kapanma hatası çıkması.",
        "solution": "Profesyonel haritacılar bile poligon hatası düzeltmesi yapar; küçük sapmaları normal karşıla."
      },
      {
        "reason": "Çizimlerinin matbaa haritaları kadar kusursuz görünmemesi.",
        "solution": "Önce taslak (kroki) katmanını kurşun kalemle bitir, mürekkebi sadece en son aşamada kullan."
      },
      {
        "reason": "Dışarıda ölçüm yaparken dikkat çekmekten çekinmek.",
        "solution": "Park bankında oturup küçük bir deftere not alıyormuş gibi çalışarak rahatlıkla çizim yapabilirsin."
      }
    ]
  },
  "amator-telsizcilik": {
    "shortDescription": "Elektromanyetik dalgalar ve anten fiziği aracılığıyla başka şehirlerdeki hatta kıtalardaki telsiz operatörleriyle hiçbir internet altyapısına bağlı kalmadan iletişim kurabilirsin. Doğru frekansı yakalayıp ilk çağrı işaretini duyduğun an radyo teknolojisinin büyüsü seni sarar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.4,
      "mental_focus": 0.95,
      "creativity": 0.3,
      "physical_movement": 0.15,
      "discovery_curation": 0.85,
      "digital_making": 0.25,
      "relaxation": 0.45,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 50,
      "starter_kit": [
        {
          "item": "Çift bantlı (VHF/UHF) amatör el telsizi",
          "is_mandatory": true,
          "approx_cost": 1850,
          "note": "Resmi sınavını geçip belge alana kadar cihazı yalnızca dinleme (RX) amacıyla kullanabilirsin."
        },
        {
          "item": "Yedek esnek kazanç anteni",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Standart kısa antene kıyasla uzak röle istasyonlarını çok daha net duymanı sağlar."
        },
        {
          "item": "QSO kayıt defteri ve NATO fonetik alfabe kartı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Duyduğun çağrı işaretlerini, sinyal raporlarını ve frekansları kaydetmek için kullanılır."
        },
        {
          "item": "Harici el mikrofonu",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "Telsizi belde veya sırt çantasında taşırken dinleme ve konuşma konforu sunar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Fonetik Alfabe ve Dinleme (SWL) Kaydı Oluşturma",
      "duration_minutes": 20,
      "materials_needed": "VHF/UHF el telsizi (veya kısa dalga radyo), not defteri, kalem",
      "home_alternative": "Henüz telsiz almadıysan evdeki eski bir FM/AM/SW radyo ile gece saatlerinde uzak istasyonları dinleyip frekans günlüğü tutabilirsin.",
      "steps": [
        "Defterinin ilk sayfasına uluslararası fonetik alfabeyi (A-Alfa, B-Bravo, C-Charlie...) yaz.",
        "Kendi adını ve yaşadığın şehri fonetik alfabeyle yüksek sesle üç kez hatasız oku.",
        "Telsizini pencere kenarına götür ve tarama (scan) modunu açarak bölgedeki aktif amatör röleleri dinle.",
        "Duyduğun bir konuşmadaki operatörlerin çağrı işaretini (örneğin TA2...) ve sinyal kalitesini not et.",
        "Türkiye Amatör Telsizcilik sınavı müfredatındaki temel elektronik ve işletme kurallarından ilk 5 soruyu çöz."
      ],
      "success_criterion": "Bir çağrı işaretini fonetik alfabeden hatasız çözüp tarih, saat ve frekansıyla deftere yazabilmen.",
      "expected_outcome": "İlk dinleme (SWL) günlüğü kaydın ve telsiz işletme disiplinin.",
      "safety_note": "Amatör telsizcilik belgesi olmadan kesinlikle gönderme (PTT) tuşuna basma; cihazın anteni takılı değilken asla çalıştırma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Fonetik Alfabe ve Sınav Planı",
        "goal": "Temel çağrı dilini öğrenmek",
        "duration_minutes": 25,
        "activity": "NATO fonetik alfabesini ezberle ve Türkiye'deki A/B/C sınıfı amatör telsiz sınav başlıklarını incele."
      },
      {
        "day": 2,
        "title": "Frekans Bantlarını Tanıma",
        "goal": "HF, VHF ve UHF farkını kavramak",
        "duration_minutes": 30,
        "activity": "Dalga boyu ile frekans ilişkisini (300/f formülü) defterine çıkar ve yerel amatör bant sınırlarını not et."
      },
      {
        "day": 3,
        "title": "İlk Röle Dinlemesi",
        "goal": "Bölgesel sinyalleri yakalamak",
        "duration_minutes": 30,
        "activity": "Açık alanda veya balkonda yerel röle frekanslarını dinleyip duyduğun 3 çağrı işaretini kaydet."
      },
      {
        "day": 4,
        "title": "Q-Kodları ve RST Sistemi",
        "goal": "Sinyal raporu vermeyi öğrenmek",
        "duration_minutes": 30,
        "activity": "Okunabilirlik, sinyal gücü ve ton (RST) skalasını öğrenip dinlediğin yayınlara puan ver."
      },
      {
        "day": 5,
        "title": "Anten ve Polarizasyon",
        "goal": "Sinyal kalitesini fiziksel olarak iyileştirmek",
        "duration_minutes": 30,
        "activity": "El telsizini dikey ve yatay tutarak aynı istasyonun sinyal gücündeki değişimi gözlemle."
      },
      {
        "day": 6,
        "title": "Temel Güvenlik ve Ohm Kanunu",
        "goal": "Sınav teknik bilgisine hazırlanmak",
        "duration_minutes": 35,
        "activity": "Gerilim, akım, direnç ve basit empedans uyumunu örnek sorularla çalış."
      },
      {
        "day": 7,
        "title": "Deneme Sınavı ve Log Özeti",
        "goal": "İlk hafta birikimini ölçmek",
        "duration_minutes": 30,
        "activity": "25 soruluk bir amatör telsiz deneme testi çöz ve haftalık dinleme günlüğünü düzenle."
      }
    ],
    "learning_resources": [
      {
        "title": "Amatör telsizcilik nedir sınava nasıl hazırlanılır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=amat%C3%B6r+telsizcilik+nedir+s%C4%B1nav+haz%C4%B1rl%C4%B1k",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Amateur radio basics for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=amateur+ham+radio+basics+for+beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Belge almadan amatör frekanslarda veya yasaklı kamu bantlarında mandal basmaya çalışmak.",
      "Anten takılı olmadan telsizi test etmek (cihazın çıkış katını yakabilir).",
      "Tüm sinyalleri sadece evin içindeki kalın beton duvarlar arasında aramak."
    ],
    "quit_reasons": [
      {
        "reason": "Bulunduğun bölgedeki röle frekanslarında az konuşma duyup boş sanmak.",
        "solution": "Amatör telsizciler genellikle akşam saatlerinde ve hafta sonu çevrimlerinde (net) aktif olur; o saatleri dene."
      },
      {
        "reason": "Sınavdaki elektronik sorularından korkup ertelemek.",
        "solution": "Sınav bankasındaki sorular oldukça pratiktir; günde sadece 10 soru çözerek iki haftada hazır olursun."
      },
      {
        "reason": "Ekipman ve anten terimlerinin karmaşık gelmesi.",
        "solution": "İlk aşamada büyük istasyon kurmayı düşünme; sade bir el telsizi ve dinleme günlüğüyle temeli at."
      }
    ]
  },
  "ucak-gozlemciligi": {
    "shortDescription": "Havalimanı yakınlarındaki açık noktalardan veya gökyüzü koridorlarından geçen uçakları motor sesinden, kanat ucu kıvrımından ve kuyruk boyamasından tanımayı öğrenebilirsin. Bir dürbün ve gözlem defteriyle her uçuş senin için çözülecek canlı bir gökyüzü bilmecesine dönüşür.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.85,
      "creativity": 0.2,
      "physical_movement": 0.45,
      "discovery_curation": 1.0,
      "digital_making": 0.05,
      "relaxation": 0.75,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "8x42 kompakt saha dürbünü",
          "is_mandatory": true,
          "approx_cost": 1500,
          "note": "Yüksek irtifadaki kuyruk logolarını ve kanat ucu detaylarını titremeden seçmeni sağlar."
        },
        {
          "item": "Kuyruk numarası ve model kayıt defteri",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Gördüğün uçak tiplerini, havayollarını ve tescil kodlarını listelemek için gereklidir."
        },
        {
          "item": "Güneş şapkası ve polarize güneş gözlüğü",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Parlak gökyüzüne bakarken göz yorgunluğunu azaltır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Beş Uçuşluk Silüet ve Motor Tanıma Kaydı",
      "duration_minutes": 25,
      "materials_needed": "Dürbün (varsa), gözlem defteri, kalem, saat",
      "home_alternative": "Dürbünün yoksa balkondan veya pencereden alçalan uçakları çıplak gözle izleyip kanat altı ışık düzenini ve kuyruk tasarımını çizebilirsin.",
      "steps": [
        "Gökyüzü görüşü açık bir park, tepe veya balkon seç ve gözlem başlangıç saatini yaz.",
        "Geçen her uçağı önce çıplak gözle yakala, ardından dürbünü gözüne getirerek netleştir.",
        "Uçağın çift motorlu mu dört motorlu mu olduğunu, kuyruk rengini ve kanat uçlarının yukarı kıvrık olup olmadığını not et.",
        "Uçağın kabaca hangi yönden gelip hangi yöne gittiğini (örneğin kuzeyden güneye) ekle.",
        "25 dakika sonunda en az üç farklı uçuşun kaydını tutmuş olarak gözlemini sonlandır."
      ],
      "success_criterion": "En az üç uçağın silüet özelliklerini, yönünü ve havayolu/kuyruk rengini kaydedebilmen.",
      "expected_outcome": "İlk havacılık gözlem (spotting) log kaydın.",
      "safety_note": "Güneşe doğru asla dürbünle bakma; havalimanı çevresinde kısıtlı askeri veya sivil güvenlik bölgelerine yaklaşma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dürbün Hakimiyeti",
        "goal": "Hareketli hedefi hızla yakalamak",
        "duration_minutes": 25,
        "activity": "Açık alanda geçen uçakları çıplak gözden dürbüne aktarma pratiği yap ve ilk 3 gözlemi yaz."
      },
      {
        "day": 2,
        "title": "Dar Gövde ve Geniş Gövde",
        "goal": "Temel uçak sınıflarını ayırmak",
        "duration_minutes": 25,
        "activity": "Airbus A320 ve Boeing 737 burun yapılarıyla geniş gövdeli uçakların iniş takımı farklarını şemalaştır."
      },
      {
        "day": 3,
        "title": "Kanat Ucu ve Kuyruk Tasarımı",
        "goal": "Model teşhis ipuçlarını öğrenmek",
        "duration_minutes": 25,
        "activity": "Sharklet, winglet ve düz kanat ucu tiplerini defterine çizip gördüğün uçaklarla eşleştir."
      },
      {
        "day": 4,
        "title": "Kuyruk Tescil Kodları",
        "goal": "Ülke tescil ön eklerini tanımak",
        "duration_minutes": 20,
        "activity": "TC- (Türkiye) ve uluslararası tescil kodlarının gövdenin neresinde yazdığını incele."
      },
      {
        "day": 5,
        "title": "İniş Yaklaşma Hattı Gözlemi",
        "goal": "Rüzgâr yönüne göre pist kullanımını anlamak",
        "duration_minutes": 30,
        "activity": "Uçakların rüzgâra karşı iniş/kalkış düzenini 30 dakikalık oturumda gözlemle."
      },
      {
        "day": 6,
        "title": "Ses ve İrtifa Tahmini",
        "goal": "Motor sesiyle yüksekliği ilişkilendirmek",
        "duration_minutes": 25,
        "activity": "Turboprop ve jet motor seslerini ayırt edip yoğuşma izi (contrail) bırakan uçuşları not al."
      },
      {
        "day": 7,
        "title": "Haftalık Filo Listesi",
        "goal": "Toplanan kayıtları sınıflandırmak",
        "duration_minutes": 30,
        "activity": "Hafta boyunca gördüğün havayolları ve modelleri sayıp en sık rastladığın uçak tipini belirle."
      }
    ],
    "learning_resources": [
      {
        "title": "Uçak gözlemciliği ve model tanıma rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=u%C3%A7ak+modelleri+nas%C4%B1l+tan%C4%B1n%C4%B1r+spotter",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Plane spotting how to identify aircraft (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=plane+spotting+how+to+identify+aircraft+beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk günden çok yüksek büyütmeli (20x gibi) ağır dürbün alıp el titremesinden görüntü kaybetmek.",
      "Güneş konumunu hesaba katmayıp gözlem yaparken ışığı tam karşıdan almak.",
      "Özel mülk veya güvenlik çiti ihlali yapan noktalarda bekleme yapmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yaşadığın yerde yoğun uçuş trafiği olmaması.",
        "solution": "Havalimanı şart değil; yüksek irtifa hava koridorlarından geçen uçakları yoğuşma izlerinden takip edebilirsin."
      },
      {
        "reason": "Tüm beyaz gövdeli uçakların birbirine çok benzemesi.",
        "solution": "Sadece kuyruk ve motor kaportası yerine burun şekline, ön tekerlek konumuna ve kanat ucu kıvrımına bak."
      },
      {
        "reason": "Açık havada uzun süre beklerken üşümek veya sıkılmak.",
        "solution": "Yanına termosunu ve kısa notlar alacağın kompakt bir defter alıp seansları 30 dakikayla sınırla."
      }
    ]
  },
  "tren-gozlemciligi": {
    "shortDescription": "Gar peronlarından veya güvenli hat üstü köprülerden geçen lokomotifleri, vagon tiplerini ve demiryolu sinyalizasyonunu gözlemleyerek rayların dünyasını keşfedebilirsin. Her lokomotifin seri numarasını ve çektiği yükü kaydetmek geçmişle bugünü raylar üzerinde bir araya getirir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.8,
      "creativity": 0.15,
      "physical_movement": 0.5,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "Suya dayanıklı saha kayıt defteri ve kalem",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Lokomotif seri numaralarını, vagon sayılarını ve geçiş saatlerini kaydetmek için kullanılır."
        },
        {
          "item": "Katlanır hafif kamp taburesi",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Yaya üst geçitlerinde veya istasyon dışı güvenli seyir noktalarında rahat beklemeni sağlar."
        },
        {
          "item": "8x21 cep dürbünü",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Uzak makas bölgelerindeki sinyal lambalarını ve lokomotif yan numaralarını okumayı kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İstasyon Geçişi ve Katar (Vagon Dizisi) Kaydı",
      "duration_minutes": 25,
      "materials_needed": "Kayıt defteri, kalem, saat",
      "home_alternative": "Yakınında aktif bir demiryolu hattı yoksa seyahat ettiğin bir tramvay veya banliyö hattındaki sinyal direklerini, makasları ve durak tabelalarını gözlemleyerek başlayabilirsin.",
      "steps": [
        "Kamuya açık güvenli bir istasyon peronunda sarı güvenlik çizgisinin gerisinde veya bir yaya üst geçidinde yerini al.",
        "Geçen ilk trenin yönünü ve tam geçiş saatini defterine yaz.",
        "Lokomotifin elektrikli (pantograflı/havai hatlı) mi yoksa dizel mi olduğunu kontrol et.",
        "Arkadaki yolcu veya yük vagonlarının sayısını ve tipini (yolcu, konteyner, sarnıç, açık vagon) not al.",
        "Tren geçtikten sonra ray kenarındaki sinyal lambasının hangi renge döndüğünü gözlemleyerek kaydını tamamla."
      ],
      "success_criterion": "Bir tren katarının saatini, çekiş türünü ve tam vagon dökümünü hatasız kaydetmen.",
      "expected_outcome": "İlk demiryolu gözlem ve katar analiz kaydın.",
      "safety_note": "Sarı güvenlik şeridini asla geçme, raylara inme ve tren geçişi sırasında oluşan hava akımına karşı mesafeni koru."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Katar Kaydı",
        "goal": "Güvenli gözlem noktasından veri tutmak",
        "duration_minutes": 25,
        "activity": "En yakın istasyon veya üst geçitten geçen en az bir trenin saat, yön ve vagon sayısını kaydet."
      },
      {
        "day": 2,
        "title": "Lokomotif Sınıflandırması",
        "goal": "Dizel, elektrikli ve yüksek hızlı trenleri tanımak",
        "duration_minutes": 20,
        "activity": "Pantograf, katener teli ve egzoz bacası gibi ayırt edici parçaları defterine çiz."
      },
      {
        "day": 3,
        "title": "Sinyalizasyon Dili",
        "goal": "Demiryolu trafik ışıklarını okumak",
        "duration_minutes": 25,
        "activity": "İstasyon çıkışındaki yeşil, sarı ve kırmızı sinyal lambalarının geçiş öncesi ve sonrası değişimini izle."
      },
      {
        "day": 4,
        "title": "Yük Vagonu Tipleri",
        "goal": "Lojistik yükleri ayırt etmek",
        "duration_minutes": 25,
        "activity": "Kapalı, açık, sarnıç ve platform vagonların hangi yükler için kullanıldığını küçük bir tabloya dök."
      },
      {
        "day": 5,
        "title": "Makas ve Ray Altyapısı",
        "goal": "Ray bileşenlerini incelemek",
        "duration_minutes": 25,
        "activity": "Beton traversleri, balast taşlarını ve makas kollarının çalışma mantığını üst geçitten gözlemle."
      },
      {
        "day": 6,
        "title": "Tarihi Gar Mimarisi",
        "goal": "Demiryolu mirasını keşfetmek",
        "duration_minutes": 30,
        "activity": "Yakınındaki eski bir gar binasının cephe detaylarını, su kulesini veya tarih tabelasını inceleyip notlar al."
      },
      {
        "day": 7,
        "title": "Haftalık Hat Günlüğü",
        "goal": "Gözlemleri düzenli bir arşive çevirmek",
        "duration_minutes": 25,
        "activity": "Haftanın tüm lokomotif numaralarını ve vagon gözlemlerini temiz bir hat defterinde sırala."
      }
    ],
    "learning_resources": [
      {
        "title": "Tren gözlemciliği lokomotif ve vagon türleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=lokomotif+ve+vagon+%C3%A7e%C5%9Fitleri+demiryolu",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Railfanning trainspotting beginners guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=railfanning+trainspotting+beginners+guide",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ray yatağına veya bakım yollarına izinsiz girip kendini ve makinisti tehlikeye atmak.",
      "Gece veya sisli havalarda makinistin dikkatini dağıtacak şekilde flaş kullanmak.",
      "Sadece hızlı trenlere odaklanıp banliyö ve yük katarlarının zengin çeşitliliğini gözden kaçırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Hattın seyrek çalışması yüzünden uzun bekleyişlerden sıkılmak.",
        "solution": "Sefer saatlerini önceden kontrol et ve geçişlerin sıklaştığı aktarma istasyonlarını seç."
      },
      {
        "reason": "Fotoğraf veya kayıt alırken istasyon görevlileriyle yanlış anlaşılma yaşamaktan çekinmek.",
        "solution": "Yalnızca halka açık alanlarda dur, profesyonel ekipman kurma ve güler yüzle hobini paylaş."
      },
      {
        "reason": "Soğuk veya sıcak havalarda dışarıda beklemenin zorlaşması.",
        "solution": "Gözlem süresini tek seferde 30–40 dakika tut ve yakındaki bir üst geçit veya kafe manzaralı noktayı seç."
      }
    ]
  },
  "gemi-gozlemciligi": {
    "shortDescription": "Boğaz kıyılarından, iskelelerden veya sahil yürüyüşlerinden geçen dev yük gemilerini, tankerleri ve yolcu gemilerini gövde hatlarından, vinçlerinden ve bayraklarından tanıyabilirsin. Deniz trafiğinin sessiz akışını okumak sana eşsiz bir dinginlik ve küresel ticaret bilgisi kazandırır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.8,
      "creativity": 0.15,
      "physical_movement": 0.4,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.9,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "10x42 su sıçramasına dayanıklı dürbün",
          "is_mandatory": true,
          "approx_cost": 1690,
          "note": "Açık denizdeki gemi adlarını, IMO numaralarını ve baca amblemlerini okumak için gereklidir."
        },
        {
          "item": "Denizcilik gözlem defteri ve kalem",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Gemi adını, tipini, bayrağını ve yük durumunu (yüklü/boş) kaydetmeni sağlar."
        },
        {
          "item": "Rüzgâr geçirmez defter kılıfı",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Kıyıdaki rüzgârda sayfaların uçuşmasını ve nemlenmesini önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Gemilik Yük Tipi ve Draft (Batma Çizgisi) Analizi",
      "duration_minutes": 25,
      "materials_needed": "Dürbün (varsa), defter, kalem",
      "home_alternative": "Deniz kıyısında değilsen bir göl veya nehirdeki feribot, tekne veya mavnaları izleyip su kesimi ve manevra çizgilerini çizebilirsin.",
      "steps": [
        "Deniz trafiğini net gören bir sahil bankına veya iskeleye otur ve başlangıç saatini yaz.",
        "Geçen ilk üç gemiyi sırayla dürbünle incele ve gövde renkleriyle baca amblemlerini not et.",
        "Güverte üstü donanımına bakarak her geminin sınıfını (konteyner, dökme yük, tanker, Ro-Ro veya yolcu) belirle.",
        "Gövdenin altındaki kırmızı su kesimi boyasının ne kadarının suyun üzerinde kaldığına bakarak geminin dolu mu boş (balast) mu olduğunu tahmin et.",
        "Seyir yönünü ve varsa kılavuz/römorkör eşliğini defterine ekleyerek gözlemi tamamla."
      ],
      "success_criterion": "Üç geminin yük sınıfını ve dolu/boş durumunu su kesimi çizgisine bakarak açıklayabilmen.",
      "expected_outcome": "İlk denizcilik gözlem günlüğün ve gemi silüeti okuma becerin.",
      "safety_note": "Kaygan mendirek kayalıklarının ucuna çıkma; dalgalı havalarda güvenli sahil yürüyüş yolundan ayrılma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Gemi Tiplerini Ayırma",
        "goal": "Temel ticaret gemisi sınıflarını tanımak",
        "duration_minutes": 25,
        "activity": "Konteyner, tanker, dökme yük ve Ro-Ro gemilerinin güverte silüetlerini defterine şema olarak çiz."
      },
      {
        "day": 2,
        "title": "Su Kesimi ve Plimsoll İşareti",
        "goal": "Geminin yük durumunu okumak",
        "duration_minutes": 25,
        "activity": "Kıyıdan geçen gemilerin alt kırmızı gövde görünürlüğüne göre yüklü/boş tahmini yap."
      },
      {
        "day": 3,
        "title": "Baca Amblemleri ve Bayraklar",
        "goal": "Denizcilik şirketlerini tanımak",
        "duration_minutes": 25,
        "activity": "Gördüğün 3 geminin baca rengini, çizgilerini ve kıç bayraklarını çizip not al."
      },
      {
        "day": 4,
        "title": "Seyir Fenerleri Gözlemi",
        "goal": "Gece veya alacakaranlıkta gemi yönünü okumak",
        "duration_minutes": 20,
        "activity": "Gün batımında sancak (yeşil) ve iskele (kırmızı) fenerlerinin konumuna göre geminin gidiş açısını belirle."
      },
      {
        "day": 5,
        "title": "Liman ve Römorkör Manevrası",
        "goal": "Yanaşma operasyonunu anlamak",
        "duration_minutes": 30,
        "activity": "Bir iskele veya liman ağzında römorkörlerin büyük gemiye nasıl yön verdiğini adım adım yaz."
      },
      {
        "day": 6,
        "title": "Hız ve Dümen Suyu",
        "goal": "Gemi hızını görsel izlerden tahmin etmek",
        "duration_minutes": 20,
        "activity": "Baş dalgası ve kıçtaki köpük izine bakarak hızlı konteyner gemisiyle ağır tankeri kıyasla."
      },
      {
        "day": 7,
        "title": "Haftalık Deniz Seyir Defteri",
        "goal": "Gözlemleri temize çekmek",
        "duration_minutes": 25,
        "activity": "Hafta boyunca gördüğün en ilginç gemiyi seçip tarih, saat, tip ve yük durumuyla seyir günlüğünü tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Ticaret gemisi türleri ve denizcilik terimleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=ticaret+gemisi+t%C3%BCrleri+nelerdir+denizcilik",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Shipspotting how to identify cargo ships (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=ship+spotting+types+of+cargo+ships+guide",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Askeri liman veya tersane bölgelerinin yakınında fotoğraf çekmeye çalışmak.",
      "Gemilerin sadece ismine bakıp güverte vinçleri ve kapak yapıları gibi ipuçlarını atlamak.",
      "Dürbün merceklerini deniz tuzundan sonra temizlemeden çantaya koymak."
    ],
    "quit_reasons": [
      {
        "reason": "Açık deniz trafiğinin çok uzaktan geçmesi ve detayların seçilememesi.",
        "solution": "Boğaz daralmaları, liman yaklaşımları veya vapur iskeleleri gemilerin en yakından geçtiği noktalardır."
      },
      {
        "reason": "Gözlemlerin sadece rastgele bakmaktan ibaret kalıp tekrar hissi vermesi.",
        "solution": "Her gemide aynı 5 veriyi (ad, tip, baca, yük durumu, yön) doldurduğun standart bir tablo kullan."
      },
      {
        "reason": "Kötü hava koşullarında kıyıya inememek.",
        "solution": "Yağmurlu günlerde denizcilik terimleri, yük gemisi sınıfları ve seyir kuralları üzerine kısa okumalar yap."
      }
    ]
  },
  "gunes-saati-yapimi": {
    "shortDescription": "Güneşin gökyüzündeki hareketini geometri ve bulunduğun şehrin enlemiyle birleştirerek gölgeden saati okuyan çalışan bir güneş saati tasarlayabilirsin. İlk kez gölge çubuğunun öğle vaktinde tam 12 çizgisini öptüğünü görmek astronomiyi masana taşır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.9,
      "creativity": 0.6,
      "physical_movement": 0.25,
      "discovery_curation": 0.7,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Açıölçer, pergel ve cetvel seti",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Enlem açısına uygun gnomon (gölge çubuğu) ve saat çizgilerini çizmek için şarttır."
        },
        {
          "item": "Kalın mukavva veya ince ahşap plaka",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Saat kadranını ve üçgen gölge çubuğunu kesip monte etmek için kullanılır."
        },
        {
          "item": "Basit manyetik pusula",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Güneş saatini gerçek kuzey doğrultusuna hizalamak için gereklidir."
        },
        {
          "item": "Pirinç çubuk ve su bazlı vernik",
          "is_mandatory": false,
          "approx_cost": 260,
          "note": "İkinci projende dış mekâna dayanıklı kalıcı bir bahçe saati yapmak istersen kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Karton İle İlk Yatay Güneş Saati Prototipi",
      "duration_minutes": 30,
      "materials_needed": "Sert karton (A4 boyutu), açıölçer, cetvel, makas, yapıştırıcı, pusula",
      "home_alternative": "Karton yoksa boş bir dosya kapağı ve üçgen şeklinde katlanmış kalın bir kâğıt da prototip için işini görür.",
      "steps": [
        "A4 boyutundaki sert kartonun ortasından dikey bir kuzey-güney eksen çizgisi (öğle 12 hattı) çek.",
        "Başka bir karton parçasından tabanı dik, eğik kenarı yaşadığın şehrin enlemine (yaklaşık 40 derece) eşit bir dik üçgen (gnomon) kes.",
        "Bu üçgen gnomonu, 40 derecelik ucu güneyde ve dik kenarı kuzeyde olacak şekilde 12 çizgisinin tam üzerine dik yapıştır.",
        "Saati güneşli düz bir zemine koyup pusulayla dik üçgenin yüksek ucunu gerçek kuzeye çevir.",
        "Her saat başında gnomonun düşen gölgesini kalemle işaretleyip yanına saat rakamını yazarak kendi deneysel kadranını oluştur."
      ],
      "success_criterion": "Güneşli günde gnomon gölgesinin işaretlediğin saat çizgileri üzerinde düzenli ilerlemesi.",
      "expected_outcome": "Bulunduğun enleme göre çalışan ilk deneysel yatay güneş saatin.",
      "safety_note": "Güneşin hareketini ölçerken doğrudan güneşe çıplak gözle bakma; yalnızca yere düşen gölgeyi izle."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Gölge Yürüyüşü Deneyi",
        "goal": "Güneş gölgesinin hızını ve yönünü fark etmek",
        "duration_minutes": 20,
        "activity": "Düz bir zemine diktiğin çubuğun gölge ucunu 20 dakika boyunca işaretleyip güneşin hareket yönünü doğrula."
      },
      {
        "day": 2,
        "title": "Enlem Açılı Gnomon Kesimi",
        "goal": "Dünya eksenine paralel çubuk üretmek",
        "duration_minutes": 25,
        "activity": "Yaşadığın şehrin enlemini öğrenip kartondan o açıda düzgün bir dik üçgen gnomon kes."
      },
      {
        "day": 3,
        "title": "Deneysel Kadran İşaretleme",
        "goal": "Gerçek gölgeyle saat çizgilerini kurmak",
        "duration_minutes": 30,
        "activity": "Kuzeye hizaladığın prototipin üzerinde öğle öncesi ve sonrası en az 3 ayrı saatin gölge çizgisini işaretle."
      },
      {
        "day": 4,
        "title": "Trigonometrik Saat Açıları",
        "goal": "Çizgileri hesapla doğrulamak",
        "duration_minutes": 25,
        "activity": "Yatay güneş saati formülünü (tan θ = sin(enlem) × tan(15° × t)) inceleyip çizgilerin neden eşit aralıklı olmadığını gör."
      },
      {
        "day": 5,
        "title": "Ekvatoryal Güneş Saati",
        "goal": "Eşit aralıklı kadran yapısını tanımak",
        "duration_minutes": 25,
        "activity": "İki kâğıt daire ve bir kürdanla her saati 15 derece olan basit bir ekvatoryal güneş saati modeli yap."
      },
      {
        "day": 6,
        "title": "Zaman Denklemi ve Boylam Farkı",
        "goal": "Kol saatiyle farkı hesaplamak",
        "duration_minutes": 20,
        "activity": "Şehrinin boylamı ile Türkiye saat dilimi (45° Doğu) arasındaki sabit dakika farkını kadranın kenarına not et."
      },
      {
        "day": 7,
        "title": "Temiz Kadran Tasarımı",
        "goal": "Estetik ve doğru çalışan sunum modeli",
        "duration_minutes": 25,
        "activity": "Hesapladığın saat çizgilerini temiz ahşap veya kalın mukavva üzerine mürekkeple çizip Roma veya modern rakamlarla tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Güneş saati nasıl yapılır hesaplaması (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=g%C3%BCne%C5%9F+saati+nas%C4%B1l+yap%C4%B1l%C4%B1r+gnomon",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to make an accurate horizontal sundial (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how+to+make+accurate+horizontal+sundial+latitude",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gnomon çubuğunu zemine 90 derece dik koyup saatin her mevsim şaşmasına yol açmak.",
      "Saat çizgilerini 15'er derecelik eşit açılarla çizmek (yalnızca ekvatoryal saatte eşittir, yatay saatte farklıdır).",
      "Güneş saatini manyetik kuzey yerine balkon korkuluğuna paralel koymak."
    ],
    "quit_reasons": [
      {
        "reason": "Trigonometri ve gök mekaniği formüllerinin karmaşık görünmesi.",
        "solution": "Başlangıçta formüle hiç girmeden güneşli bir günde kol saatinle gölgeyi işaretleyerek empirik kadran yap."
      },
      {
        "reason": "Evin güneş almayan cephesinde test yapacak yer bulamamak.",
        "solution": "Öğle vakti güneş alan bir pencere pervazı veya park bankı test için yeterlidir."
      },
      {
        "reason": "Güneş saatinin kol saatiyle aynı dakikayı göstermemesi yüzünden bozuk sanmak.",
        "solution": "Yerel boylam farkını sabit bir not olarak kadranın altına yaz; saatinin güneşin gerçek vaktini gösterdiğini hatırla."
      }
    ]
  },
  "matematiksel-model-yapimi": {
    "shortDescription": "Pergel, cetvel ve kalın kâğıt kullanarak çokyüzlüleri (Platonik cisimleri), fraktal yapıları ve hiperbolik yüzeyleri üç boyutlu fiziksel modellere dönüştürebilirsin. Soyut bir formülün ellerinin arasında simetrik bir heykele dönüşmesi zihnine hem huzur hem de keskin bir uzamsal algı kazandırır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.9,
      "creativity": 0.75,
      "physical_movement": 0.1,
      "discovery_curation": 0.55,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 90,
      "starter_kit": [
        {
          "item": "200 gr renkli fon kartonu paketi (25 yaprak)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Normal fotokopi kâğıdından kalın olduğu için kenarlar eğilmeden keskin çokgen yüzeyler verir."
        },
        {
          "item": "A4 kesim matı, maket bıçağı ve çelik cetvel",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Düzgün açılı kesimler ve katlama çizgilerini bastırarak izlemek (kırım) için kullanılır."
        },
        {
          "item": "Hızlı tutan beyaz kâğıt tutkalı ve pergel",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Klasik öklid çizimleriyle kendi açınımlarını çizmek ve kulakçıkları temiz yapıştırmak için idealdir."
        },
        {
          "item": "Renkli modüler origami kâğıdı (15×15 cm)",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "Tutkal kullanmadan birbirine geçen Sonobe küpleri ve yıldız çokyüzlüler yapmak istediğinde harika çalışır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Pergel Çizimiyle Düzgün Dörtyüzlü (Tetrahedron) Yapımı",
      "duration_minutes": 25,
      "materials_needed": "200 gr karton, pergel, cetvel, kurşun kalem, makas, tutkal",
      "home_alternative": "Kartonun yoksa bir mısır gevreği veya ilaç kutusunun düz kartonunu açıp iç kısmına çizim yapabilirsin.",
      "steps": [
        "Kartonun üzerine 12 cm uzunluğunda yatay bir doğru çiz ve pergelini 6 cm aç.",
        "Doğrunun sol ucundan ve ortasından birer yay çizip üstteki kesişim noktasını birleştirerek iki bitişik 6 cm'lik eşkenar üçgen oluştur.",
        "Üçgenlerin alt ve yan kenarlarına aynı pergel açıklığıyla iki eşkenar üçgen daha ekleyip 4 üçgenlik büyük üçgen açınımını tamamla.",
        "Dışta kalan üç kenara 8 mm genişliğinde yamuk yapıştırma kulakçıkları çiz ve şekli dış sınırından kes.",
        "Üçgenlerin ortak kenarlarını cetvel eşliğinde arkadan hafifçe çizerek katla ve kulakçıkları tutkallayıp dörtyüzlüyü kapat."
      ],
      "success_criterion": "Dört yüzü de eşit, köşeleri tam kapanan ve sallanmayan bir düzgün dörtyüzlü elde etmen.",
      "expected_outcome": "Pergel ve cetvel yardımıyla sıfırdan ürettiğin ilk Platonik cisim.",
      "safety_note": "Maket bıçağıyla çelik cetvel kenarından kesim yaparken parmaklarını mutlaka cetvelin iç kısmında tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düzgün Dörtyüzlü",
        "goal": "Pergelle eşkenar üçgen açınımı kurmak",
        "duration_minutes": 25,
        "activity": "Yukarıdaki adımları izleyerek ilk düzgün dörtyüzlü (tetrahedron) modelini kur."
      },
      {
        "day": 2,
        "title": "Düzgün Sekizyüzlü (Oktahedron)",
        "goal": "Keskin katlama ve kapanış sırası öğrenmek",
        "duration_minutes": 25,
        "activity": "Sekiz eşkenar üçgenlik şerit açınımı çizip sekizyüzlü modelini temizce birleştir."
      },
      {
        "day": 3,
        "title": "Tutkalsız Sonobe Küpü",
        "goal": "Modüler origami tekniğini tanımak",
        "duration_minutes": 25,
        "activity": "6 kare kâğıttan özdeş Sonobe modülleri katlayıp hiç yapıştırıcı kullanmadan bir küp kur."
      },
      {
        "day": 4,
        "title": "Euler Formülünü Doğrulama",
        "goal": "Modellerin topolojik özelliğini incelemek",
        "duration_minutes": 20,
        "activity": "Yaptığın cisimlerin köşe (V), ayrıt (E) ve yüz (F) sayılarını sayıp V − E + F = 2 eşitliğini test et."
      },
      {
        "day": 5,
        "title": "Onikiyüzlü (Dodekahedron) Taslağı",
        "goal": "Düzgün beşgen çizimi öğrenmek",
        "duration_minutes": 30,
        "activity": "Pergel veya açıölçerle (108° iç açı) iki ayrı 6'şar beşgenlik çiçek açınımı çizip kes."
      },
      {
        "day": 6,
        "title": "Onikiyüzlü Montajı",
        "goal": "Çok parçalı kapamayı sabırla tamamlamak",
        "duration_minutes": 30,
        "activity": "Dün kestiğin iki beşgen kümesini yavaşça birleştirerek onikiyüzlü Platonik cismi tamamla."
      },
      {
        "day": 7,
        "title": "Mini Geometri Rafı",
        "goal": "İlk modelleri sergilemek",
        "duration_minutes": 20,
        "activity": "Tüm modellerin altına adlarını ve yüz sayılarını içeren küçük etiket kartları hazırlayıp masana diz."
      }
    ],
    "learning_resources": [
      {
        "title": "Platonik cisimler ve çokyüzlü kâğıt model yapımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=platonik+cisimler+ka%C4%9F%C4%B1t+model+yap%C4%B1m%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Polyhedra paper models and modular origami (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how+to+make+polyhedra+paper+models+platonic+solids",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Katlama yerlerini önceden çizip ezmeden (pilyaj yapmadan) kalın kartonu kıvırmaya çalışmak.",
      "Kulakçıklara aşırı sıvı tutkal sürüp kartonu ıslatmak ve köşelerde taşma yapmak.",
      "Eşit açı yerine göz kararı çizim yapıp kapanmayan yüzeyler üretmek."
    ],
    "quit_reasons": [
      {
        "reason": "Son kapanış aşamasında şeklin bir türlü tam oturmaması.",
        "solution": "Sorun genellikle çizimde 1 mm kaymadan çıkar; ilk haftadan sonra hazır yazıcı şablonları veya modüler origami ile kıyaslama yap."
      },
      {
        "reason": "Tutkallı modellerin parmaklara yapışıp kirli görünmesi.",
        "solution": "Az miktarda tutkalı kürdan ucuyla sür veya tutkal gerektirmeyen Sonobe modüler modellerine geç."
      },
      {
        "reason": "Çok karmaşık yıldız modellerle başlayıp yarıda bırakmak.",
        "solution": "Sadece 4, 6 ve 8 yüzlü modellerde ustalaşmadan 20 veya 30 parçalı yapılara atlama."
      }
    ]
  },
  "etimoloji-arastirmasi": {
    "shortDescription": "Günlük hayatta kullandığın sıradan kelimelerin yüzyıllar boyunca hangi dillerden geçerek, hangi ses ve anlam dönüşümlerine uğrayarak bugüne ulaştığını takip edebilirsin. Her kelimenin arkasında ticaret yollarını, göçleri ve insan düşüncesinin tarihini okumak konuşma dilini bir zaman makinesine çevirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.15,
      "mental_focus": 0.9,
      "creativity": 0.55,
      "physical_movement": 0.0,
      "discovery_curation": 1.0,
      "digital_making": 0.05,
      "relaxation": 0.75,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kapsamlı Türkçe köken bilimi (etimoloji) sözlüğü",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Güvenilir kaynaklarla kelimelerin tarihsel kayıtlarını ve köklerini incelemeni sağlar."
        },
        {
          "item": "Alfabetik fihristli not defteri ve renkli işaretleme kalemleri",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Aynı kökten türeyen kelime ailelerini ve ses değişim kurallarını gruplaman için çok kullanışlıdır."
        },
        {
          "item": "Türkçe deyimler veya yerel ağızlar sözlüğü",
          "is_mandatory": false,
          "approx_cost": 290,
          "note": "Anadolu ağızlarındaki unutulmuş kökleri ve anlam kaymalarını keşfetmeni derinleştirir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kahvaltı Sofrası Kelime Köken Haritası",
      "duration_minutes": 20,
      "materials_needed": "Köken bilimi sözlüğü (veya kütüphane/basılı sözlük), not defteri, iki renk kalem",
      "home_alternative": "Henüz basılı etimoloji sözlüğün yoksa evdeki kapsamlı bir Türkçe sözlükteki köken etiketlerini (Ar., Far., Fr., İt., Tü.) kullanarak ilk sınıflandırmayı yapabilirsin.",
      "steps": [
        "Sabah kahvaltı sofrasından 5 kelime seç (örneğin çay, peynir, ekmek, reçel, zeytin).",
        "Her kelimenin sözlükte yazan dil kökenini ve varsa en eski yazılı biçimini defterine alt alta yaz.",
        "Kelimeleri köken dillerine göre iki ayrı renkle işaretle (örneğin öz Türkçe kökler ve ödünç kelimeler).",
        "Bir kelimenin ilk bilinen anlamıyla bugünkü anlamı arasında fark varsa bu anlam kaymasını tek cümleyle açıkla.",
        "Aynı kökten türemiş en az bir kardeş kelime daha bulup yanına okla bağla."
      ],
      "success_criterion": "Beş günlük kelimenin tarihsel dil kökenini ve varsa anlam değişimini şematik olarak gösterebilmen.",
      "expected_outcome": "Gündelik dile bambaşka bir gözle baktıran ilk tematik etimoloji sayfan.",
      "safety_note": "Özel bir fiziksel riski yok; ancak doğrulanmamış sosyal medya paylaşımlarını bilimsel köken kaynağı olarak kullanmaktan kaçın."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sofradaki Kelimeler",
        "goal": "Temel sözlük etiketlerini okumak",
        "duration_minutes": 20,
        "activity": "Günlük 5 gıda veya eşya kelimesinin köken dilini ve anlam yolculuğunu defterine çıkar."
      },
      {
        "day": 2,
        "title": "Türkçe Kök Ağacı",
        "goal": "Eklemeli dilde türetme mantığını görmek",
        "duration_minutes": 20,
        "activity": "Tek bir eski Türkçe kök (örneğin 'gör-' veya 'yaz-') seçip ondan türeyen 8 güncel kelimeyi dallandır."
      },
      {
        "day": 3,
        "title": "Denizcilik ve Ticaret İzleri",
        "goal": "Kültürel etkileşimleri kelimelerde yakalamak",
        "duration_minutes": 20,
        "activity": "İtalyanca ve Rumcadan Türkçeye geçmiş 5 denizcilik veya mutfak teriminin hikâyesini araştır."
      },
      {
        "day": 4,
        "title": "Anlam Daralması ve Genişlemesi",
        "goal": "Anlam değişim türlerini tanımak",
        "duration_minutes": 15,
        "activity": "Eskiden farklı bir anlam taşırken bugün daralmış veya genişlemiş 3 kelime (örneğin 'oğlan' veya 'ödül') örneği yaz."
      },
      {
        "day": 5,
        "title": "Halk Etimolojisi Tuzağı",
        "goal": "Bilimsel kökeni yakıştırmadan ayırmak",
        "duration_minutes": 20,
        "activity": "Yanlış bilinen popüler bir yer adı veya kelime hikâyesinin gerçek sözlük karşılığını bul."
      },
      {
        "day": 6,
        "title": "Yer Adları (Toponimi)",
        "goal": "Yaşadığın coğrafyanın dil katmanlarını okumak",
        "duration_minutes": 20,
        "activity": "Kendi ilçenin, mahallenin veya yakın bir akarsuyun adının kökenini araştır."
      },
      {
        "day": 7,
        "title": "Haftalık Kelime Kartları",
        "goal": "Öğrenilenleri kalıcı bir koleksiyona dönüştürmek",
        "duration_minutes": 15,
        "activity": "Haftanın en şaşırtıcı 3 kelimesini küçük kartlara özetleyip defterinin kapağına iliştir."
      }
    ],
    "learning_resources": [
      {
        "title": "Etimoloji nedir Türkçe kelimelerin kökenleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=etimoloji+nedir+t%C3%BCrk%C3%A7e+kelimelerin+k%C3%B6kenleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Introduction to etymology and word origins (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=introduction+to+etymology+word+origins+linguistics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İki farklı dilde sesleri benzeyen her kelimeyi aynı kökten geliyor sanmak.",
      "Kelimelerin günümüzdeki yazımını esas alıp yüzyıllar içindeki ses değişimlerini görmezden gelmek.",
      "Etimolojiyi sadece ezber sanıp tarihsel göç ve kültür bağlamını okumamak."
    ],
    "quit_reasons": [
      {
        "reason": "Sözlükteki eski alfabe transkripsiyonlarının ve terimlerin ağır gelmesi.",
        "solution": "Akademik makaleler yerine genel okura hitap eden tematik kelime hikâyeleriyle başla."
      },
      {
        "reason": "Çok fazla kelime arasında kaybolup nereden devam edeceğini bilememek.",
        "solution": "Haftalık temalar belirle: bu hafta mutfak, gelecek hafta renkler, sonraki hafta gökyüzü kelimeleri."
      },
      {
        "reason": "Bilgileri paylaşacak kimse bulamayınca motivasyonun düşmesi.",
        "solution": "Her hafta öğrendiğin en ilginç tek kelime kökenini arkadaş sohbetlerinde kısa bir soru olarak sor."
      }
    ]
  },
  "deneysel-arkeoloji": {
    "shortDescription": "Tarih öncesi insanların taş aletleri nasıl yonttuğunu, elle nasıl ilk çömlekleri biçimlendirdiğini veya bitki liflerinden nasıl ip büktüğünü yalnızca okuyarak değil, bizzat ellerinle deneyerek test edebilirsin. Geçmişin teknolojisini birebir yeniden üretmek, binlerce yıl önceki zanaatkârların zekâsına doğrudan dokunmanı sağlar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1.0,
      "mental_focus": 0.85,
      "creativity": 0.65,
      "physical_movement": 0.6,
      "discovery_curation": 0.9,
      "digital_making": 0.0,
      "relaxation": 0.5,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "Doğal kırmızı veya gri çömlekçi kili (1 kg)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "İlk çağlardaki sucuk (coiling) ve çimdik yöntemiyle çanak yapımını deneyimlemeni sağlar."
        },
        {
          "item": "Kemik veya sert ahşap şekillendirme çubukları ve düz nehir taşı",
          "is_mandatory": true,
          "approx_cost": 190,
          "note": "Kil yüzeyi perdahlamak ve antik dönem bezeme izlerini açmak için kullanılır."
        },
        {
          "item": "Kalın deri iş eldiveni ve koruyucu gözlük",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Doğal lif bükme, ahşap kazıma veya taş sürtme denemelerinde ellerini ve gözlerini korur."
        },
        {
          "item": "İşlenmemiş keten veya kenevir lifi demeti",
          "is_mandatory": false,
          "approx_cost": 130,
          "note": "İki katlı ters büküm (reverse-wrap) yöntemiyle dayanıklı doğal ip üretmek için birebirdir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Neolitik Sucuk Tekniğiyle Perdahlı Küçük Çanak",
      "duration_minutes": 30,
      "materials_needed": "Doğal kil, su kabı, düz pürüzsüz çakıl taşı, ince ahşap dal parçası",
      "home_alternative": "Kil yoksa tuz, un ve suyla hazırlanan sert hamur veya saksı toprağından elenmiş killi çamur ile formu deneyimleyebilirsin.",
      "steps": [
        "Yumruk büyüklüğünde bir kil parçasını elinde yoğurup içindeki hava kabarcıklarını çıkar.",
        "Taban için düz yuvarlak bir disk aç ve kenarlarına rulo yaptığın uzun kil şeritlerini (sucukları) üst üste ekleyerek duvarı yükselt.",
        "Parmaklarınla şeritlerin birleşim yerlerini hem içten hem dıştan sıvazlayarak kaynaştır.",
        "Kil hafifçe sertleşip deri kıvamına gelince düz nehir taşını yüzeye bastırarak dairesel hareketlerle parlat (perdahla).",
        "İnce bir dal ucuyla ağız kenarına basit geometrik çizik bezemeler yapıp gölgede kurumaya bırak."
      ],
      "success_criterion": "Birleşme yerleri ayrılmayan ve nehir taşıyla parlatılmış pürüzsüz yüzeye sahip küçük bir kap elde etmen.",
      "expected_outcome": "Seramik çarkı icat edilmeden önceki binlerce yıllık üretim tekniğinin uygulamalı deneyimi.",
      "safety_note": "Açık alanda taş veya ahşap işlerken mutlaka koruyucu gözlük tak; kuru kil tozunu solumamak için ıslak temizlik yap."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ters Büküm Doğal İp",
        "goal": "Tarih öncesi bağlama teknolojisini öğrenmek",
        "duration_minutes": 25,
        "activity": "Bitki lifi veya kalın doğal ipliklerle iki katlı ters büküm (cordage) tekniğini uygulayıp 30 cm sağlam ip yap."
      },
      {
        "day": 2,
        "title": "Neolitik Çanak Kurulumu",
        "goal": "Çarksız çömlek formu oluşturmak",
        "duration_minutes": 35,
        "activity": "Kil sucuklarıyla küçük bir kâse kur ve birleşme noktalarını ahşap çubukla pürüzsüzleştir."
      },
      {
        "day": 3,
        "title": "Çakıl Taşıyla Perdah",
        "goal": "Sırsız kapta su geçirmezlik mantığını görmek",
        "duration_minutes": 25,
        "activity": "Dün yaptığın yarı kurumuş çanağın dış yüzeyini düz nehir taşıyla parlatıp bezeme aç."
      },
      {
        "day": 4,
        "title": "Doğal Pigment Deneyi",
        "goal": "Mağara ve seramik boyalarını test etmek",
        "duration_minutes": 30,
        "activity": "Kırmızı toprak, odun kömürü ve az miktarda yağ veya su karıştırarak taş yüzeyde kalıcılığı dene."
      },
      {
        "day": 5,
        "title": "Aşındırma ve Delme",
        "goal": "Metal alet olmadan delik açma yöntemini kavramak",
        "duration_minutes": 35,
        "activity": "Yumuşak bir taş veya kabuğu ince kum ve sert bir ahşap çubuk yardımıyla döndürerek oyma pratiği yap."
      },
      {
        "day": 6,
        "title": "Kullanım İzi Gözlemi",
        "goal": "Arkeolojik iz analizini deneyimlemek",
        "duration_minutes": 30,
        "activity": "Çubukla bir dal parçasını kazıdıktan sonra alet ucunda ve ahşapta oluşan çizik yönlerini büyüteçle incele."
      },
      {
        "day": 7,
        "title": "Deney Raporu Oluşturma",
        "goal": "Üretimi bilimsel veriye bağlamak",
        "duration_minutes": 30,
        "activity": "Hafta boyunca yaptığın 3 deneyi malzeme, harcanan süre ve karşılaşılan zorluklarla defterinde raporla."
      }
    ],
    "learning_resources": [
      {
        "title": "Deneysel arkeoloji nedir nasıl yapılır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=deneysel+arkeoloji+nedir+%C3%B6rnekleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Experimental archaeology ancient crafts beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=experimental+archaeology+ancient+pottery+cordage",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Koruyucu gözlük ve eldiven olmadan sert taşları birbirine vurup kıymık sıçratmak.",
      "İçinde modern plastik veya yapıştırıcı bulunan malzemeler kullanıp antik yöntemin kısıtlarını bozmak.",
      "Doğal arkeolojik sit alanlarından taş veya toprak toplamaya çalışmak (kesinlikle yasaktır)."
    ],
    "quit_reasons": [
      {
        "reason": "İlk denemelerde kapların çatlaması veya iplerin gevşemesi.",
        "solution": "Deneysel arkeolojide başarısız olan deneme de değerli bir veridir; neyin neden kırıldığını not edip tekniği değiştir."
      },
      {
        "reason": "Apartman dairesinde toz ve çamurun sorun yaratması.",
        "solution": "İp bükme, dokuma ve küçük kil çalışmalarını eski bir tepsi veya muşamba üzerinde yaparak temizliği kolaylaştır."
      },
      {
        "reason": "Doğru doğal taş veya bitki lifi bulmakta zorlanmak.",
        "solution": "İlk aşamada hobi mağazalarındaki doğal kil ve işlenmemiş keten ipliklerle başlayıp teknikleri oturt."
      }
    ]
  },
  "kitap-kulubu": {
    "shortDescription": "Aynı kitabı farklı gözlerle okuyan insanlarla bir araya gelip karakterlerin kararlarını, yazarın üslubunu ve sende bıraktığı izleri tartışabilirsin. Tek başına sessizce biten bir okuma deneyimi, paylaşıldığında derin bir sohbete ve kalıcı dostluklara dönüşür.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.05,
      "mental_focus": 0.75,
      "creativity": 0.45,
      "physical_movement": 0.1,
      "discovery_curation": 0.8,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 1.0
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "İlk ortak okuma kitabı",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Kütüphaneden ödünç alabilir veya grubun seçtiği kısa bir roman/öykü kitabıyla başlayabilirsin."
        },
        {
          "item": "Yapışkanlı sayfa ayraçları ve küçük okuma defteri",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Buluşmada paylaşmak istediğin alıntıları ve soruları anında işaretlemeni sağlar."
        },
        {
          "item": "Kişisel okuma ışığı veya kitap tutucu",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Akşamları gözünü yormadan günlük bölüm hedefine ulaşmanı kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 Kişilik İlk Mini Kitap Okuma ve Soru Hazırlığı",
      "duration_minutes": 25,
      "materials_needed": "Seçilen kitap (veya kısa bir öykü), kurşun kalem, 3 yapışkanlı ayraç",
      "home_alternative": "Henüz bir kulübe katılmadıysan yakın bir arkadaşınla ikinizde de bulunan aynı kitaptan tek bir öykü seçip üzerine sohbet ederek kulübün çekirdeğini atabilirsin.",
      "steps": [
        "Ortak okumak üzere seçtiğin kitabın ilk 20 sayfasını veya tek bir kısa öyküsünü dikkatle oku.",
        "Seni şaşırtan, güldüren veya durup düşündüren en az iki cümlenin yanına yapışkanlı ayraç koy.",
        "Okuma defterine 'Yazar neden bu detayı özellikle verdi?' gibi yoruma açık bir tartışma sorusu yaz.",
        "Ana karakterin verdiği en önemli kararla ilgili kendi alternatif cevabını tek cümleyle not et.",
        "Buluşmada veya arkadaşınla çay içerken önce işaretlediğin alıntıyı okuyup soruyu ortaya bırak."
      ],
      "success_criterion": "Sadece özet anlatmak yerine yoruma açık bir soru ve alıntıyla sohbete yön verebilmen.",
      "expected_outcome": "İlk aktif okuma notların ve katılımcı kitap sohbeti deneyimin.",
      "safety_note": "Özel bir riski yok; ancak grupta kitabı henüz bitirmemiş kişiler varsa bölüm başı uyarısı yaparak sürprizbozan (spoiler) vermemeye özen göster."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kitap ve Grup Seçimi",
        "goal": "Ulaşılabilir ilk hedefi koymak",
        "duration_minutes": 20,
        "activity": "Mevcut bir kitap kulübüne kaydol veya 2–4 arkadaşınla kısa bir ilk kitap ve buluşma tarihi belirle."
      },
      {
        "day": 2,
        "title": "İlk Bölüm ve Ayraçlar",
        "goal": "Aktif okuma alışkanlığına geçmek",
        "duration_minutes": 25,
        "activity": "Kitabın ilk bölümünü okuyup dikkat çekici iki pasajı yapışkanlı ayraçla işaretle."
      },
      {
        "day": 3,
        "title": "Karakter Analizi Notu",
        "goal": "Kişilerin motivasyonunu sorgulamak",
        "duration_minutes": 25,
        "activity": "Okumaya devam ederken ana karakterin en belirgin çelişkisini defterine üç maddede yaz."
      },
      {
        "day": 4,
        "title": "Atmosfer ve Üslup",
        "goal": "Yazarın anlatım tekniğini fark etmek",
        "duration_minutes": 25,
        "activity": "Anlatıcının bakış açısının (birinci tekil veya gözlemci) metindeki duyguyu nasıl etkilediğini not et."
      },
      {
        "day": 5,
        "title": "Tartışma Soruları Hazırlığı",
        "goal": "Buluşmaya somut katkı götürmek",
        "duration_minutes": 25,
        "activity": "Evet/hayır ile yanıtlanamayacak, farklı görüşler doğuracak 3 açık uçlu kulüp sorusu yaz."
      },
      {
        "day": 6,
        "title": "Okumayı Toparlama",
        "goal": "Buluşma öncesi metni tamamlamak",
        "duration_minutes": 30,
        "activity": "Kalan sayfaları bitir ve tüm kitap için tek cümlelik dürüst bir kapanış değerlendirmesi yaz."
      },
      {
        "day": 7,
        "title": "İlk Buluşma veya Mini Sohbet",
        "goal": "Okumayı topluluk deneyimine dönüştürmek",
        "duration_minutes": 30,
        "activity": "Kulüp buluşmasına katıl (veya arkadaşınla buluş), alıntını paylaş ve gelecek ayın kitabını oyla."
      }
    ],
    "learning_resources": [
      {
        "title": "Kitap kulübü nasıl kurulur ve yürütülür (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kitap+kul%C3%BCb%C3%BC+nas%C4%B1l+kurulur+kitap+tart%C4%B1%C5%9Fma",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to run a great book club discussion (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how+to+run+a+book+club+discussion+questions",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk buluşma için 600 sayfalık ağır bir klasik seçip grubun yarısının okuyamadan vazgeçmesine yol açmak.",
      "Başkalarının yorumlarını dinlemek yerine sadece kendi kitap incelemeni anlatmaya çalışmak.",
      "Farklı edebi zevklere alan açmayıp kitabı beğenmeyenlere karşı savunmacı davranmak."
    ],
    "quit_reasons": [
      {
        "reason": "Okuma temposunun gruptakilerle uyuşmaması ve baskı hissetmek.",
        "solution": "Büyük romanlar yerine her buluşmada tek bir uzun öykü veya deneme okunan bir ritim öner."
      },
      {
        "reason": "Buluşmaların kitap dışındaki sohbetlere kayması.",
        "solution": "İlk 30 dakikayı kesinlikle sadece kitap ve hazırlanan sorulara ayırıp serbest sohbeti sonraya bırak."
      },
      {
        "reason": "Düzenli buluşma saati tutturamayıp grubun dağılması.",
        "solution": "Her ayın örneğin ilk pazarını sabit buluşma günü ilan et ve sadece 2 kişi bile müsaitse buluşmayı iptal etme."
      }
    ]
  },
  "film-kulubu-ve-film-cozumleme": {
    "shortDescription": "Filmleri sadece vakit geçirmek için izlemek yerine kadraj, ses tasarımı ve kurgu tercihlerini fark ederek yeni bir göz kazanabilirsin. Gösterim sonrası yapılan sohbetlerle aynı sahneye başkalarının penceresinden bakmanın keyfini çıkaracaksın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.55,
      "physical_movement": 0.05,
      "discovery_curation": 0.9,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "Sinema not defteri ve kalem",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Gösterim sonrasında aklında kalan sahneleri ve teknik detayları hemen not almanı sağlar."
        },
        {
          "item": "Bağımsız sinema veya kültür merkezi gösterim bileti",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Toplu izleme deneyimi ve moderatörlü söyleşiler için harika bir başlangıçtır."
        },
        {
          "item": "Film okuma giriş kitabı",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Plan ölçekleri, kamera açıları ve renk paleti kavramlarını hızla pekiştirir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Açılış Sahnesi Kadraj ve Ses Çözümlemesi",
      "duration_minutes": 25,
      "materials_needed": "Not defteri, kalem, daha önce izlediğin bir film",
      "home_alternative": "Sinema salonuna gitmeden evde daha önce izlediğin bir filmin ilk 5 dakikasını defterinle analiz edebilirsin.",
      "steps": [
        "İyi bildiğin bir filmin ilk 5 dakikalık açılış bölümünü seç.",
        "İlk 2 dakikayı sesi tamamen kapatarak izle ve sadece kamera hareketleri ile ışık kullanımını yaz.",
        "Aynı bölümü bu kez gözlerini kapatıp yalnızca ses efektleri, müzik ve sessizlik anlarını dinleyerek takip et.",
        "Görüntü ve ses notlarını yan yana koyup ikisinin nasıl bir atmosfer kurduğunu tek cümlede özetle.",
        "Bu çıkarımı bir arkadaşınla veya yerel film kulübü buluşmasında paylaşıp onun fark ettiği detaylarla karşılaştır."
      ],
      "success_criterion": "Bir sahneyi konusunu anlatmadan en az üç görsel veya işitsel öğeyle açıklayabilmek.",
      "expected_outcome": "Görüntü, ses ve kurgunun izleyici duygusunu nasıl yönlendirdiğini gösteren yarım sayfalık somut bir sahne analizi.",
      "safety_note": "Özel bir fiziksel risk yok; kalabalık gösterimlerde çıkış güzergâhını ve salon kurallarını gözetmen yeterli."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Plan Ölçeklerini Tanıma",
        "goal": "Genel, orta ve yakın plan arasındaki duygu farkını görmek",
        "duration_minutes": 25,
        "activity": "Bir filmin ilk sahnesindeki kareleri durdurup plan ölçeklerini defterine listele."
      },
      {
        "day": 2,
        "title": "Sessiz İzleme Deneyi",
        "goal": "Görsel anlatımın diyalogsuz gücünü ölçmek",
        "duration_minutes": 30,
        "activity": "Bir dram veya gerilim sahnesini 10 dakika sessiz izleyip karakterlerin ilişkisini tahmin et."
      },
      {
        "day": 3,
        "title": "Renk Paleti ve Işık",
        "goal": "Sıcak-soğuk renk karşıtlıklarının anlamını yakalamak",
        "duration_minutes": 30,
        "activity": "İki farklı sahnedeki baskın renkleri ve gölge yönünü not al."
      },
      {
        "day": 4,
        "title": "Ses ve Sessizlik Haritası",
        "goal": "Müzik dışındaki ortam seslerinin ritmini fark etmek",
        "duration_minutes": 30,
        "activity": "Diyalogsuz bir sahnedeki tüm arka plan seslerini kronolojik olarak yaz."
      },
      {
        "day": 5,
        "title": "Yönetmen İmzası Araştırması",
        "goal": "Aynı yönetmenin tekrar eden anlatım tercihlerini görmek",
        "duration_minutes": 35,
        "activity": "Seçtiğin bir yönetmenin iki farklı filminden kısa sahneleri kıyasla."
      },
      {
        "day": 6,
        "title": "Buluşma Notlarını Hazırlama",
        "goal": "Kulüp sohbeti için net sorular üretmek",
        "duration_minutes": 30,
        "activity": "Haftanın filmi hakkında üç açık uçlu tartışma sorusu hazırla."
      },
      {
        "day": 7,
        "title": "İlk Kulüp Çözümleme Oturumu",
        "goal": "Gözlemleri toplulukla paylaşıp çoklu okuma yapmak",
        "duration_minutes": 60,
        "activity": "Yerel bir film kulübüne veya arkadaş grubu gösterimine katılıp notlarını tartış."
      }
    ],
    "learning_resources": [
      {
        "title": "Film okuma ve sinema çözümleme temelleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=film%20okuma%20sinema%20%C3%A7%C3%B6z%C3%BCmleme%20dersleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Film analysis cinematography and editing basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=film%20analysis%20cinematography%20editing%20basics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Film çözümlemesini yalnızca özeti tekrarlamak veya 'beğendim/beğenmedim' demekle karıştırmak.",
      "Tek seferde filmin tüm teknik unsurlarını yakalamaya çalışıp izleme keyfini kaybetmek.",
      "Başka yorumları dinlemek yerine kendi teorisini tek doğru kabul etmek."
    ],
    "quit_reasons": [
      {
        "reason": "Sinema terimlerinin aşırı akademik gelip hevesi kırması.",
        "solution": "Terim ezberlemek yerine 'kamera burada neden yaklaştı?' gibi basit gündelik sorularla başla."
      },
      {
        "reason": "Çevrede düzenli toplanan bir film kulübü bulamamak.",
        "solution": "Üç arkadaşınla ayda iki kez bir araya gelip dönüşümlü film seçtiğin küçük bir grup kur."
      },
      {
        "reason": "Uzun filmlere ve tartışmalara her hafta vakit ayıramamak.",
        "solution": "Kısa film geceleriyle başlayıp süreyi ve tartışmayı 45 dakikalık kompakt oturumlarda tut."
      }
    ]
  },
  "dil-degisim-bulusmalari": {
    "shortDescription": "Kitaplardan ezberlediğin kelimeleri gerçek insanlarla sohbet ederken kullanıp konuşma tutukluğunu hızla kırabilirsin. Karşılıklı olarak birbirinize kendi dilinizi öğrettiğin bu buluşmalarda hem yeni kültürler tanır hem de kalıcı dostluklar kurarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.75,
      "creativity": 0.4,
      "physical_movement": 0.1,
      "discovery_curation": 0.7,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Cep tipi kelime ve kalıp defteri",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Sohbet sırasında duyduğun doğal günlük ifadeleri hemen kaydetmek için idealdir."
        },
        {
          "item": "İnce uçlu tükenmez kalem",
          "is_mandatory": true,
          "approx_cost": 40,
          "note": "Defterinle birlikte her buluşmada yanında taşıyacağın temel araç."
        },
        {
          "item": "Kafe veya topluluk mekânı içecek payı",
          "is_mandatory": false,
          "approx_cost": 400,
          "note": "Haftalık buluşmaların yapıldığı kafelerde aylık ortalama çay-kahve bütçesi."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "20+20 Dakika Dengeli Dil Değişim Sohbeti",
      "duration_minutes": 25,
      "materials_needed": "Cep defteri, kalem, 3 sohbet sorusu, saat",
      "home_alternative": "Buluşmaya gitmeden önce bir arkadaşınla veya ailenle sadece hedef dilde 10 dakikalık kahve sohbeti provası yapabilirsin.",
      "steps": [
        "Buluşma partnerinle önce hangi dilde başlayacağınızı ve süreyi 10'ar veya 15'er dakika böleceğinizi kararlaştır.",
        "İlk bölümde yalnızca Türkçe konuşarak partnerinin cümle kurmasına sabırla alan aç.",
        "Sıra hedef dile geçtiğinde defterindeki üç hazırlık sorusundan biriyle sohbeti başlat.",
        "Takıldığın kelimeyi doğrudan sözlüğe bakmadan el kol hareketi veya basit eş anlamlılarla anlatmayı dene.",
        "Sohbet bitiminde o gün öğrendiğin en işlevsel üç yeni kalıbı cep defterine yaz."
      ],
      "success_criterion": "Ana dile hiç geçmeden en az 10 dakika boyunca karşılıklı anlaşılır bir sohbet sürdürebilmek.",
      "expected_outcome": "Konuşma kaygısının azaldığı bir ilk buluşma ve gerçek hayatta kullanılan 3–5 yeni günlük ifade.",
      "safety_note": "İlk kez tanışacağın kişilerle buluşurken her zaman gündüz saatlerini ve kalabalık, halka açık kafeleri tercih et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tanışma ve Konu Kartları",
        "goal": "Sohbet tıkanmalarını önleyen hazır sorular oluşturmak",
        "duration_minutes": 20,
        "activity": "Günlük yaşam, kültür ve hobilerle ilgili 6 açık uçlu soru yaz."
      },
      {
        "day": 2,
        "title": "Sesli Gölgeleme Pratiği",
        "goal": "Telaffuz ve konuşma ritmine ısınmak",
        "duration_minutes": 20,
        "activity": "Kısa bir diyaloğu sesli okuyarak ağzını hedef dilin seslerine alıştır."
      },
      {
        "day": 3,
        "title": "Günlük Anlatım Provası",
        "goal": "Yardımsız 3 dakika konuşabilme pratiği",
        "duration_minutes": 25,
        "activity": "O gün yaptıklarını hedef dilde yüksek sesle anlat."
      },
      {
        "day": 4,
        "title": "Türkçe Öğretme Hazırlığı",
        "goal": "Partnerine faydalı geri bildirim verebilmek",
        "duration_minutes": 20,
        "activity": "Türkçede yabancıların en çok zorlandığı 5 günlük kalıbı ve basit açıklamasını not et."
      },
      {
        "day": 5,
        "title": "Etkinlik ve Grup Seçimi",
        "goal": "Güvenli ve düzenli bir buluşma noktası bulmak",
        "duration_minutes": 25,
        "activity": "Şehrindeki dil değişim kafelerini veya kütüphane kulüplerini araştırıp kayıt ol."
      },
      {
        "day": 6,
        "title": "İlk Buluşma veya Prova",
        "goal": "Gerçek bir konuşma oturumu tamamlamak",
        "duration_minutes": 50,
        "activity": "Seçtiğin buluşmaya katıl ve 20+20 kuralıyla sohbet et."
      },
      {
        "day": 7,
        "title": "Defter Tekrarı",
        "goal": "Buluşmada öğrenilen ifadeleri pekiştirmek",
        "duration_minutes": 25,
        "activity": "Defterine yazdığın yeni kalıplarla 5 özgün cümle kur."
      }
    ],
    "learning_resources": [
      {
        "title": "Yabancı dil konuşma pratiği ve dil değişimi ipuçları (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=dil%20de%C4%9Fi%C5%9Fimi%20konu%C5%9Fma%20prati%C4%9Fi%20tavsiyeleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Language exchange tips how to start speaking (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=language%20exchange%20tips%20speaking%20practice",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Buluşma boyunca dil bilgisi kurallarına takılıp akıcılığı tamamen durdurmak.",
      "Partnerinin hiç Türkçe konuşmasına fırsat vermeden sadece kendi dilini çalışmak.",
      "Gürültülü bir ortam seçip söyleneni duymakta zorlanmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk buluşmada cümle kuramayıp yetersiz hissetmek.",
        "solution": "İlk haftalarda karmaşık fikirler yerine günlük rutinler ve sevdiğin yemekler gibi somut konularda kal."
      },
      {
        "reason": "Sürekli yeni insanlarla aynı tanışma cümlelerini tekrarlamaktan sıkılmak.",
        "solution": "Kafa dengi bulduğun bir veya iki partnerle her hafta aynı gün düzenli devam et."
      },
      {
        "reason": "Karşılıklı dil süresinin adil bölünememesi.",
        "solution": "Telefonun kronometresini masaya koyarak 15 dakikalık net turlar uygula."
      }
    ]
  },
  "munazara": {
    "shortDescription": "Bir fikri sadece yüksek sesle savunmak değil, mantıklı kanıtlarla örüp karşı argümanı nezaketle çürütebilmeyi öğrenebilirsin. Hızlı düşünme, dinleme ve topluluk önünde ikna edici konuşma becerini keskinleştiren dinamik bir zihin sporudur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.95,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.2,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Argüman akış defteri (A5)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Hükümet ve muhalefet argümanlarını iki sütunda paralel takip etmek için kullanılır."
        },
        {
          "item": "İki renkli işaretleme kalemi",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Kendi ana iddialarını ve çürütmen gereken noktaları anında ayırt etmeni sağlar."
        },
        {
          "item": "Mekanik kronometre",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Konuşma sürelerini saniyesi saniyesine yönetmek için pratik bir yardımcıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 Dakikalık Yapılandırılmış Mini Konuşma",
      "duration_minutes": 20,
      "materials_needed": "Defter, iki renkli kalem, kronometre",
      "home_alternative": "Tek başınayken ayna karşısında veya ses kaydı açarak aynı 3 dakikalık konuşma yapısını uygulayabilirsin.",
      "steps": [
        "Net bir önerme seç, örneğin: 'Şehir merkezleri tamamen araç trafiğine kapatılmalıdır.'",
        "Defterini dikey iki sütuna böl; sola 'İddia ve Gerekçe', sağa 'Olası İtiraz ve Cevap' yaz.",
        "Bu önermeyi destekleyen iki ana argüman ve her biri için bir somut örnek belirle.",
        "Kronometreyi 3 dakikaya kur ve kağıda bakmadan giriş, iki argüman ve kısa kapanışla konuşmanı yap.",
        "Ardından karşı tarafı temsilen kendi iki argümanına en sert itirazı 1 dakikada seslendir."
      ],
      "success_criterion": "Süreyi aşmadan iki net argümanı gerekçesi ve örneğiyle sunabilmek.",
      "expected_outcome": "Dağınık fikirleri düzenli bir ikna yapısına dönüştüren ilk 3 dakikalık konuşma akışı.",
      "safety_note": "Fiziksel bir risk yoktur; tartışmalarda kişilere değil fikirlere odaklanarak saygılı sınırları korumak temel kuraldır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İddia-Gerekçe-Etki Modeli",
        "goal": "Bir cümlelik fikri tam argümana dönüştürmek",
        "duration_minutes": 30,
        "activity": "Üç farklı güncel konuda ARE (İddia, Gerekçe, Etki) şablonunu doldur."
      },
      {
        "day": 2,
        "title": "Çift Taraflı Düşünme",
        "goal": "Kendi fikrinin zıt yönünü güçlü biçimde kurmak",
        "duration_minutes": 30,
        "activity": "Çok katıldığın bir görüşe karşı en ikna edici iki argümanı yaz."
      },
      {
        "day": 3,
        "title": "Akış Tutma Pratiği",
        "goal": "Dinlerken hızlı ve düzenli not alabilmek",
        "duration_minutes": 35,
        "activity": "Kısa bir münazara veya fikir tartışması kaydını dinleyip iki sütunlu akış çıkar."
      },
      {
        "day": 4,
        "title": "Çürütme Teknikleri",
        "goal": "Karşı argümanı kökünden veya sonucundan yanıtlamak",
        "duration_minutes": 30,
        "activity": "Dün çıkardığın akıştaki üç iddiaya karşı mantıksal çürütme cümleleri kur."
      },
      {
        "day": 5,
        "title": "Zaman Yönetimi ve Ritim",
        "goal": "3 dakikalık süreyi paniklemeden doldurmak",
        "duration_minutes": 35,
        "activity": "Ses kaydı alarak 3 dakikalık iki farklı konuşma denemesi yap ve hızını kontrol et."
      },
      {
        "day": 6,
        "title": "Bilgi Bankası Oluşturma",
        "goal": "Ekonomi, etik ve hukuk gibi temel alanlarda örnek biriktirmek",
        "duration_minutes": 30,
        "activity": "Tartışmalarda sık geçen beş kavram için gerçek dünya örnekleri listele."
      },
      {
        "day": 7,
        "title": "Kulüp veya Arkadaş Maçı",
        "goal": "Gerçek bir turda takım çalışmasını deneyimlemek",
        "duration_minutes": 50,
        "activity": "Yerel bir münazara kulübüne izleyici/konuşmacı olarak katıl veya 2'ye 2 mini maç yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Parlamenter münazara kuralları ve argüman kurma (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=m%C3%BCnazara%20nasil%20yapilir%20arguman%20kurma",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "British parliamentary debate beginner guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=british%20parliamentary%20debate%20beginner%20guide",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek bir argümanı derinleştirmek yerine beş farklı fikri yüzeysel sıralamak.",
      "Karşı tarafın en zayıf örneğine takılıp asıl mantık çekirdeğini yanıtlamayı unutmak.",
      "Ses tonunu yükseltmeyi ikna gücüyle karıştırmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk maçlarda sürenin ortasında söyleyecek sözün bitmesi.",
        "solution": "Örnek sayısını artır ve her iddianın topluma uzun vadeli etkisini açıklamaya odaklan."
      },
      {
        "reason": "Deneyimli konuşmacıların yanında kendini yetersiz görmek.",
        "solution": "Başlangıçta 'çaylak' veya hazırlık gruplarında eşleşip her oturumda sadece tek bir beceriyi geliştirmeyi hedefle."
      },
      {
        "reason": "Tartışmaların kişisel gerilime dönüşeceğinden endişelenmek.",
        "solution": "Maç sonrası karşı takımla el sıkışıp birbirinizin en beğendiğiniz argümanını tebrik etme alışkanlığı edin."
      }
    ]
  },
  "bilgi-yarismasi-takimi": {
    "shortDescription": "Tarihten popüler kültüre, coğrafyadan bilime uzanan soruları bir takım ruhuyla çözmek hem eğlenceli hem de zihni zinde tutan bir rutindir. Herkesin farklı bir alanda parladığı o masada doğru cevabı bulduğunuz anın heyecanını çok seveceksin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.85,
      "creativity": 0.45,
      "physical_movement": 0.05,
      "discovery_curation": 0.9,
      "digital_making": 0.0,
      "relaxation": 0.5,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 500,
      "starter_kit": [
        {
          "item": "Kategori ve bilgi fişi destesi",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Yeni öğrendiğin ilginç bilgileri ve ülke başkentlerini kısaca özetlemek için idealdir."
        },
        {
          "item": "Tükenmez kalem seti",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Yarışma kâğıtlarını hızlı ve okunaklı doldurmak için yedekli bulundurulur."
        },
        {
          "item": "Haftalık bilgi yarışması mekânı katılım payı",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Genellikle kafe veya sosyal mekânlarda düzenlenen gecelerdeki aylık yeme-içme harcamasıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "10 Soruluk Takım Uzmanlık Dağılımı Testi",
      "duration_minutes": 20,
      "materials_needed": "Bilgi fişleri, kalem, 2-4 kişilik arkadaş grubu",
      "home_alternative": "Dışarı çıkmadan evdeki veya telefondaki üç arkadaşınla 10 soruluk bir sesli/yüz yüze mini tur oynayabilirsin.",
      "steps": [
        "Takım arkadaşlarınla masaya oturup herkesin en güvendiği iki bilgi alanını (örneğin spor, mitoloji, sinema, coğrafya) belirle.",
        "Bir kişinin hazırladığı 10 karışık genel kültür sorusunu sırayla açın.",
        "Her soru okunduğunda doğrudan doğru cevabı aramak yerine 'bu hangi alana giriyor?' sorusuyla o alanın uzmanına söz ver.",
        "Bilmediğiniz sorularda tamamen boş bırakmak yerine ipuçlarından mantıklı eleme yaparak ortak bir tahmine varın.",
        "Tur sonunda kaç soruda takım içi uzmanlığın doğru karar verdirdiğini kontrol edin."
      ],
      "success_criterion": "Takım karar mekanizmasının tek kişinin baskınlığı yerine alan uzmanlığına göre işlemesi.",
      "expected_outcome": "Her üyenin rolünü netleştirdiği, hızlı karar alabilen bir ilk takım dinamiği.",
      "safety_note": "Özel bir risk yok; kalabalık kafe ve sosyal mekânlarda ses seviyesini masayla sınırlı tutmak ortam konforunu korur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Takım Kadrosu ve Alan Seçimi",
        "goal": "Eksik bilgi alanlarını tamamlayan bir ekip kurmak",
        "duration_minutes": 20,
        "activity": "Yakın çevrenden farklı ilgi alanlarına sahip 3 kişiyle grup oluştur."
      },
      {
        "day": 2,
        "title": "Zayıf Alan Keşfi",
        "goal": "En çok puan kaybedilen kategoriyi tespit etmek",
        "duration_minutes": 20,
        "activity": "Kendi başına 20 karışık soru çözüp hangi alanda zorlandığını işaretle."
      },
      {
        "day": 3,
        "title": "Bilgi Fişi Hazırlama",
        "goal": "Sık çıkan temel bilgileri görsel hafızaya almak",
        "duration_minutes": 25,
        "activity": "Başkentler, Nobel sahipleri veya yönetmenler hakkında 15 mini fiş yaz."
      },
      {
        "day": 4,
        "title": "Eleme ve Tahmin Stratejisi",
        "goal": "Tam bilinmeyen sorularda mantık yürütmek",
        "duration_minutes": 20,
        "activity": "Tarih ve etimoloji ipuçlarıyla tarih tahmini alıştırmaları yap."
      },
      {
        "day": 5,
        "title": "Mekân ve Gece Seçimi",
        "goal": "Düzenli bir yerel yarışma bulmak",
        "duration_minutes": 15,
        "activity": "Şehrindeki haftalık bilgi yarışması etkinliklerini araştırıp masa ayırt."
      },
      {
        "day": 6,
        "title": "İlk Gerçek Yarışma Gecesi",
        "goal": "Takım içi iletişimi gerçek ortamda test etmek",
        "duration_minutes": 65,
        "activity": "Takımınla ilk bilgi yarışması gecesine katıl ve tüm turları tamamla."
      },
      {
        "day": 7,
        "title": "Gecenin Analizi",
        "goal": "Kaçan soruları bir sonraki hafta için avantaja çevirmek",
        "duration_minutes": 20,
        "activity": "Yanlış bildiğiniz 5 sorunun arkasındaki hikâyeyi okuyup fişlere ekle."
      }
    ],
    "learning_resources": [
      {
        "title": "Genel kültür bilgi yarışması soruları ve pratik (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=genel%20k%C3%BClt%C3%BCr%20bilgi%20yar%C4%B1%C5%9Fmas%C4%B1%20sorular%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Pub quiz trivia tips and team strategy (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pub%20quiz%20trivia%20tips%20strategy",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Cevabı emin olmadan değiştirip ilk doğru tahmini silmek.",
      "Takım içindeki daha sessiz üyenin doğru bildiği cevabı yeterince dinlememek.",
      "Bilmediği bir soru yüzünden sonraki soruların motivasyonunu düşürmek."
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli son sıralarda kalıp rekabetten soğumak.",
        "solution": "Sıralama yerine her hafta bir önceki puanınızı 2–3 puan geçmeyi hedefleyin."
      },
      {
        "reason": "Takım üyelerinin aynı akşamı ayarlamakta zorlanması.",
        "solution": "4 kişilik ana kadroya ek olarak 2 yedek üye belirleyip eksiksiz katılım sağla."
      },
      {
        "reason": "Soruların sadece ezber bilgisine dayanmasından sıkılmak.",
        "solution": "Ses, görsel ve bağlantı turları içeren yaratıcı formatlı yarışmaları seç."
      }
    ]
  },
  "sozlu-tarih": {
    "shortDescription": "Kitaplara girmemiş gündelik yaşam hikâyelerini, aile büyüklerinin veya mahalle esnafının hafızasını ses kayıtlarıyla geleceğe taşıyabilirsin. Dikkatle dinlemeyi ve doğru soruyu sormayı öğrendikçe her sohbet canlı bir belgeye dönüşür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.45,
      "mental_focus": 0.8,
      "creativity": 0.55,
      "physical_movement": 0.2,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Taşınabilir ses kayıt cihazı veya yaka mikrofonu",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Sohbetin doğal akışını bozmadan temiz ve anlaşılır ses kaydı almanı sağlar."
        },
        {
          "item": "Soru rehberi ve saha defteri",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Görüşme öncesi kronolojiyi ve görüşme sırasındaki isim/tarih notlarını yazmak için gereklidir."
        },
        {
          "item": "Yedek pil ve mikrofon rüzgar süngeri",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Uzun görüşmelerde kayıt kesintisini ve nefes/rüzgar patlamalarını önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "15 Dakikalık Tek Anı Sözlü Tarih Kaydı",
      "duration_minutes": 25,
      "materials_needed": "Ses kayıt cihazı (veya telefon), soru defteri, kalem",
      "home_alternative": "Özel bir kayıt cihazın yoksa telefonunun ses kaydedicisini uçak moduna alıp masanın ortasına koyarak başlayabilirsin.",
      "steps": [
        "Yakın çevrenden bir kişiyle görüşme için sessiz, televizyon ve saat tiktağı olmayan bir oda seç.",
        "Kaydın başında tarih, yer ve görüşülen kişinin izniyle adını kısaca seslendir.",
        "İlk soru olarak 'Evet/Hayır' cevabı olmayan açık bir soru sor, örneğin: 'Çocukluğunuzda mahallede bir akşam nasıl geçerdi?'",
        "Anlatıcı duraksadığında hemen yeni soruya atlama; 4–5 saniye sessiz kalarak detay hatırlamasına izin ver.",
        "Görüşme sonunda en önemli tarih ve özel isimleri defterine not düşüp ses dosyasını yedekle."
      ],
      "success_criterion": "Anlatıcının sözünü kesmeden en az iki somut yer, kişi veya dönem detayı içeren temiz bir kayıt elde etmek.",
      "expected_outcome": "Geleceğe saklanabilir netlikte 10–15 dakikalık ilk sözlü tarih ses belgesi ve özet künyesi.",
      "safety_note": "Kişisel veriler ve mahremiyet esastır; kayıt öncesinde anlatıcının açık onayını al ve paylaşım sınırlarını birlikte belirle."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tema ve Kişi Belirleme",
        "goal": "İlk görüşme için net bir dönem veya meslek odağı seçmek",
        "duration_minutes": 25,
        "activity": "Yakın çevrenden hikâyesini kaydetmek istediğin iki kişiyi ve ana temayı belirle."
      },
      {
        "day": 2,
        "title": "Açık Uçlu Soru Seti",
        "goal": "Duygu ve ayrıntı açan sorular tasarlamak",
        "duration_minutes": 30,
        "activity": "Çocukluk, çalışma hayatı ve şehir değişimi başlıklarında 10 açık uçlu soru hazırla."
      },
      {
        "day": 3,
        "title": "Ses ve Mekân Testi",
        "goal": "Kayıt kalitesini önceden garantiye almak",
        "duration_minutes": 20,
        "activity": "Farklı mikrofon mesafelerinde 1 dakikalık test kayıtları alıp yankıyı kontrol et."
      },
      {
        "day": 4,
        "title": "Ön Görüşme ve İzin",
        "goal": "Anlatıcıyı sürece hazırlamak ve güven kurmak",
        "duration_minutes": 30,
        "activity": "Görüşeceğin kişiye projenin amacını anlat ve eski fotoğraf hazırlamasını rica et."
      },
      {
        "day": 5,
        "title": "İlk Kayıt Oturumu",
        "goal": "Kesintisiz ve doğal bir ana görüşme gerçekleştirmek",
        "duration_minutes": 55,
        "activity": "Soru rehberinle 35–40 dakikalık ilk tam sözlü tarih kaydını yap."
      },
      {
        "day": 6,
        "title": "Dinleme ve Dizin Çıkarma",
        "goal": "Kaydı sonradan aranabilir hale getirmek",
        "duration_minutes": 45,
        "activity": "Kaydı dinleyip her 5 dakikalık bölümde geçen ana konuları zaman damgasıyla yaz."
      },
      {
        "day": 7,
        "title": "Arşivleme ve Teşekkür",
        "goal": "Çift kopya yedekleme ve anlatıcıya dönüş yapmak",
        "duration_minutes": 35,
        "activity": "Ses dosyasını iki farklı ortama yedekle ve bir kopyasını anlatıcıya veya ailesine ulaştır."
      }
    ],
    "learning_resources": [
      {
        "title": "Sözlü tarih görüşmesi nasıl yapılır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=s%C3%B6zl%C3%BC%20tarih%20g%C3%B6r%C3%BC%C5%9Fmesi%20nas%C4%B1l%20yap%C4%B1l%C4%B1r",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Oral history interview techniques and tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=oral%20history%20interview%20techniques",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Anlatıcının sözünü kesip kendi bildiği tarihi düzeltmeye çalışmak.",
      "Telefonu uçak moduna almayıp bildirim sesiyle en kritik anıyı bölmek.",
      "Tüm saatlerce süren kaydı deşifre etmeye çalışıp projeyi yarıda bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Deşifre yazmanın çok uzun sürüp göz korkutması.",
        "solution": "Tüm metni kelime kelime yazmak yerine sadece konu başlıkları ve dakika damgalarıyla zaman dizini çıkar."
      },
      {
        "reason": "Görüşülen kişilerin 'benim hayatımda önemli bir şey yok' diyerek çekinmesi.",
        "solution": "Büyük olaylar yerine gündelik mutfak kültürü, oyunlar ve komşuluk ilişkileri hakkında sorular sor."
      },
      {
        "reason": "Kayıt cihazındaki teknik aksaklık yüzünden bir görüşmenin boşa gitmesi.",
        "solution": "Her görüşmeden önce pil ve hafıza kontrol listeni uygula, mümkünse ikinci bir yedek kayıt aç."
      }
    ]
  },
  "mahalle-tarihi-arastirmasi": {
    "shortDescription": "Her gün önünden geçtiğin binaların, sokak isimlerinin ve eski dükkânların arkasındaki hikâyeleri iz sürerek ortaya çıkarabilirsin. Sokak yürüyüşlerini arşiv taramasıyla birleştiren bu hobi, yaşadığın yeri bambaşka bir gözle görmeni sağlar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.3,
      "mental_focus": 0.8,
      "creativity": 0.45,
      "physical_movement": 0.55,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Cep tipi saha defteri ve kalem",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Sokak adlarını, bina kitabelerini ve esnaftan duyduğun ipuçlarını anında not almanı sağlar."
        },
        {
          "item": "Şeffaf poşet dosyalı arşiv klasörü",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Eski harita çıktıları, kartpostal kopyaları ve mahalle broşürlerini düzenlemek için gereklidir."
        },
        {
          "item": "El büyüteci",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Eski bina alınlıklarındaki yapım yıllarını ve harita baskı detaylarını incelemeyi kolaylaştırır."
        },
        {
          "item": "Şehir içi ulaşım ve müze/kütüphane kartı",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Kent arşivlerine ve çevre semtlere rahatça ulaşmanı sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Sokak Yapı ve İsim İzi Yürüyüşü",
      "duration_minutes": 30,
      "materials_needed": "Cep defteri, kalem, varsa telefon kamerası",
      "home_alternative": "Dışarı çıkamıyorsan yaşadığın mahallenin eski bir haritasıyla güncel sokak listesini karşılaştırıp değişen 5 ismi not edebilirsin.",
      "steps": [
        "Mahallende iyi bildiğin ama hiç dikkatli incelemediğin 300 metrelik bir sokak seç.",
        "Yürürken zemin kat vitrinleri yerine birinci ve ikinci kat pencere kemerlerine, balkon demirlerine ve çatı saçaklarına bak.",
        "Gördüğün tarih levhalarını, eski apartman isimlerini ve çeşme/köşe taşı izlerini defterine adres numarasıyla yaz.",
        "Sokağın en eski esnafından birine girip selam vererek o dükkânın daha önce ne iş yaptığını sor.",
        "Eve döndüğünde topladığın 4–5 ipucunu tek bir sokak özet sayfasında birleştir."
      ],
      "success_criterion": "Aynı sokakta daha önce fark etmediğin en az 3 tarihsel veya mimari detayı belgelemiş olmak.",
      "expected_outcome": "Adresleri, gözlemleri ve ilk yerel ipuçlarını içeren düzenli bir sokak envanter sayfası.",
      "safety_note": "Fotoğraf çekerken özel konutların pencerelerini ve kişilerin yüzlerini izinsiz kadraja alma; trafikte kaldırımda kalmaya özen göster."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Araştırma Sınırını Çizme",
        "goal": "Odaklanılacak 3–4 sokaklık alanı belirlemek",
        "duration_minutes": 25,
        "activity": "Mahallenin basit bir krokisini çizip yürünecek rotayı işaretle."
      },
      {
        "day": 2,
        "title": "Yukarı Bakan Yürüyüş",
        "goal": "Cephe detayları ve yapım tarihlerini belgelemek",
        "duration_minutes": 40,
        "activity": "Rotandaki eski apartman isimlerini ve cephe izlerini deftere kaydet."
      },
      {
        "day": 3,
        "title": "Sokak İsimlerinin Kökeni",
        "goal": "Adlandırma hikâyelerini öğrenmek",
        "duration_minutes": 30,
        "activity": "Mahallendeki 5 sokak veya meydan adının nereden geldiğini kütüphane kaynaklarından araştır."
      },
      {
        "day": 4,
        "title": "Kütüphane ve Kent Arşivi",
        "goal": "Eski dönem harita ve gazetelerine ulaşmak",
        "duration_minutes": 45,
        "activity": "Belediye kent arşivi veya halk kütüphanesinde mahalleyle ilgili kitap ve haritalara bak."
      },
      {
        "day": 5,
        "title": "Eski Esnaf Sohbeti",
        "goal": "Yazılı kaynaklarda olmayan gündelik dönüşümü duymak",
        "duration_minutes": 35,
        "activity": "Bölgenin en kıdemli berberi, fırını veya kırtasiyesiyle 15 dakikalık kısa bir sohbet yap."
      },
      {
        "day": 6,
        "title": "Karşılaştırmalı Harita Dosyası",
        "goal": "Dün ile bugünü aynı sayfada buluşturmak",
        "duration_minutes": 35,
        "activity": "Eski bilgileri krokinin üzerine not edip kaybolmuş yapıları işaretle."
      },
      {
        "day": 7,
        "title": "Mini Mahalle Rotası Çıkarma",
        "goal": "Öğrenilenleri paylaşılabilir bir gezinti notuna dönüştürmek",
        "duration_minutes": 30,
        "activity": "5 duraklı bir mahalle yürüyüş rehberi yazıp bir arkadaşınla yürü."
      }
    ],
    "learning_resources": [
      {
        "title": "Yerel tarih ve kent belleği araştırması (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=mahalle%20tarihi%20kent%20belle%C4%9Fi%20ara%C5%9Ft%C4%B1rmas%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to research local neighborhood history (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20research%20local%20neighborhood%20history",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Söylentileri ikinci bir yazılı veya sözlü kaynakla doğrulamadan kesin gerçek gibi yazmak.",
      "Araştırma yaparken not alınan yapının tam adresini kaydetmeyi unutmak.",
      "Yalnızca büyük anıtlara odaklanıp mahalleyi var eden eski sinema, fırın ve çeşmeleri atlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Eski kayıtlara ulaşmanın zor ve bürokratik gelmesi.",
        "solution": "Resmi tapu arşivleri yerine belediye kent kitaplıkları, eski yerel gazeteler ve kütüphane yıllıklarından başla."
      },
      {
        "reason": "Mahallenin çok değişmiş olması nedeniyle iz bulamamak.",
        "solution": "Tam da bu değişimi belgelemek için aynı köşenin eski ve yeni halini yan yana arşivle."
      },
      {
        "reason": "Yalnız çalışırken motivasyonun düşmesi.",
        "solution": "Komşularla veya yerel yürüyüş gruplarıyla ayda bir 'mahalle keşif yürüyüşü' düzenle."
      }
    ]
  },
  "muze-gezginligi": {
    "shortDescription": "Müzeleri bir günde hızlıca tüketilecek listeler gibi görmek yerine tek bir salona ya da üç esere odaklanarak derinlemesine gezebilirsin. Her ziyareti kısa eskizler ve kişisel notlarla birleştirdiğinde sanat ve tarih çok daha yakın hissettirir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.65,
      "creativity": 0.55,
      "physical_movement": 0.5,
      "discovery_curation": 0.95,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "MüzeKart veya yerel müze yıllık geçiş kartı",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Tek seferde her şeyi görme baskısı olmadan aynı müzeye defalarca kısa ziyaret yapmanı sağlar."
        },
        {
          "item": "Cep boyu müze not ve eskiz defteri",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Sevdiğin eserlerin adını, dönemini ve sende uyandırdığı fikri kaydetmen içindir."
        },
        {
          "item": "Kurşun kalem",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Çoğu müze galerisinde tükenmez veya mürekkepli kalem yerine yalnızca kurşun kaleme izin verilir."
        },
        {
          "item": "Kablolu kulaklık",
          "is_mandatory": false,
          "approx_cost": 300,
          "note": "Müze sesli rehber cihazlarına veya telefon rehberlerine takarak rahatça dinlemeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Eserlik Yavaş Bakış Turu",
      "duration_minutes": 25,
      "materials_needed": "Cep defteri, kurşun kalem, müze giriş kartı",
      "home_alternative": "Evdeyken bir sanat albümünden veya müze kataloğundan tek bir eser seçip 10 dakika boyunca aynı yavaş bakış sorularını uygulayabilirsin.",
      "steps": [
        "Yakınındaki bir müzenin tek bir salonuna gir ve tüm vitrinlere göz gezdirip seni en çok şaşırtan 3 eseri seç.",
        "İlk eserin karşısında durup etiketi okumadan 3 dakika boyunca malzemesini, ölçeğini ve işlevini incele.",
        "Defterine eserin küçük, kaba bir şekil taslağını kurşun kalemle çiz ve aklına gelen iki soruyu yaz.",
        "Şimdi eserin bilgi etiketini okuyup tahminlerinin ne kadarının tuttuğunu kontrol et.",
        "Diğer iki eser için de aynı sırayı izle ve çıkışta günün en sevdiğin eserine bir başlık ver."
      ],
      "success_criterion": "Ziyaretten zihnin yorulmuş değil, üç eserin hikâyesini netçe hatırlayarak ayrılmak.",
      "expected_outcome": "Üç esere ait görsel-yazılı gözlem notları ve yavaş sanat/tarih okuma alışkanlığı.",
      "safety_note": "Vitrinsiz eserlere dokunma, sırt çantanı ön tarafında veya vestiyerde taşı ve flaşsız fotoğraf kurallarına uy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Müze Haritası ve Kart Hazırlığı",
        "goal": "Şehrindeki az bilinen tematik müzeleri keşfetmek",
        "duration_minutes": 20,
        "activity": "Yakınındaki 5 müzeyi (arkeoloji, oyuncak, tekstil, denizcilik vb.) listeleyip saatlerini not al."
      },
      {
        "day": 2,
        "title": "Yavaş Bakış Tekniği",
        "goal": "Görsel okuma sabrını geliştirmek",
        "duration_minutes": 20,
        "activity": "Bir sanat kitabındaki tek bir tabloyu 10 dakika inceleyip 5 detay yaz."
      },
      {
        "day": 3,
        "title": "Dönem Çizelgesi Çıkarma",
        "goal": "Eserleri tarihsel bağlamına yerleştirmek",
        "duration_minutes": 20,
        "activity": "Defterinin arka sayfasına ziyaret edeceğin dönemin kısa bir zaman çizgisini çiz."
      },
      {
        "day": 4,
        "title": "Tek Salon Ziyareti",
        "goal": "Yorulmadan odaklı bir müze deneyimi yaşamak",
        "duration_minutes": 50,
        "activity": "Seçtiğin ilk müzede sadece tek bir salonu yavaş bakışla gez."
      },
      {
        "day": 5,
        "title": "Derinleşme Okuması",
        "goal": "Gördüğün bir eserin arka planını öğrenmek",
        "duration_minutes": 25,
        "activity": "Müzede en ilgini çeken nesnenin yapım tekniği veya dönemi hakkında kısa bir kaynak oku."
      },
      {
        "day": 6,
        "title": "Kürasyon Oyunu",
        "goal": "Eserler arasında bağ kurma becerisi kazanmak",
        "duration_minutes": 20,
        "activity": "Gördüğün eserlerden 4 tanesini seçip hayali bir mini sergi teması ve başlığı uydur."
      },
      {
        "day": 7,
        "title": "Paylaşımlı Mini Tur",
        "goal": "Müze gezisini sosyal bir deneyime dönüştürmek",
        "duration_minutes": 35,
        "activity": "Bir arkadaşını küçük bir sergiye davet edip ona seçtiğin bir eseri anlat."
      }
    ],
    "learning_resources": [
      {
        "title": "Müze gezme sanatı ve eser okuma rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=m%C3%BCze%20nas%C4%B1l%20gezilir%20sanat%20eseri%20okuma",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Slow looking at art museum tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=slow%20looking%20museum%20art%20appreciation",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Biletin hakkını vermek adına müzenin her köşesini koşarak gezip hiçbir şeyi hatırlamamak.",
      "Sadece ünlü eserlerin önünde fotoğraf çekip yanındaki nadide parçaları atlamak.",
      "Müzenin ücretsiz günlerini veya akşam açık olduğu saatleri kontrol etmeden kalabalığa denk gelmek."
    ],
    "quit_reasons": [
      {
        "reason": "Büyük müzelerin bunaltıcı gelip baş ağrısı veya yorgunluk yaratması.",
        "solution": "Önce küçük butik ev müzeleri, atölye müzeler ve tek temalı koleksiyonlarla başla."
      },
      {
        "reason": "Giriş ücretlerinin yüksek gelmesi.",
        "solution": "MüzeKart, belediye kültür merkezleri ve ücretsiz halk günü saatlerini takip et."
      },
      {
        "reason": "Sanat tarihi bilmediği için eserlerden kopuk hissetmek.",
        "solution": "Tarih ezberini bırakıp 'Bu nesneyi yapan usta ne kadar sürede bitirmiş olabilir?' gibi insani sorular sor."
      }
    ]
  },
  "mektup-arkadasligi": {
    "shortDescription": "Anlık mesajların hızından sıyrılıp kendi el yazınla kâğıda dökülen düşünceleri dünyanın başka bir köşesindeki birine ulaştırabilirsin. Posta kutusunda adına gelmiş gerçek bir zarf bulmanın heyecanı bambaşka bir dinginlik sunar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.55,
      "mental_focus": 0.6,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Mektup kâğıdı ve uyumlu zarf seti",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Mürekkebi dağıtmayan, dokulu ve katlaması keyifli 20–30 sayfalık bir set yeterlidir."
        },
        {
          "item": "Akıcı yazan jel kalem veya başlangıç dolma kalemi",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Elini yormadan uzun paragraflar yazmanı sağlayan konforlu bir kalem."
        },
        {
          "item": "Yurt içi ve yurt dışı posta pulu",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "PTT şubelerinden temin edebileceğin hatıra ve standart posta pulları."
        },
        {
          "item": "Mühür mumu ve damga seti",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "Zarf kapaklarına nostaljik ve kişisel bir dokunuş katmak için isteğe bağlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İlk Mühürlü ve Pullu Mektup Gönderimi",
      "duration_minutes": 25,
      "materials_needed": "Mektup kâğıdı, zarf, kalem, pul",
      "home_alternative": "Evde yalnızca çizgisiz A4 kâğıt ve herhangi bir kalemle mektubu yazıp el yapımı katlanmış bir zarf hazırlayabilirsin.",
      "steps": [
        "Mektubunu yazacağın sessiz 20 dakikalık bir zaman ayırıp sağ üst köşeye tarih ve şehrini yaz.",
        "İlk bölümde son günlerde okuduğun bir kitabı, gittiğin bir yeri veya küçük bir gözlemini samimi bir dille paylaş.",
        "Son paragrafta karşı tarafın yanıt vermesini kolaylaştıracak iki açık uçlu soru ekle.",
        "Kâğıdı düzgünce üçe katlayıp zarfa yerleştir, içine hatıra olarak kurutulmuş bir yaprak veya çay poşeti zarfı koyabilirsin.",
        "Alıcı ve gönderici adreslerini okunaklı biçimde yazıp en yakın PTT şubesinden ağırlığına göre pul yapıştırarak gönder."
      ],
      "success_criterion": "Zarfın eksiksiz adres ve doğru pulla posta kutusuna veya PTT gişesine teslim edilmesi.",
      "expected_outcome": "Postaya verilmiş ilk fiziksel mektup ve karşılıklı yazışma döngüsünün başlangıcı.",
      "safety_note": "Yeni tanıştığın mektup arkadaşlarıyla ilk aşamada ev adresin yerine PTT şubesi (Postrestant) veya posta kutusu adresi kullanman güvenliğini artırır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yazı Masası ve Kâğıt Seçimi",
        "goal": "El yazısına uygun konforlu bir kurulum yapmak",
        "duration_minutes": 15,
        "activity": "Elindeki kalemleri farklı kâğıtlarda deneyip akıcı yazan ikiliyi seç."
      },
      {
        "day": 2,
        "title": "İlk Taslak ve Alıcı Seçimi",
        "goal": "Mektup gönderilecek ilk kişiyi belirlemek",
        "duration_minutes": 20,
        "activity": "Şehir dışındaki bir arkadaşına veya güvenilir bir mektup topluluğu üyesine kısa profil notu hazırla."
      },
      {
        "day": 3,
        "title": "Birinci Mektubun Yazımı",
        "goal": "Bir sayfayı samimi bir akışla doldurmak",
        "duration_minutes": 25,
        "activity": "Tarih atarak ilk mektubunu yaz ve zarfına küçük bir kâğıt hatırası ekle."
      },
      {
        "day": 4,
        "title": "Postane ve Pul Seçimi",
        "goal": "Gönderim ve ağırlık tarifelerini öğrenmek",
        "duration_minutes": 20,
        "activity": "PTT şubesine gidip yeni çıkan hatıra pullarını incele ve mektubunu postala."
      },
      {
        "day": 5,
        "title": "Katlama ve Zarf Tasarımı",
        "goal": "Kendi zarfını yapmayı öğrenmek",
        "duration_minutes": 20,
        "activity": "Eski bir dergi sayfasından veya kraft kâğıttan özgün bir zarf kesip katla."
      },
      {
        "day": 6,
        "title": "Kartpostal Stoku",
        "goal": "Yoğun haftalar için hızlı yazışma alternatifi hazırlamak",
        "duration_minutes": 15,
        "activity": "Şehrini tanıtan 3–4 kartpostal seçip arkalarına kısa not taslakları düşün."
      },
      {
        "day": 7,
        "title": "Yazışma Takip Defteri",
        "goal": "Giden ve gelen mektupların kaydını tutmak",
        "duration_minutes": 20,
        "activity": "Gönderdiğin tarihleri, kişileri ve gelen mektup tarihlerini not edeceğin sade bir çizelge aç."
      }
    ],
    "learning_resources": [
      {
        "title": "Mektup arkadaşlığı ve mektup hazırlama fikirleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=mektup%20arkada%C5%9Fl%C4%B1%C4%9F%C4%B1%20penpal%20mektup%20haz%C4%B1rlama",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Pen pal letter writing ideas and aesthetics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pen%20pal%20letter%20writing%20ideas",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Mektup arkadaşıyla yazışmaya başlamadan önce posta ücretlerini ve kısıtlı nesne kurallarını kontrol etmemek.",
      "Sadece zarfı süslemeye odaklanıp mektubun içeriğini birkaç yüzeysel satırla geçiştirmek.",
      "Kötü el yazısı korkusuyla her hata yaptığında sayfayı yırtıp baştan başlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Gönderilen mektuplara karşılık gelmesinin haftalar sürmesi nedeniyle heyecanın sönmesi.",
        "solution": "Aynı anda 2–3 farklı kişiyle yazışmaya başla ki posta akışı ay içine dengeli yayılsın."
      },
      {
        "reason": "Uluslararası gönderimlerin veya postane sıralarının yorucu gelmesi.",
        "solution": "Yurt içi yazışmalara ağırlık ver ve evinde her zaman hazır standart pul bulundur."
      },
      {
        "reason": "Bir süre sonra konuşacak konu bulamamak.",
        "solution": "Ortak bir kitap okuyup yorumlaşmak veya mektubun içine küçük bir fotoğraf/çizim eklemek sohbeti tazeler."
      }
    ]
  },
  "fanzin-yayinciligi": {
    "shortDescription": "Editör onayı veya yüksek baskı bütçeleri beklemeden kendi metinlerini, kolajlarını ve çizimlerini kâğıda döküp çoğaltabilirsin. Fotokopi makinesi ve zımbayla doğan bu bağımsız yayın kültürü seni sokaktaki okurla doğrudan buluşturur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.7,
      "creativity": 0.95,
      "physical_movement": 0.1,
      "discovery_curation": 0.75,
      "digital_making": 0.0,
      "relaxation": 0.5,
      "social_connection": 0.8
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "A4 beyaz ve renkli kâğıt paketi",
          "is_mandatory": true,
          "approx_cost": 190,
          "note": "İç sayfalar ve dikkat çekici bir kapak oluşturmak için temel malzemedir."
        },
        {
          "item": "Zımba makinesi ve tel paketi",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "A5 kitapçıkların sırtını kolayca birleştirmeni sağlar."
        },
        {
          "item": "Makas, stick yapıştırıcı ve siyah fineliner kalem seti",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Kes-yapıştır kolaj düzeni ve net el yazısı başlıklar için gereklidir."
        },
        {
          "item": "Fotokopi ve çoğaltma baskı payı (ilk 20 kopya)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Hazırladığın ana kalıbı mahalle kırtasiyesinde çoğaltma maliyetidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek A4 Kâğıttan 8 Sayfalık Mini Fanzin",
      "duration_minutes": 25,
      "materials_needed": "2 adet A4 kâğıt, makas, siyah kalem, eski bir dergi",
      "home_alternative": "Evdeki herhangi bir boş kâğıt, eski gazete kupürleri ve tükenmez kalemle hiçbir baskı almadan ilk özgün sayını oluşturabilirsin.",
      "steps": [
        "Bir A4 kâğıdı önce boyuna ikiye, sonra enine ikiye ve tekrar ikiye katlayıp açarak 8 eşit dikdörtgen elde et.",
        "Kâğıdı enine ikiye katlı tutup orta kat yerinden tam ortadaki iki panel boyunca makasla kes ve kitapçık formuna katla.",
        "Ön kapağa fanzininin adını, sayısını ve el çizimi bir başlık yerleştir.",
        "İç sayfalara bir kısa yazı, eski dergiden kestiğin bir kolaj ve sevdiğin bir alıntıyı yapıştır.",
        "Kitapçığı tamamen düz açtığında ortaya çıkan tek sayfa kalıbını fotokopi çektirerek 5 kopyaya çoğalt."
      ],
      "success_criterion": "Sayfaları doğru yönde okunan, fiziksel olarak katlanmış ve çoğaltmaya hazır 8 sayfalık bir mini fanzin.",
      "expected_outcome": "Elde tutulabilen, dağıtılabilir ve bağımsız ruhunu yansıtan ilk fanzin sayısı.",
      "safety_note": "Makas veya maket bıçağıyla kâğıt keserken altlık kullan ve parmaklarını kesim hattından uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Konsept ve Tek Sayfa Maketi",
        "goal": "Fanzinin temasını ve sayfa sayısını netleştirmek",
        "duration_minutes": 25,
        "activity": "Müzik, şehir, şiir veya sokak gözlemleri gibi tek bir tema seçip 8 sayfalık maket katla."
      },
      {
        "day": 2,
        "title": "İçerik Toplama",
        "goal": "Görsel ve yazılı ham malzemeyi biriktirmek",
        "duration_minutes": 35,
        "activity": "Kısa iki metin yaz ve eski dergi/gazetelerden 6–8 kolaj parçası kes."
      },
      {
        "day": 3,
        "title": "Sayfa Mizanpajı",
        "goal": "Yazı ve görselleri okunaklı biçimde yerleştirmek",
        "duration_minutes": 40,
        "activity": "Kenar boşlukları bırakarak kalıp sayfalarını yapıştır ve elle başlıkları yaz."
      },
      {
        "day": 4,
        "title": "Kapak Tasarımı ve Arka Yazı",
        "goal": "Okurun ilk bakışta ilgisini çekecek kapağı kurmak",
        "duration_minutes": 35,
        "activity": "Yüksek kontrastlı siyah-beyaz bir kapak ve arka sayfaya iletişim/künye notu ekle."
      },
      {
        "day": 5,
        "title": "Deneme Fotokopisi",
        "goal": "Baskıda koyuluk ve kesim kaymalarını düzeltmek",
        "duration_minutes": 30,
        "activity": "Kırtasiyede tek bir deneme çıktısı alıp tonları ve hizalamayı kontrol et."
      },
      {
        "day": 6,
        "title": "İlk Baskı ve Zımbalama",
        "goal": "Küçük bir tirajı fiziksel olarak tamamlamak",
        "duration_minutes": 40,
        "activity": "15 kopya bastır, katla ve sırtlarından zımbalayıp numaralandır."
      },
      {
        "day": 7,
        "title": "Dağıtım ve Takas",
        "goal": "Fanzini okurla ve diğer fanzincilerle buluşturmak",
        "duration_minutes": 35,
        "activity": "İki yerel kitapçıya veya kafeye kopyalarını bırak ve sosyal fanzin takaslarına katıl."
      }
    ],
    "learning_resources": [
      {
        "title": "Fanzin nasıl yapılır tek kağıttan mini zine (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=fanzin%20nas%C4%B1l%20yap%C4%B1l%C4%B1r%20kolaj",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to make a zine from one sheet of paper (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20make%20a%20zine%20cut%20and%20paste",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yazıları kâğıdın en kenarına kadar dayayıp fotokopi sırasında harflerin kesilmesine yol açmak.",
      "Fotokopi çekileceğini unutup çok açık renkli kurşun kalem veya pastel tonlar kullanmak.",
      "Tek seferde 100 kopya bastırıp dağıtım ağı olmadığı için evde bekletmek."
    ],
    "quit_reasons": [
      {
        "reason": "Sayfa düzeni ve montajın karmaşık görünüp yarıda bırakılması.",
        "solution": "A5 zımbalı kitapçık yerine her zaman dikişsiz tek A4'lük mini zine formatıyla hız kazan."
      },
      {
        "reason": "Yeterli içerik üretemediğini düşünüp ikinci sayıyı çıkaramamak.",
        "solution": "Arkadaşlarını da katkıya davet edip kolektif temalı bir sonraki sayıyı birlikte hazırla."
      },
      {
        "reason": "Baskı masraflarının artması.",
        "solution": "Tamamen siyah-beyaz yüksek kontrastlı tasarım kullanıp az adetli talep üzerine baskı yap."
      }
    ]
  },
  "edebi-ceviri": {
    "shortDescription": "Bir yazarın sesini, ritmini ve satır aralarındaki duygusunu başka bir dilin olanaklarıyla yeniden kurmak incelikli bir zanaattır. Kelimelerin peşine düşüp cümleleri sesli okudukça hem yabancı dilin hem de Türkçen derinleşir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.45,
      "mental_focus": 0.95,
      "creativity": 0.85,
      "physical_movement": 0.0,
      "discovery_curation": 0.8,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Basılı iki dilli sözlük ve Türkçe deyimler sözlüğü",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Kelimelerin yan anlamlarını ve Türkçe karşılık zenginliğini ekransız taramanı sağlar."
        },
        {
          "item": "Orijinal dilde kısa öykü veya şiir kitabı",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Başlangıçta kısa ve bütünlüklü metinler çalışmak motivasyonu yüksek tutar."
        },
        {
          "item": "Çeviri defteri ve düzeltme için renkli kalemler",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Sol sayfaya kaba çeviri, sağ sayfaya düzenlenmiş edebi taslağı yazmak için kullanılır."
        },
        {
          "item": "Türkçe yazım kılavuzu",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Noktalama ve imla tutarlılığını son okumada doğrulamak için faydalıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki Aşamalı Kısa Paragraf Edebi Çevirisi",
      "duration_minutes": 30,
      "materials_needed": "Orijinal kısa metin, sözlük, çeviri defteri, iki renk kalem",
      "home_alternative": "Evdeki herhangi bir yabancı dil kitabının veya şarkı sözünün iki kıtasını ve bir defteri kullanarak hemen uygulayabilirsin.",
      "steps": [
        "100–150 kelimelik kısa bir öykü girişi veya anlatı paragrafı seç ve tümünü anlamak için iki kez oku.",
        "İlk aşamada metnin anlamını kaybetmeden kaba çevirisini defterinin sol sayfasına yaz.",
        "Bilmediğin kelimeleri ve ikilemeleri sözlükten kontrol edip yanlarına en az iki farklı Türkçe eş anlamlı ekle.",
        "Orijinal metni kapatıp sağ sayfaya sadece Türkçe akıcılığa, ritme ve tonlamaya odaklanan ikinci sürümü yaz.",
        "İkinci sürümü yüksek sesle okuyup kulağı tırmalayan ekleri veya gereksiz sözcükleri kırmızı kalemle sadeleştir."
      ],
      "success_criterion": "Orijinalini bilmeyen bir okurun metni çeviri kokmadan doğal bir Türkçe anlatı olarak okuyabilmesi.",
      "expected_outcome": "Ham taslak ile sesli okumadan geçmiş cilalı metnin farkını gösteren iki sütunlu ilk çeviri çalışması.",
      "safety_note": "Özel bir tehlike yoktur; telif hakkı süren eserlerin çevirilerini yalnızca kişisel çalışma olarak saklayıp izinsiz yayınlamamaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Metin Seçimi ve Ses Analizi",
        "goal": "Yazarın üslubunu (mesafeli, ironik, şiirsel) saptamak",
        "duration_minutes": 35,
        "activity": "Kamu malı kısa bir klasik öykü seçip ilk sayfasını ton ve tempo notlarıyla oku."
      },
      {
        "day": 2,
        "title": "Kaba Anlam Çevirisi",
        "goal": "Metnin ilk yarısını eksiksiz anlamak",
        "duration_minutes": 45,
        "activity": "Öykünün ilk 300 kelimesinin kaba çevirisini sol sayfaya çıkar."
      },
      {
        "day": 3,
        "title": "Sözlük ve Deyim Derinleşmesi",
        "goal": "Kalıp ifadeler için doğal karşılıklar bulmak",
        "duration_minutes": 40,
        "activity": "Takıldığın 5 zorlu ifade için Türkçe atasözleri ve deyimler sözlüğünden alternatifler üret."
      },
      {
        "day": 4,
        "title": "Türkçe Yeniden Yazım",
        "goal": "Kaynak dil sözdiziminden kurtulmak",
        "duration_minutes": 45,
        "activity": "Orijinale bakmadan sağ sayfada akıcı, edebi ikinci taslağı kaleme al."
      },
      {
        "day": 5,
        "title": "Mevcut Çevirilerle Kıyaslama",
        "goal": "Farklı çevirmenlerin kararlarını incelemek",
        "duration_minutes": 40,
        "activity": "Varsa eserin basılı bir Türkçe çevirisiyle kendi seçtiğin çözümleri karşılaştır."
      },
      {
        "day": 6,
        "title": "Sesli Okuma ve Ritim Ayarı",
        "goal": "Cümle uzunluklarını ve noktalama nefesini düzeltmek",
        "duration_minutes": 45,
        "activity": "Çevirini sesli okuyarak uzun, hantal cümleleri böl veya bağlaçları temizle."
      },
      {
        "day": 7,
        "title": "Çevirmen Notu ve Son Okuma",
        "goal": "Bütünlüklü ilk bölümü tamamlamak",
        "duration_minutes": 50,
        "activity": "Son imla kontrolünü yap ve çeviride verdiğin en zor 3 kararın kısa gerekçesini yaz."
      }
    ],
    "learning_resources": [
      {
        "title": "Edebi çeviri nasıl yapılır çevirmenlik deneyimleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=edebi%20%C3%A7eviri%20nas%C4%B1l%20yap%C4%B1l%C4%B1r",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Literary translation craft and process (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=literary%20translation%20process%20tips",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İngilizce veya diğer dillerdeki edilgen ve uzun yan cümle yapılarını Türkçeye aynen taşımak.",
      "Türkçe okuma alışkanlığını ihmal edip sadece kaynak dil bilgisine güvenmek.",
      "Diyaloglardaki konuşma dili sıcaklığını aşırı kitabi kelimelerle dondurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tam bir romanı çevirmeye niyetlenip 10. sayfada tükenmek.",
        "solution": "İlk altı ay boyunca 3–5 sayfalık kısa öyküler, denemeler veya şiirlerle bitirme hazzını koru."
      },
      {
        "reason": "Her kelimenin en mükemmel karşılığını ararken hiç ilerleyememek.",
        "solution": "İlk taslakta hızla ilerle ve mükemmeliyetçiliği mutlaka ikinci günkü düzeltme oturumuna sakla."
      },
      {
        "reason": "Yalnız çalışmaktan ve geri bildirim alamamaktan sıkılmak.",
        "solution": "Çeviri atölyelerine katıl veya aynı metni bir arkadaşınla paralel çevirip satır satır tartış."
      }
    ]
  },
  "senaryo-yazimi": {
    "shortDescription": "Aklındaki hikâyeyi roman gibi anlatmak yerine kameranın görebileceği eylemlere ve keskin diyaloglara dönüştürebilirsin. Sahne kartlarıyla kurguyu masana serdikçe karakterlerin kendi kendine canlandığını göreceksin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.5,
      "mental_focus": 0.85,
      "creativity": 0.95,
      "physical_movement": 0.05,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.4,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "100'lü indeks sahne kartı destesi",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Her sahneyi tek karta yazıp masada yerini değiştirerek kurguyu kolayca test etmeni sağlar."
        },
        {
          "item": "Senaryo ve tretman defteri",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Karakter biyografilerini, diyalog denemelerini ve sahne taslaklarını toplar."
        },
        {
          "item": "Tükenmez ve kurşun kalem seti",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Kartlarda sil-yaz kurgu düzenlemeleri yapmak için gereklidir."
        },
        {
          "item": "Mantar pano ve renkli raptiyeler",
          "is_mandatory": false,
          "approx_cost": 380,
          "note": "Üç perdelik yapıyı duvarda renk kodlarıyla görmek için isteğe bağlı harika bir araçtır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Mekân 3 Sahnelik Kısa Senaryo Taslağı",
      "duration_minutes": 25,
      "materials_needed": "3 adet indeks kartı (veya kesilmiş kâğıt), defter, kalem",
      "home_alternative": "İndeks kartın yoksa bir A4 kâğıdı dörde kesip aynı sahne kartı dizilimini yemek masasında yapabilirsin.",
      "steps": [
        "Tek bir mekân seç (örneğin asansör, gece açık bir tekel ya da tren kompartımanı) ve iki karakterin birbiriyle çelişen hedefini belirle.",
        "Üç kartın üstüne sırasıyla '1. Giriş / Kanca', '2. Tırmanan Engel' ve '3. Dönüm / Kapanış' başlıklarını at.",
        "Her karta yalnızca o sahnede karakterin ne yaptığını ve durumun başından sonuna nasıl değiştiğini iki cümleyle yaz.",
        "Defterine 'İÇ. ASANSÖR - GECE' biçiminde sahne başlığı atıp bu 3 kartı toplam 1,5 sayfalık görsel eylem ve kısa diyalogla yaz.",
        "Metni sesli okuyup gereksiz açıklama cümlelerini ve 'merhaba nasılsın' gibi boş diyalogları çıkar."
      ],
      "success_criterion": "Sahnenin yalnızca görülebilir ve duyulabilir öğelerle net bir çatışma yaratması.",
      "expected_outcome": "Standart sahne başlığına uygun, görsel dili güçlü ilk 1–2 sayfalık kısa senaryo.",
      "safety_note": "Özel bir tehlike yoktur; gerçek kişilerden esinlenen hikâyelerde isim ve belirgin kişisel detayları değiştirmen etik açıdan önemlidir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Görsel Anlatım ve Logline",
        "goal": "Hikâyeyi tek cümlelik net bir çatışmaya indirmek",
        "duration_minutes": 30,
        "activity": "Kısa film fikrin için 'Kim, ne istiyor, önündeki engel ne?' sorularını yanıtlayan bir cümle yaz."
      },
      {
        "day": 2,
        "title": "Karakter ve Kusur Kartları",
        "goal": "Birbirini tetikleyen iki karakter kurmak",
        "duration_minutes": 30,
        "activity": "Ana karakterlerinin güçlü yanını, zayıf noktasını ve sakladığı sırrı deftere not et."
      },
      {
        "day": 3,
        "title": "Kartlarla Sahne Dizilimi",
        "goal": "Diyaloglara geçmeden hikâyenin omurgasını görmek",
        "duration_minutes": 35,
        "activity": "Kısa filmin için 6–8 indeks kartıyla başlangıç, orta ve son akışını masaya diz."
      },
      {
        "day": 4,
        "title": "Sessiz Sahne Yazımı",
        "goal": "Anlatma değil göster kuralını uygulamak",
        "duration_minutes": 35,
        "activity": "Senaryonun ilk iki sahnesini neredeyse hiç diyalog kullanmadan yaz."
      },
      {
        "day": 5,
        "title": "Alt Metinli Diyaloglar",
        "goal": "Karakterlerin düşündüğünü doğrudan söylemesini önlemek",
        "duration_minutes": 35,
        "activity": "Çatışma sahnesinin diyaloglarını yaz ve karakterlere dolaylı cevaplar verdir."
      },
      {
        "day": 6,
        "title": "İlk Taslağı Bitirme",
        "goal": "Kusurlu da olsa son sahneye ulaşmak",
        "duration_minutes": 45,
        "activity": "Kalan sahneleri tamamlayıp 6–8 sayfalık ilk taslağın sonuna 'SON' yaz."
      },
      {
        "day": 7,
        "title": "Masa Başı Okuması",
        "goal": "Metnin ritmini ve inandırıcılığını başkalarının sesinden duymak",
        "duration_minutes": 30,
        "activity": "Senaryonu iki arkadaşına okut, sadece dinle ve nerede sıkıldıklarını not al."
      }
    ],
    "learning_resources": [
      {
        "title": "Senaryo yazım teknikleri format ve sahne kurma (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=senaryo%20yaz%C4%B1m%20teknikleri%20dersleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Screenwriting basics show don't tell short film (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=screenwriting%20basics%20short%20film%20structure",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk sahneyi gereksiz günaydınlaşma ve kahve hazırlama rutinleriyle uzatıp geç açmak.",
      "Senaryo metninin içine yönetmene bırakılması gereken kamera lensi ve çekim açısı komutlarını yığmak.",
      "İlk taslağı bitirmeden sürekli birinci sayfayı düzeltip durmak."
    ],
    "quit_reasons": [
      {
        "reason": "100 sayfalık uzun metraj hedefinin altında ezilmek.",
        "solution": "Önce 5 sayfalık üç ayrı kısa film bitirip tamamlama kasını güçlendir."
      },
      {
        "reason": "Yazılanların çekilmeyeceği düşüncesiyle motivasyon kaybetmek.",
        "solution": "Tek mekân ve iki oyunculu, gerçekten telefonla bile çekilebilecek ölçekte hikâyeler yaz."
      },
      {
        "reason": "Kurgunun ortasında hikâyenin tıkanması.",
        "solution": "Yazmayı bırakıp indeks kartlarını karıştır; kahramanın başına gelebilecek en kötü aksiliği ekle."
      }
    ]
  },
  "gonullu-okuma-arkadasligi": {
    "shortDescription": "Sesini bir çocuğa, görme engelli bir okura ya da huzurevindeki bir büyüğe ödünç vererek kitapların büyüsünü paylaşabilirsin. Karşındaki kişinin yüzündeki merak ve mutluluk, okuma saatini günün en anlamlı anına dönüştürür.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.0,
      "mental_focus": 0.55,
      "creativity": 0.4,
      "physical_movement": 0.15,
      "discovery_curation": 0.6,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Sesli okumaya uygun öykü veya klasik kitap seçkisi",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kısa bölümlü, akıcı diyalogları olan kitaplar dinleyiciyi yormaz."
        },
        {
          "item": "Sayfa işaretçileri ve okuma takip defteri",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Farklı dinleyicilerle hangi bölümde kaldığını ve sevdikleri türleri not almanı sağlar."
        },
        {
          "item": "Su matarası",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "30–40 dakikalık sesli okumalarda boğaz kuruluğunu önlemek için her zaman yanında olmalıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "15 Dakikalık İnteraktif Sesli Okuma Provası",
      "duration_minutes": 20,
      "materials_needed": "Kısa öykü kitabı, bir bardak su",
      "home_alternative": "Kuruma gitmeden önce evdeki bir aile büyüğüne, kardeşine veya bir arkadaşına aynı teknikle 15 dakikalık bir öykü okuyabilirsin.",
      "steps": [
        "Yaklaşık 10–12 dakikada bitecek kısa bir öykü seç ve zor telaffuz edilen kelimeleri önceden gözden geçir.",
        "Okumaya başlamadan önce kitabın adını, yazarını ve kısaca konusunu tanıt.",
        "Normal konuşma hızından biraz daha yavaş bir tempoda, diyaloglarda hafif ses tonu değişimleriyle oku.",
        "Ortasında bir yerde durup dinleyiciye 'Sence bundan sonra ne yapacak?' veya 'Bu sahne sana neyi hatırlattı?' diye sor.",
        "Okuma bitince kitap hakkında 5 dakikalık samimi bir sohbetle oturumu kapat."
      ],
      "success_criterion": "Metni tekdüze bir sesle bitirmek yerine dinleyicinin sürece sohbetle katılmasını sağlamak.",
      "expected_outcome": "Ses kontrolü sağlanmış, karşılıklı bağ kuran ilk gönüllü okuma deneyimi.",
      "safety_note": "Çocuklarla, hastalarla veya yaşlılarla çalışılan kurumlarda daima kurum görevlilerinin gözetim kurallarına ve hijyen/mahremiyet ilkelerine uy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kurum ve Gönüllü Ağı Araştırması",
        "goal": "Yaşadığın yerdeki okuma gönüllülüğü kanallarını bulmak",
        "duration_minutes": 20,
        "activity": "Yerel kütüphaneleri, görme engelliler derneklerini veya belediye yaşam merkezlerini araştır."
      },
      {
        "day": 2,
        "title": "Ses ve Nefes Isınması",
        "goal": "Yorulmadan akıcı sesli okuma hızını bulmak",
        "duration_minutes": 15,
        "activity": "Evde 10 dakika boyunca diyafram nefesiyle kısa bir deneme metnini sesli oku."
      },
      {
        "day": 3,
        "title": "Repertuar Oluşturma",
        "goal": "Farklı yaş ve zevklere uygun 3 kitap hazırlamak",
        "duration_minutes": 20,
        "activity": "Kısa öykü, gezi yazısı ve masal/mizah türlerinden birer örnek seç."
      },
      {
        "day": 4,
        "title": "Başvuru ve Oryantasyon",
        "goal": "Gönüllü takvimini ve kurum kurallarını netleştirmek",
        "duration_minutes": 20,
        "activity": "Seçtiğin kurumla veya gönüllü koordinatörüyle iletişime geçip ilk gününü belirle."
      },
      {
        "day": 5,
        "title": "Ön Okuma Provası",
        "goal": "İlk oturumda okuyacağın bölümü önceden tanımak",
        "duration_minutes": 15,
        "activity": "İlk gün okuyacağın 8–10 sayfayı sessizce inceleyip durak noktalarını işaretle."
      },
      {
        "day": 6,
        "title": "İlk Gönüllü Okuma Oturumu",
        "goal": "Bir dinleyiciyle ilk kitap paylaşımını yapmak",
        "duration_minutes": 30,
        "activity": "Kuruma git, kısa tanışma sonrası 20 dakikalık okuma ve sohbeti gerçekleştir."
      },
      {
        "day": 7,
        "title": "Gözlem Notları",
        "goal": "Bir sonraki buluşmayı dinleyiciye göre iyileştirmek",
        "duration_minutes": 15,
        "activity": "Dinleyicinin sevdiği kısımları ve bir sonraki hafta getireceğin kitabı defterine yaz."
      }
    ],
    "learning_resources": [
      {
        "title": "Etkili sesli okuma ve diksiyon temelleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=etkili%20sesli%20okuma%20diksiyon%20nefes",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to read aloud engagingly volunteer tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20read%20aloud%20with%20expression",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Okunacak metni önceden gözden geçirmeden gidip hassas veya uygunsuz bölümlere denk gelmek.",
      "Dinleyicinin uyuduğunu ya da sıkıldığını fark etmeden sadece sayfayı bitirmeye odaklanmak.",
      "Tiyatro sahnesi gibi aşırı abartılı ses taklitleri yapıp anlatının doğallığını bozmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kurumların gönüllü kabul süreçlerinin yavaş ilerlemesi.",
        "solution": "Onay beklerken görme engelli bireylere yönelik sesli kitap derneklerinin evden okuma programlarına da başvur."
      },
      {
        "reason": "İlk gidişte dinleyiciyle nasıl sohbet başlatacağını bilememek.",
        "solution": "Kitap öncesinde o günün havası veya kitabın kapağı üzerinden iki basit soruyla buzları erit."
      },
      {
        "reason": "Haftalık düzene uymakta zorlanmak.",
        "solution": "Haftada 3–4 saat yerine ayda iki kez cumartesi sabahları 45 dakikalık sabit bir söz ver."
      }
    ]
  },
  "topluluk-bahceciligi": {
    "shortDescription": "Şehrin ortasındaki ortak bir bostanda komşularınla yan yana toprak kazıp kendi domatesini, fesleğenini büyütebilirsin. Hem açık havada hareket eder hem de komposttan hasada kadar doğanın ritmini birlikte paylaşırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.5,
      "creativity": 0.5,
      "physical_movement": 0.8,
      "discovery_curation": 0.6,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Dayanıklı bahçıvan eldiveni",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Toprak, diken ve taşlarla çalışırken ellerini ve tırnaklarını korur."
        },
        {
          "item": "El küreği ve küçük çapa",
          "is_mandatory": true,
          "approx_cost": 340,
          "note": "Ortak tarh bakımı, yabani ot temizliği ve fide dikimi için temel araçlardır."
        },
        {
          "item": "Mevsimlik ata tohumu veya fide paketi",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Hızlı sonuç veren yeşillikler ve mevsime uygun sebze fideleri içerir."
        },
        {
          "item": "Budama makası",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "Kuru dalları ve olgunlaşan ürünleri bitkiye zarar vermeden kesmek için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "1 Metrekarelik Tarh Hazırlığı ve İlk Ekim",
      "duration_minutes": 30,
      "materials_needed": "Eldiven, el küreği, çapa, mevsimlik tohum/fide, sulama kabı",
      "home_alternative": "Henüz bir bostana katılmadıysan balkondaki geniş bir saksıda veya derin yoğurt kabında toprak havalandırıp roka/tere ekerek başlayabilirsin.",
      "steps": [
        "Ortak bahçede sana veya gruba ayrılan 1 metrekarelik alanı taş ve yabani otlardan kökleriyle birlikte temizle.",
        "El çapasıyla toprağın üst 15 santimetrelik katmanını havalandır ve bir kürek olgun kompostu toprağa karıştır.",
        "Tohum paketinin üzerindeki derinlik kuralına göre parmağınla sığ bir sıra aç ve tohumları sıkışık olmayacak şekilde bırak.",
        "Üzerini ince bir toprak tabakasıyla örtüp elinle hafifçe bastır ve süzgeçli sulama kabıyla toprağı dağıtmadan sula.",
        "Ektiğin türün adını ve tarihini ahşap bir çubuğa yazıp sıranın başına dik."
      ],
      "success_criterion": "Yabani otlardan arınmış, drenajı iyi ve sulama sonrası tohumları yüzeye çıkmamış düzenli bir ekim alanı.",
      "expected_outcome": "İlk 7–10 gün içinde çimlenmeye hazır, etiketlenmiş ilk bostan sıran.",
      "safety_note": "Toprakla çalıştıktan sonra ellerini mutlaka sabunla yıka, tetanos aşının güncel olduğundan emin ol ve güneşli günlerde şapka tak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bostan Ziyareti ve Tanışma",
        "goal": "Yerel topluluk bahçesinin kurallarını ve ekibini tanımak",
        "duration_minutes": 35,
        "activity": "En yakın topluluk bostanının buluşma gününe gidip aktif gönüllülerle tanış."
      },
      {
        "day": 2,
        "title": "Toprak ve Güneş Gözlemi",
        "goal": "Alanının kaç saat güneş aldığını ve toprak yapısını anlamak",
        "duration_minutes": 25,
        "activity": "Tarhın gün içindeki gölge durumunu kontrol edip elinle toprak nemini yokla."
      },
      {
        "day": 3,
        "title": "Mevsimlik Ekim Planı",
        "goal": "Birbirini destekleyen kardeş bitkileri seçmek",
        "duration_minutes": 25,
        "activity": "Mevsime uygun 3 hızlı yetişen yeşillik veya sebze seçip çizimle yerlerini belirle."
      },
      {
        "day": 4,
        "title": "Tarh Temizliği ve Kompost",
        "goal": "Bitkiler için besleyici ve gevşek bir yatak hazırlamak",
        "duration_minutes": 45,
        "activity": "Otları temizle, toprağı havalandır ve ortak kompost yığınına mutfak artığı ekle."
      },
      {
        "day": 5,
        "title": "İlk Tohum ve Fide Dikimi",
        "goal": "İlk ürünleri toprakla buluşturmak",
        "duration_minutes": 40,
        "activity": "Seçtiğin tohumları ve fideleri mesafe kuralına uyarak dikip etiketle."
      },
      {
        "day": 6,
        "title": "Malçlama ve Sulama",
        "goal": "Topraktaki nemi koruyup yabani otu azaltmak",
        "duration_minutes": 30,
        "activity": "Fide diplerini kuru yaprak veya samanla incece örtüp can suyunu ver."
      },
      {
        "day": 7,
        "title": "Ortak Bakım Günü",
        "goal": "Bahçenin genel alanlarına katkı sunmak",
        "duration_minutes": 40,
        "activity": "Hafta sonu imecesine katılıp yürüyüş yollarının veya alet kulübesinin düzenine yardım et."
      }
    ],
    "learning_resources": [
      {
        "title": "Topluluk bostanı kent bahçeciliği ve kompost yapımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=kent%20bostan%C4%B1%20sebzeler%20nas%C4%B1l%20ekilir%20kompost",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Community gardening raised bed beginners guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=community%20gardening%20beginners%20raised%20bed",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Fideleri çok sık dikip büyüdüklerinde hava almasını ve güneş görmesini engellemek.",
      "Bitkileri her gün öğle sıcağında sulayıp yaprak yanıklarına ve mantara zemin hazırlamak.",
      "Kompost yığınına et, süt ürünü veya yağlı yemek artığı atıp koku ve zararlı çekmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk ürünlerin zararlı böceklere veya sıcaklara kurban gitmesi.",
        "solution": "Tek ürüne bel bağlamak yerine dayanıklı yeşillikler ve kadife çiçeği gibi koruyucu bitkilerle çeşitlilik kur."
      },
      {
        "reason": "Ortak alanlarda fikir ayrılıkları yaşanması.",
        "solution": "Başta sadece küçük bir kişisel/ikili tarhla başlayıp ortak karar toplantılarını dinleyerek adapte ol."
      },
      {
        "reason": "Fiziksel olarak bel ve diz yorgunluğu hissetmek.",
        "solution": "Diz minderi kullan, uzun süre eğilmek yerine yüksek sebze yataklarında veya 25 dakikalık kısa seanslarla çalış."
      }
    ]
  },
  "tarihi-canlandirma": {
    "shortDescription": "Tarihi sadece kitaplardan okumak yerine belirli bir dönemin giyimini, el sanatlarını, mutfağını ve gündelik yaşamını bizzat deneyimleyebilirsin. Araştırmayı el işçiliği ve topluluk etkinlikleriyle buluşturan bu hobi geçmişi elle tutulur kılar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.75,
      "creativity": 0.8,
      "physical_movement": 0.7,
      "discovery_curation": 0.9,
      "digital_making": 0.0,
      "relaxation": 0.35,
      "social_connection": 0.95
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Döneme uygun doğal keten veya yün kumaş ve el dikişi seti",
          "is_mandatory": true,
          "approx_cost": 1450,
          "note": "Sentetik parlak kumaşlar yerine tarihsel dokuya uygun temel bir alt giyim veya tunik dikmek içindir."
        },
        {
          "item": "Ham deri kemer ve basit bel kesesi malzemesi",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Modern cepler olmadığı için eşyaları tarihe uygun şekilde taşımada ilk pratik adımdır."
        },
        {
          "item": "İlgili döneme ait tarihsel giyim ve gündelik yaşam kitabı",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Minyatür, gravür ve arkeolojik buluntulardan doğru kesim ve renk seçmeni sağlar."
        },
        {
          "item": "Ahşap kase ve dönem mataralı kamp gereci",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Açık hava kamp canlandırmalarında plastik yerine döneme uygun beslenme seti sunar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "El Dikişiyle Dönem Bel Kesesi ve Kaynak Kartı",
      "duration_minutes": 30,
      "materials_needed": "Keten kumaş parçası (25x40 cm), kalın pamuk/keten iplik, dikiş iğnesi, deri bağcık",
      "home_alternative": "Evdeki eski bir keten mutfak havlusu veya kalın pamuklu kumaş parçasını ve kalın bir ipliği kullanarak ilk keseni dikebilirsin.",
      "steps": [
        "Seçtiğin döneme ait bir kemer kesesi çizimini veya müze fotoğrafını inceleyip ölçülerini kâğıda çıkar.",
        "Kumaşı ikiye katlayıp kenarlarını içeri kıvırarak düz teyel ve ardından sağlam geri dikiş (backstitch) ile elinle dik.",
        "Üst ağzına büzgü ipinin geçeceği 2 santimetrelik bir kanal bırakıp dikimi tamamla.",
        "Kesenin ağzından deri şeridi veya örülmüş keten kordonu geçirip uçlarına basit birer düğüm at.",
        "Yaptığın kesenin hangi yüzyıl ve bölge kaynağına dayandığını küçük bir bilgi kartına yazarak belgele."
      ],
      "success_criterion": "Makine dikişi izi görünmeden sağlam duran, içine günlük küçük eşya sığan döneme sadık bir el yapımı kese.",
      "expected_outcome": "İlk kullanılabilir yaşayan tarih aksesuarın ve görsel kaynak doğrulama alışkanlığı.",
      "safety_note": "El dikişinde yüksük kullan; açık hava canlandırmalarında ateş, ahşap/metal aletler ve kesici replikalar kullanırken kulüp güvenlik mesafelerine kesinlikle uy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dönem ve Rol Seçimi",
        "goal": "Odaklanılacak yüzyılı ve toplumsal rolü belirlemek",
        "duration_minutes": 35,
        "activity": "Savaşçı yerine sivil bir zanaatkâr, seyyah veya tüccar profili seçip temel kaynak listesi çıkar."
      },
      {
        "day": 2,
        "title": "Görsel Kaynak Arşivi",
        "goal": "Film estetiği yerine gerçek ikonografiyi toplamak",
        "duration_minutes": 45,
        "activity": "Minyatür, fresk veya kazı raporlarından en az 5 özgün giyim örneği inceleyip kesimleri çiz."
      },
      {
        "day": 3,
        "title": "Malzeme ve Kumaş Testi",
        "goal": "Doğal liflerle sentetikleri ayırmayı öğrenmek",
        "duration_minutes": 40,
        "activity": "Keten, yün ve ham deri örneklerini inceleyip döneme uygun doğal renk paleti seç."
      },
      {
        "day": 4,
        "title": "El Dikişi Temelleri",
        "goal": "Dönem terziliğinin temel dikişlerini kavramak",
        "duration_minutes": 45,
        "activity": "Bir artık kumaşta düz dikiş, geri dikiş ve kenar kıvırma pratiği yap."
      },
      {
        "day": 5,
        "title": "İlk Aksesuar Üretimi",
        "goal": "Somut bir dönem parçasını tamamlamak",
        "duration_minutes": 50,
        "activity": "Keten bel keseni veya basit başlığını tamamen el dikişiyle dikip bitir."
      },
      {
        "day": 6,
        "title": "Dönem Mutfağı Deneyi",
        "goal": "Yaşayan tarihi tat ve koku üzerinden deneyimlemek",
        "duration_minutes": 45,
        "activity": "Seçtiğin döneme ait malzemelerle (modern şeker, domates veya patates olmadan) sade bir tarif pişir."
      },
      {
        "day": 7,
        "title": "Topluluk ve Etkinlik Teması",
        "goal": "Aktif bir canlandırma grubuyla bağ kurmak",
        "duration_minutes": 40,
        "activity": "Ülkendeki yaşayan tarih, geleneksel zanaat veya dönem kampı topluluklarıyla iletişime geç."
      }
    ],
    "learning_resources": [
      {
        "title": "Tarihi canlandırma yaşayan tarih ve dönem zanaatları (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=tarihi%20canland%C4%B1rma%20ya%C5%9Fayan%20tarih%20kost%C3%BCm",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Historical reenactment living history beginner guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=historical%20reenactment%20living%20history%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tarihsel kaynak kontrolü yapmadan internetten pahalı ama döneme uymayan fantezi ürünler sipariş etmek.",
      "Modern güneş gözlüğü, plastik su şişesi veya dijital saat gibi detayları kamp alanında gizlemeyi unutmak.",
      "Tarihi yalnızca savaş ve silah olarak görüp dönemin müziğini, dikişini ve yemek kültürünü ıskalamak."
    ],
    "quit_reasons": [
      {
        "reason": "Tam donanımlı bir kit kurmanın bütçe ve zaman açısından ağır gelmesi.",
        "solution": "Kıyafet ve ekipmanı 2 yıllık bir takvime yay; ilk yıl sadece sade bir alt katman ve bir adet zanaat eşyası üret."
      },
      {
        "reason": "Topluluk içindeki aşırı kuralcı eleştirilerden çekinmek.",
        "solution": "Yeni başlayanlara açık ve rehberlik sunan yerel yaşayan tarih gruplarıyla ilerle."
      },
      {
        "reason": "Etkinliklerin nadir düzenlenmesi nedeniyle aradaki aylarda kopmak.",
        "solution": "Etkinlikler arasındaki kış aylarını döneme uygun el dikişi, deri işçiliği veya yemek tarifleri denemeye ayır."
      }
    ]
  }
};
