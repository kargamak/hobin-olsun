// craft_making başlangıç rehberleri, 7 günlük programlar ve kaynaklar (128 hobi)
export const CRAFT_MAKING_GUIDES = {
  "pottery-craft": {
    "shortDescription": "Bir avuç kili başparmağınla açıp küçük bir kâseye dönüştürürsün. Çark gerekmez, parmak izlerin de desenin olur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Seramik kili",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Tahmini TL. Pişirim yaptıracaksan önce atölyenin kabul ettiği kili sor."
        },
        {
          "item": "Sünger ve ahşap şekillendirme çubuğu",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "İlk kâse için parmakların yeter."
        },
        {
          "item": "Atölyede ilk pişirim payı",
          "is_mandatory": false,
          "approx_cost": 700,
          "note": "Parça için tahmini bütçe. Aylık ücret yok, yeni kil ve pişirim kullandıkça ödenir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek top kilden yüzük kâsesi aç",
      "duration_minutes": 15,
      "materials_needed": "Mandalina büyüklüğünde yumuşak seramik kili, silinebilir bir altlık ve nemli bez.",
      "home_alternative": "Şekillendirme hareketini evdeki oyun hamuruyla ücretsiz dene.",
      "steps": [
        "Kili avuçlarının arasında top yap.",
        "Başparmağını ortasına bastırırken dipte serçe parmağın kadar kalınlık bırak.",
        "Topu azar azar döndürerek duvarı başparmağınla dıştaki iki parmağın arasında incelt.",
        "Kâseyi altlığa hafifçe oturt."
      ],
      "success_criterion": "Kâsen desteksiz duruyor ve dibinden ışık görünmüyorsa ilk formun hazır.",
      "expected_outcome": "İçine yüzük sığan, henüz yaş bir kâse.",
      "safety_note": "Kil tozunu solumamak için yüzeyi nemli bezle sil. Pişmemiş parçayı gıda veya su için kullanma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Avuçtan kâseye",
        "goal": "Başparmak baskını ayarla.",
        "duration_minutes": 25,
        "activity": "İlk kâseni aç, kalan kille daha sığ bir örnek yap."
      },
      {
        "day": 2,
        "title": "Duvarın içi",
        "goal": "Kalınlığı gözünle ölç.",
        "duration_minutes": 30,
        "activity": "Bir deneme kâsesi yapıp yaşken iple ortadan kes. Dip ile ağzı karşılaştır."
      },
      {
        "day": 3,
        "title": "İki ayrı ağız",
        "goal": "Ağız genişliğini kontrol et.",
        "duration_minutes": 35,
        "activity": "Eşit iki top kullanarak biri dar, biri yayvan iki form aç."
      },
      {
        "day": 4,
        "title": "Doku örnekleri",
        "goal": "Bir yüzey deseni seç.",
        "duration_minutes": 30,
        "activity": "Yassı bir kil parçasına bez, yaprak ve çubuk bastır. İzleri yan yana incele."
      },
      {
        "day": 5,
        "title": "Seçtiğin biçim",
        "goal": "Biçimle dokuyu birleştir.",
        "duration_minutes": 45,
        "activity": "Sevdiğin ağız genişliğinde bir kâse yap. Yalnızca dış yüzüne seçtiğin dokuyu işle."
      },
      {
        "day": 6,
        "title": "Kenar kontrolü",
        "goal": "Ağız kenarındaki pürüzleri gider.",
        "duration_minutes": 25,
        "activity": "Parça şeklini koruyor ama tırnakla iz alıyorsa kenarı hafif nemli süngerle düzelt. Hâlâ yumuşaksa bir deneme parçasında çalış."
      },
      {
        "day": 7,
        "title": "Eşini yap",
        "goal": "Aynı ölçüyü yeniden yakala.",
        "duration_minutes": 40,
        "activity": "Önceki kâsenin ağız çapını iplikle ölç. Aynı çapta ikinci bir kâse aç ve ikisini gevşek örtü altında yavaş kurumaya bırak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: seramik çimdik kâse",
        "url": "https://www.youtube.com/results?search_query=seramik+%C3%A7imdik+k%C3%A2se",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: pinch pot for beginners",
        "url": "https://www.youtube.com/results?search_query=pinch+pot+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Pinch pot",
        "url": "https://en.wikipedia.org/wiki/Pinch_pot",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Aynı noktayı art arda sıkıp duvarı delmek.",
      "Her çatlakta su ekleyip ağzı yumuşatmak.",
      "Kurutmayı hızlandırmak için kâseyi kalorifere koymak."
    ],
    "quit_reasons": [
      {
        "reason": "Kâsem hep yana yatıyor.",
        "solution": "Daha sığ bir form aç ve her sıkışta kili biraz döndür."
      },
      {
        "reason": "Evde seramik fırınım yok.",
        "solution": "Pişirmek istediğin parçalar için yakınındaki atölyeye dışarıdan iş kabul edip etmediğini sor."
      },
      {
        "reason": "Temizlik uzun sürüyor.",
        "solution": "Tek bir tepside çalış. Yaş artıkları ayrı bir kutuya sıyırıp tepsiyi nemliyken sil."
      }
    ]
  },
  "leather-crafting": {
    "shortDescription": "İki iğneyle aynı deliklerden geçerek sağlam bir saraç dikişi atarsın. Bir parça deriden yıllarca kullanabileceğin küçük bir aksesuar çıkar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.2,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Önceden kesilmiş ve delinmiş deri parçaları",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "Tahmini TL. Üst üste gelince delikleri eşleşen parçalar seç."
        },
        {
          "item": "İki küt uçlu saraç iğnesi ve mumlu ip",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "İğne ile ipin hazır deliklerden birlikte geçebilmesi gerekir."
        },
        {
          "item": "Dikiş mengenesi",
          "is_mandatory": false,
          "approx_cost": 400,
          "note": "Küçük işlerde mandal kullanabilirsin. Yeni deri gideri proje başınadır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Beş delikte ilk saraç dikişini at",
      "duration_minutes": 15,
      "materials_needed": "Delikleri eşleşen iki deri şerit, iki küt iğne, mumlu ip ve mandal.",
      "home_alternative": "Hazır delikli iki karton etiketi üst üste koy. Ayakkabı bağının sert uçlarını iki iğne gibi kullan.",
      "steps": [
        "İki şeridi delikleri çakışacak şekilde mandalla tuttur.",
        "İpin her ucuna bir iğne tak.",
        "Bir iğneyi ilk delikten geçirip iki taraftaki ip boyunu eşitle.",
        "Kalan dört delikte sırayla iki iğneyi aynı delikten zıt yönlere geçir."
      ],
      "success_criterion": "Beş deliğin arasında iki yüzde de dört dikiş aralığı görüyorsun.",
      "expected_outcome": "Önü ve arkası dikişli, iki katlı bir deri numunesi.",
      "safety_note": "İğne takılırsa zorlamayı bırak. Deliğin çıkışını parmağınla kapatma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk dikiş hattı",
        "goal": "İki iğnenin sırasını öğren.",
        "duration_minutes": 25,
        "activity": "Beş deliklik hattı dik. İpi söküp aynı hattı bir kez daha geç."
      },
      {
        "day": 2,
        "title": "İp gerginliği",
        "goal": "Deriyi büzmeden dik.",
        "duration_minutes": 30,
        "activity": "İki kısa sıra dik. Birinde ipi hafif, diğerinde daha sıkı çekip yüzeyleri karşılaştır."
      },
      {
        "day": 3,
        "title": "Dikiş bitişi",
        "goal": "Son ilmeği sabitle.",
        "duration_minutes": 30,
        "activity": "Numunenin sonundaki iki delikten geriye doğru dik. İpi hafifçe çekerek bitişi kontrol et."
      },
      {
        "day": 4,
        "title": "Kart kılıfı provası",
        "goal": "Kartın rahat gireceği ağzı bul.",
        "duration_minutes": 35,
        "activity": "Bir kartı kâğıda sar. Kenarları mandallayıp kartın girip çıkışını dene."
      },
      {
        "day": 5,
        "title": "İlk yan kenar",
        "goal": "Uzun hatta düzeni koru.",
        "duration_minutes": 40,
        "activity": "Hazır delikli kılıf parçalarını hizala. İlk yan kenarı dik ve iki delik geri dön."
      },
      {
        "day": 6,
        "title": "Cebi kapat",
        "goal": "Ağzı açık bir cep oluştur.",
        "duration_minutes": 45,
        "activity": "Kılıfın altını ve kalan yan kenarını delik sırasını izleyerek dik."
      },
      {
        "day": 7,
        "title": "Cep testi",
        "goal": "Gevşek dikişi fark et.",
        "duration_minutes": 25,
        "activity": "Kartı beş kez takıp çıkar. Gevşeyen aralık varsa bitişten oraya kadar söküp yeniden dik."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: deri saraç dikişi",
        "url": "https://www.youtube.com/results?search_query=deri+sara%C3%A7+diki%C5%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: leather saddle stitch beginner",
        "url": "https://www.youtube.com/results?search_query=leather+saddle+stitch+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Leather crafting",
        "url": "https://en.wikipedia.org/wiki/Leather_crafting",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İkinci iğneyi delikteki ipin içinden geçirmek.",
      "Her ilmeği farklı kuvvetle çekmek.",
      "Kartın gireceği ağzı da dikmek."
    ],
    "quit_reasons": [
      {
        "reason": "İki iğne birbirine karışıyor.",
        "solution": "Her deliğe aynı eldeki iğneyle başla."
      },
      {
        "reason": "Delme sesi evdekileri rahatsız ediyor.",
        "solution": "Ölçüleri eşleşen hazır delikli parçalarla çalış."
      },
      {
        "reason": "Deri harcamaya çekiniyorum.",
        "solution": "Yeni dikişi önce aynı karton şerit üzerinde söküp tekrar et."
      }
    ]
  },
  "sourdough-baking": {
    "shortDescription": "Un, su ve canlı bir mayayla çalışırken hamurun ne zaman hazır olduğunu dokusundan ve kabarmasından okumayı öğrenirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 0.6,
      "physical_movement": 0.3,
      "discovery_curation": 0.7,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Mutfak terazisi",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Tahmini TL. Evde gram ölçen terazin varsa kullan."
        },
        {
          "item": "Un ve tuz",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Aylık 100 TL küçük miktarda un yenileme tahminidir. Fırın enerjisi kullanıma bağlıdır."
        },
        {
          "item": "Olgun ekşi maya",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Bu plan için ekmek yapan birinden 10 g aktif maya al."
        },
        {
          "item": "Hamur kazıyıcı",
          "is_mandatory": false,
          "approx_cost": 50,
          "note": "Evdeki esnek spatula da iş görür."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mayayı besleyip başlangıç çizgisini koy",
      "duration_minutes": 10,
      "materials_needed": "10 g olgun maya, 20 g su, 20 g un, terazi, genişçe kavanoz, kapak ve lastik.",
      "home_alternative": "Hazır mayan yoksa 20 g un ve 20 g suyla kendi kültürünü başlat. Düzenli beslemeler sonrası öngörülebilir biçimde kabarana kadar ekmek denemesini ertele.",
      "steps": [
        "Temiz kavanoza 10 g olgun maya tart.",
        "20 g suyu mayaya karıştır.",
        "20 g unu kuru yer kalmayana kadar yedir.",
        "Karışımın hizasına lastik takıp kapağı gevşekçe oturt."
      ],
      "success_criterion": "İlk seviye dışarıdan okunuyor ve karışımda kuru un cebi görünmüyor.",
      "expected_outcome": "Gün içinde kabarmasını izleyebileceğin 50 g beslenmiş maya.",
      "safety_note": "Çiğ hamuru tatma. Mayada küf, pembe veya turuncu lekeler görürsen tamamını at."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Seviye çizgisi",
        "goal": "Besleme sonrası yükselmeyi gör.",
        "duration_minutes": 15,
        "activity": "İlk beslemeyi yap. Birkaç saat sonra seviyeyi lastikle karşılaştırıp saati yaz."
      },
      {
        "day": 2,
        "title": "Tepe noktasını bul",
        "goal": "Mayanın ritmini tanı.",
        "duration_minutes": 15,
        "activity": "Dünkü mayadan 10 g ayırıp aynı oranla besle. En yüksek gördüğün seviyeyi ve saatini kaydet."
      },
      {
        "day": 3,
        "title": "Küçük hamur",
        "goal": "Unun suyu nasıl çektiğini hisset.",
        "duration_minutes": 20,
        "activity": "50 g unla 32 g suyu karıştır. Üstü kapalı 20 dakika bekletip yeniden dokun. Mayanı ayrıca besle."
      },
      {
        "day": 4,
        "title": "Kenar katlama",
        "goal": "Hamuru yırtmadan esnet.",
        "duration_minutes": 20,
        "activity": "Taze küçük bir un-su karışımını dinlendir. Islak parmakla dört kenarını sırayla ortaya katla. Mayanın kabarmasını takip et."
      },
      {
        "day": 5,
        "title": "Somun için maya",
        "goal": "Hamura yetecek miktarı hazırla.",
        "duration_minutes": 15,
        "activity": "10 g olgun mayayı 30 g su ve 30 g unla besle. Önceki kaydına göre kabarma tepesini hamur saatine denk getir."
      },
      {
        "day": 6,
        "title": "Hamuru kur",
        "goal": "Kabarma belirtilerini yakala.",
        "duration_minutes": 55,
        "activity": "250 g un, 160 g su, 50 g kabarmış maya ve 5 g tuzu karıştır. İlk saatte iki kez katla. Hacmi belirgin artıp kenarlarda kabarcık görünce şekillendir ve kapalı kapta buzdolabına al. Süre aktif çalışmadır, mayalanma saatler sürer."
      },
      {
        "day": 7,
        "title": "İlk küçük somun",
        "goal": "İç dokuyu değerlendir.",
        "duration_minutes": 35,
        "activity": "Kabarmış hamuru pişirme kâğıdıyla tepsiye al. Önceden ısıtılmış 220 °C fırında yaklaşık 30–40 dakika, kabuğu iyice kızarana kadar pişir. Soğuyunca kes. Isınma ve soğuma aktif süreye eklenir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ekşi maya besleme",
        "url": "https://www.youtube.com/results?search_query=ek%C5%9Fi+maya+besleme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: feeding sourdough starter by weight",
        "url": "https://www.youtube.com/results?search_query=feeding+sourdough+starter+by+weight",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "King Arthur Baking · Feeding and Maintaining Your Sourdough Starter",
        "url": "https://www.kingarthurbaking.com/recipes/feeding-and-maintaining-your-sourdough-starter-recipe",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Henüz düzenli kabarmayan mayayla somun kurmak.",
      "Gram yerine aynı hacimde un ve su kullanmak.",
      "Somunu sıcakken kesip içini hamur sanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Programım mayaya uymuyor.",
        "solution": "İki beslemenin zamanını kaydet. Hamur karıştırmayı kendi mutfağındaki kabarma tepesine göre planla."
      },
      {
        "reason": "Beslerken çok un gidiyor.",
        "solution": "Ekmek yapmadığın denemelerde yalnızca 5 g maya ayırıp 10'ar gram un ve suyla besle."
      },
      {
        "reason": "Hamur ellerime yapışıyor.",
        "solution": "Katlamadan önce parmaklarını hafifçe ıslat ve hamuru kabın içinde tut."
      }
    ]
  },
  "wood-carving": {
    "shortDescription": "Bir ıhlamur parçasının damarını izleyip ince talaşlar alırsın. Küçük bir sapla başlayıp eline oturan bir kaşık şekillendirebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.3,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kaba formu kesilmiş ıhlamur kaşık taslağı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Tahmini TL. İlk hafta için çanağı önceden oyulmuş bir taslak seç."
        },
        {
          "item": "Kılıflı ahşap oyma bıçağı",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Sapı eline oturan, ahşap oymaya uygun bir bıçak kullan."
        },
        {
          "item": "Kesilmeye dayanıklı eldiven",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Ahşabı tutan eline uygun beden seç. Yeni ahşap gideri parça başınadır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kaşık sapının tek köşesini yumuşat",
      "duration_minutes": 15,
      "materials_needed": "Çanağı hazır ıhlamur taslak, oyma bıçağı, koruyucu eldiven ve kalem.",
      "home_alternative": "Karton bir kaşık şeklinin sapını kat kat kâğıtla sar. Farklı kalınlıkları avucunda karşılaştır.",
      "steps": [
        "Sapın uç kısmındaki bir köşe boyunca kısa bir kalem çizgisi çek.",
        "Ahşabı tutacağın ele eldiven tak.",
        "Taslağı, çalışacağın uç gövdenden uzağa bakacak ve tutan elin kesim hattının gerisinde kalacak biçimde kavra.",
        "İşaretli köşeden dışa doğru sığ geçişlerle birkaç ince talaş al."
      ],
      "success_criterion": "İşaretli köşede dar, düz bir yüzey oluştu ve ahşap yarılmadı.",
      "expected_outcome": "Bir kenarı yumuşamış kaşık sapı ve birkaç ince talaş.",
      "safety_note": "Bıçağın ilerleyeceği alanı boş tut. Ahşap takılırsa kuvvet uygulamayı bırak. Parçayı çevirirken bıçağı masaya bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk köşe",
        "goal": "Talaş kalınlığını kontrol et.",
        "duration_minutes": 20,
        "activity": "Sap ucunda kısa bir köşe çalış. Bıçağı kılıfına koyup çıkan talaşları karşılaştır."
      },
      {
        "day": 2,
        "title": "Damarı oku",
        "goal": "Liflerin kalktığı yönü tanı.",
        "duration_minutes": 20,
        "activity": "Taslağın iki kenarındaki damarları kurşun kalemle izle. Lif kalktığında durup parçanın yönünü değiştir."
      },
      {
        "day": 3,
        "title": "Dört kenar",
        "goal": "Sapı dengeli incelt.",
        "duration_minutes": 30,
        "activity": "Dört uzun köşeden sırayla az miktarda talaş al. Her turda uçtan bakarak simetriyi kontrol et."
      },
      {
        "day": 4,
        "title": "Avuç testi",
        "goal": "Baskı yapan noktayı bul.",
        "duration_minutes": 20,
        "activity": "Bıçağı kaldırıp sapı yazı yazar gibi kavra. Avucuna batan iki noktayı işaretle."
      },
      {
        "day": 5,
        "title": "Yuvarlak sap",
        "goal": "Kavramayı rahatlat.",
        "duration_minutes": 35,
        "activity": "İşaretli çıkıntılardan ince talaş al. Her kısa çalışma turundan sonra bıçağı bırakıp kavramayı yeniden dene."
      },
      {
        "day": 6,
        "title": "Sap ucu",
        "goal": "Uçtaki sivri köşeleri gider.",
        "duration_minutes": 25,
        "activity": "Sap ucuna küçük bir yay çiz. Çizginin dışında kalan çıkıntıları kısa geçişlerle azalt."
      },
      {
        "day": 7,
        "title": "Son kontrol",
        "goal": "Yüzeydeki takılmaları bul.",
        "duration_minutes": 25,
        "activity": "Bıçağı kapat. Kuru bir bezi sap boyunca gezdir, kumaşın takıldığı yerleri işaretle ve sapın son hâlini kâğıda çiz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ahşap kaşık oyma başlangıç",
        "url": "https://www.youtube.com/results?search_query=ah%C5%9Fap+ka%C5%9F%C4%B1k+oyma+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner spoon carving grain direction",
        "url": "https://www.youtube.com/results?search_query=beginner+spoon+carving+grain+direction",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Whittling",
        "url": "https://en.wikipedia.org/wiki/Whittling",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kalın talaş almak için bıçağı zorlamak.",
      "Damar kalkarken aynı yönde devam etmek.",
      "Bir tarafı bitirip diğer kenarları en sona bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tahta çok sert geliyor.",
        "solution": "Budaksız ıhlamurdan küçük, kaba formu hazır bir taslak seç."
      },
      {
        "reason": "Sap gittikçe yamuluyor.",
        "solution": "Ortaya boydan boya bir çizgi çek. Her turda iki kenarın çizgiye uzaklığına bak."
      },
      {
        "reason": "Elim çabuk yoruluyor.",
        "solution": "Beş dakikalık oyma turları arasında bıçağı bırakıp elini dinlendir."
      }
    ]
  },
  "candle-making": {
    "shortDescription": "Soya mumunu bir kaba dökerken fitilin yerini, yüzeyi ve kokuyu sen belirlersin. İlk numuneyi kokusuz yapmak, değişiklikleri takip etmeyi kolaylaştırır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.6,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kap mumu için soya vaksı",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Tahmini TL. Vaks, eriteceğin katı mum hammaddesidir."
        },
        {
          "item": "Muma uygun kap, tabanlı fitil ve fitil etiketi",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Fitili kap çapına ve vaks türüne göre seç."
        },
        {
          "item": "Metal döküm kabı ve termometre",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Evde terazi ve benmari için dış tencere bulunduğu varsayılır."
        },
        {
          "item": "Mum esansı",
          "is_mandatory": false,
          "approx_cost": 40,
          "note": "Küçük numune alabilirsin. Sarf malzemelerini döküm yaptıkça yenilersin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İlk mum kabının fitilini ortala",
      "duration_minutes": 10,
      "materials_needed": "Kuru mum kabı, tabanlı fitil, fitil etiketi ve bir mandal.",
      "home_alternative": "Boş bir kupada ip ve mandalla merkezleme provası yap. Bu kupayı yalnızca soğuk prova için kullan.",
      "steps": [
        "Fitil etiketini metal tabanın altına yapıştır.",
        "Tabanı kabın dibindeki merkez noktasına bastır.",
        "Fitilin üst ucunu mandalın arasına al.",
        "Mandalı kabın ağzına yatırarak fitili dik konuma getir."
      ],
      "success_criterion": "Üstten baktığında fitil ortada duruyor ve mandalı bırakınca yana düşmüyor.",
      "expected_outcome": "Döküme hazır, fitili sabitlenmiş bir kap.",
      "safety_note": "Döküm için mum kullanımına uygun, çatlaksız bir kap seç. Sıradan içecek bardağı ısındığında çatlayabilir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Fitili sabitle",
        "goal": "Merkezi bul.",
        "duration_minutes": 10,
        "activity": "İlk görevdeki kabı hazırla. Üstten ve yandan bakarak fitilin dikliğini kontrol et."
      },
      {
        "day": 2,
        "title": "Döküm kartı",
        "goal": "Vaksına uygun değerleri belirle.",
        "duration_minutes": 15,
        "activity": "Vaksın etiketinden eritme, dökme ve dinlendirme bilgilerini tek karta geçir."
      },
      {
        "day": 3,
        "title": "Kokusuz döküm",
        "goal": "İlk numuneyi hazırla.",
        "duration_minutes": 35,
        "activity": "Kaba uygun miktarda vaks tart. Benmaride gözetim altında erit, su kaçırma. Üreticinin döküm sıcaklığında kaba aktar ve soğumaya bırak."
      },
      {
        "day": 4,
        "title": "Yüzeyi oku",
        "goal": "Soğuma izlerini tanı.",
        "duration_minutes": 10,
        "activity": "Soğuyan mumun yüzeyini yandan ışıkta incele. Çatlak veya çöküntü gördüğün yeri kartına çiz."
      },
      {
        "day": 5,
        "title": "Koku hesabı",
        "goal": "Esans miktarını belirle.",
        "duration_minutes": 15,
        "activity": "Vaks ve mum esansı belgelerindeki kullanım sınırlarını karşılaştır. İkisine de uyan oranı belgedeki hesaplama esasına göre grama çevir."
      },
      {
        "day": 6,
        "title": "Kokulu eş numune",
        "goal": "Yalnızca kokuyu değiştir.",
        "duration_minutes": 30,
        "activity": "İkinci bir eş kapta aynı vaks ve fitille çalış. Tarttığın esansı önerilen sıcaklıkta karıştır, döküm tarihini yaz."
      },
      {
        "day": 7,
        "title": "Numune kaydı",
        "goal": "İlk yakma tarihini belirle.",
        "duration_minutes": 10,
        "activity": "Soğuk numunelerin görünümünü ve kokusunu kaydet. Her biri için üreticinin dinlendirme süresine göre yakma testi günü seç."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: soya mum fitil seçimi",
        "url": "https://www.youtube.com/results?search_query=soya+mum+fitil+se%C3%A7imi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: soy container candle wick sizing",
        "url": "https://www.youtube.com/results?search_query=soy+container+candle+wick+sizing",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Soy candle",
        "url": "https://en.wikipedia.org/wiki/Soy_candle",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Fitili kabın çapına bakmadan seçmek.",
      "Daha yoğun koksun diye esansı göz kararı dökmek.",
      "Mum donarken kabı yerinden oynatmak."
    ],
    "quit_reasons": [
      {
        "reason": "Fitilim dökümde kayıyor.",
        "solution": "Tabanı kuru kaba yapıştırıp üstünü mandalla sabitle. Vaksı fitilin yanından yavaşça dök."
      },
      {
        "reason": "Kokuları ayırt edemiyorum.",
        "solution": "Tek esansla küçük bir numune yap ve kokusuz eşini karşılaştırma için sakla."
      },
      {
        "reason": "Yüzey pürüzlü çıktı.",
        "solution": "Döküm sıcaklığını kaydet. Bir sonraki kabı hava akımından uzak, düz bir yerde soğut."
      }
    ]
  },
  "soap-making": {
    "shortDescription": "Soğuk yöntem sabunculuğunda yağları tartar, reçeteyi takip eder ve kalıptaki değişimi gözlersin. İlk denemede yalnızca suyla çalışarak tartı ve kalıp düzenine alışırsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.3,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yağ sıçramasına ve kimyasala uygun kapalı gözlük ve alkaliye dayanıklı eldiven",
          "is_mandatory": true,
          "approx_cost": 300,
          "note": "Tahmini TL. Gerçek üretim için gereklidir."
        },
        {
          "item": "Dijital terazi",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Küçük partilerde reçetenin gerektirdiği hassasiyeti sağlamalı."
        },
        {
          "item": "Alkaliye dayanıklı kap, spatula ve kalıp",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Üretim araçlarını gıdadan ayır. Alüminyum kullanma."
        },
        {
          "item": "Reçeteye uygun yağ, saf su ve sodyum hidroksit",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Küçük parti için malzeme payı. Aylık sabit gider yok, ilk haftaki su provaları için satın alman gerekmez."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kalıbında 100 gramlık su provası yap",
      "duration_minutes": 10,
      "materials_needed": "Terazi, ağızlı kap, su, kalıp ve kâğıt.",
      "home_alternative": "Kalıp yerine temiz bir yoğurt kabı kullan. Terazin yoksa ölçü kabıyla 100 ml su aktararak döküşü çalış.",
      "steps": [
        "Boş ağızlı kabı teraziye yerleştir.",
        "Dara tuşuyla göstergedeki ağırlığı sıfırla.",
        "Kapta 100 g su tart.",
        "Suyu yavaşça kalıba aktar."
      ],
      "success_criterion": "Terazide 100 g gördün ve suyu taşırmadan kalıba aktardın.",
      "expected_outcome": "Kalıbında 100 g suyun kapladığı yeri gösteren bir dolum örneği.",
      "safety_note": "Bu prova yalnızca suyla yapılır. Gerçek üretimde sodyum hidroksit ve taze sabun karışımı ciddi kimyasal yanıklara yol açabilir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dara provası",
        "goal": "Kabın ağırlığını ölçümden çıkar.",
        "duration_minutes": 10,
        "activity": "100 g suyu tartıp kalıba dök. Su seviyesini dışarıdan bir bantla işaretle."
      },
      {
        "day": 2,
        "title": "Kalıp kapasitesi",
        "goal": "Taşma payını gör.",
        "duration_minutes": 15,
        "activity": "Kalıbı suyla rahat bir dolum çizgisine kadar doldur. Bu suyu tartıp sonucu prova notuna yaz."
      },
      {
        "day": 3,
        "title": "Reçeteyi oku",
        "goal": "Yağ türünün neden önemli olduğunu anla.",
        "duration_minutes": 20,
        "activity": "Bir başlangıç atölyesinin kokusuz reçetesinde her yağın adını ve gramını ayrı satıra geçir. Yağ değişince alkali hesabının yeniden yapılması gerektiğini işaretle."
      },
      {
        "day": 4,
        "title": "Tezgâh yerleşimi",
        "goal": "Döküş yolunu boş tut.",
        "duration_minutes": 15,
        "activity": "Boş kapları sıraya koy. Kalıba ulaşırken hiçbir kabın üzerinden uzanman gerekmeyecek bir düzen kur."
      },
      {
        "day": 5,
        "title": "Koruma provası",
        "goal": "Güvenli çalışma koşullarını tanı.",
        "duration_minutes": 20,
        "activity": "Sodyum hidroksitin güvenlik bilgi formunda göz koruması, havalandırma ve sıçrama bölümlerini bul. Suya erişimini ve kapların uygunluğunu kontrol et."
      },
      {
        "day": 6,
        "title": "Kesintisiz prova",
        "goal": "Tartım sırasını ezbere bırakma.",
        "duration_minutes": 25,
        "activity": "Üç kabı A, B ve C diye etiketle. Her birine farklı miktarda yalnızca su tart ve her ölçümü hemen kâğıda geçir."
      },
      {
        "day": 7,
        "title": "İlk parti kartı",
        "goal": "Gözetimli üretime hazırlan.",
        "duration_minutes": 15,
        "activity": "Atölyeye götürmek için yağ türleri, tartımlar, kalıptan çıkarma ve kür takibi için alanları olan bir kart hazırla. Kür, sabunun kullanımdan önce dinlendiği dönemdir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: soğuk yöntem sabun güvenliği",
        "url": "https://www.youtube.com/results?search_query=so%C4%9Fuk+y%C3%B6ntem+sabun+g%C3%BCvenli%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cold process soap lye safety beginner",
        "url": "https://www.youtube.com/results?search_query=cold+process+soap+lye+safety+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Saponification",
        "url": "https://en.wikipedia.org/wiki/Saponification",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Reçetedeki yağı değiştirip alkali miktarını aynı bırakmak.",
      "Kap değiştirince terazinin darasını almayı unutmak.",
      "Kalıptan çıkan sabunu kür süresi bitmeden kullanmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kostikle tek başıma çalışmak beni geriyor.",
        "solution": "İlk gerçek partiyi eğitmen eşliğinde yap. Evde suyla tartım ve döküm çalışabilirsin."
      },
      {
        "reason": "Rakamları birbirine karıştırıyorum.",
        "solution": "Her malzeme için ayrı kap kullan ve yalnızca tartımı biten satıra işaret koy."
      },
      {
        "reason": "Haftalarca bekleyince partileri unutuyorum.",
        "solution": "Her partinin yanına üretim tarihini ve reçetedeki kür kontrol tarihini yaz."
      }
    ]
  },
  "macrame-weaving": {
    "shortDescription": "Birkaç ipi sırayla sağdan ve soldan geçirerek desen kurarsın. İlk düzgün düğüm sıranı bile küçük bir duvar süsüne çevirebilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 0.8,
      "physical_movement": 0.2,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Pamuk makrome ipi",
          "is_mandatory": true,
          "approx_cost": 300,
          "note": "Tahmini TL. Açık renkli, yaklaşık 3 mm ipte düğüm yolunu kolay görürsün."
        },
        {
          "item": "Askı çubuğu",
          "is_mandatory": false,
          "approx_cost": 70,
          "note": "Pürüzsüz bir dal veya tahta kaşık sapı da olur."
        },
        {
          "item": "Saçak tarağı",
          "is_mandatory": false,
          "approx_cost": 80,
          "note": "Evdeki geniş dişli tarak yeter. İpi proje başına yenilersin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Dört uçla bir düz düğüm at",
      "duration_minutes": 10,
      "materials_needed": "İkişer ucu eşit sarkacak şekilde ortasından çubuğa bantlanmış iki parça 80 cm ip.",
      "home_alternative": "İki uzun ayakkabı bağcığını ortasından masaya bantla. Dört uç aşağı sarksın.",
      "steps": [
        "Soldaki ucu ortadaki iki ipin üstünden ve sağ ucun altından geçirerek solda bir halka bırak.",
        "Sağ ucu orta iplerin arkasından soldaki halkaya çıkarıp dış uçları eşitçe çek.",
        "Bu kez sağ ucu orta iplerin üstünden ve sol ucun altından geçirerek sağda bir halka bırak.",
        "Sol ucu orta iplerin arkasından sağdaki halkaya çıkarıp iki dış ucu sık."
      ],
      "success_criterion": "Ortadaki iki ip düz kalıyor ve üstlerinde dönmeden duran bir düğüm görüyorsun.",
      "expected_outcome": "Biri soldan, diğeri sağdan başlayan iki yarımdan oluşan bir düz düğüm.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düz düğüm",
        "goal": "Sağ ve sol geçişi ayırt et.",
        "duration_minutes": 15,
        "activity": "İlk düğümü üç kez çöz ve yeniden at. Başlayan uca renkli bir ip bağla."
      },
      {
        "day": 2,
        "title": "Beşli sıra",
        "goal": "Gerginliği eşitle.",
        "duration_minutes": 20,
        "activity": "Üst üste beş düz düğüm at. Sırayı masaya yatırıp en geniş düğümü bul."
      },
      {
        "day": 3,
        "title": "Sarmal deneyi",
        "goal": "Dönüşün nedenini gör.",
        "duration_minutes": 20,
        "activity": "Ayrı bir ipte yalnızca soldan başlayan yarım düğümü sekiz kez tekrarla. Şeridi dün yaptığın düz sırayla karşılaştır."
      },
      {
        "day": 4,
        "title": "Çubuğa bağla",
        "goal": "Eşit uzunlukta uçlar hazırla.",
        "duration_minutes": 25,
        "activity": "Dört eşit ipi ikiye katla. Her kat yerini çubuğun üzerinden sarkıtıp iki ucu kendi halkasından geçir."
      },
      {
        "day": 5,
        "title": "Şaşırtmalı sıra",
        "goal": "İki sütunu birbirine bağla.",
        "duration_minutes": 35,
        "activity": "Sekiz ucu dörderli iki gruba ayırıp her gruba bir düz düğüm at. Alt sırada ortadaki dört ucu bir düğümle birleştir."
      },
      {
        "day": 6,
        "title": "Mini duvar süsü",
        "goal": "Deseni dengeli büyüt.",
        "duration_minutes": 35,
        "activity": "İki düğümlü ve tek düğümlü sıraları dönüşümlü tekrarla. Aralarına aynı genişlikte karton koyarak boşluğu eşitle."
      },
      {
        "day": 7,
        "title": "Saçak çizgisi",
        "goal": "Alt kenarı tamamla.",
        "duration_minutes": 25,
        "activity": "Süsü asıp iplerin serbestçe düşmesini bekle. Kâğıttan düz veya V biçimli bir kılavuz kes ve saçak uçlarını ona göre kısalt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: makrome düz düğüm başlangıç",
        "url": "https://www.youtube.com/results?search_query=makrome+d%C3%BCz+d%C3%BC%C4%9F%C3%BCm+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: macrame alternating square knots",
        "url": "https://www.youtube.com/results?search_query=macrame+alternating+square+knots",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Macramé",
        "url": "https://en.wikipedia.org/wiki/Macram%C3%A9",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her yarım düğüme aynı taraftan başlayıp düz sırayı döndürmek.",
      "Ortadaki taşıyıcı ipleri dış uçlarla karıştırmak.",
      "Süsü asmadan saçağı son boyuna kesmek."
    ],
    "quit_reasons": [
      {
        "reason": "Hangi ucun nereye gittiğini kaybediyorum.",
        "solution": "İki dış uca farklı renk bant tak. Orta ipleri bantlamadan bırak."
      },
      {
        "reason": "Sıra araları yamuk görünüyor.",
        "solution": "Düğümlerin arasına bir karton şerit yerleştirip her sırayı onun kenarında sık."
      },
      {
        "reason": "Uzun ipler birbirine dolanıyor.",
        "solution": "Her ucun fazlasını ayrı bir küçük yumak yapıp gevşek lastikle tuttur."
      }
    ]
  },
  "origami-folding": {
    "shortDescription": "Bir kare kâğıdı birkaç katla masanda duran küçük bir eve dönüştürebilirsin. Köşeleri buluştururken desenin hangi yüze çıkacağını tahmin etmek de işin eğlencesi.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kare kâğıt",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki kullanılmış bir sayfadan 15 cm'lik kare çıkar."
        },
        {
          "item": "Çift renkli origami kâğıdı",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Tahmini TL; iki yüzü ayırt etmeyi kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bir evin çatısını katla",
      "duration_minutes": 10,
      "materials_needed": "Bir kare kâğıt",
      "home_alternative": "Eski bir takvim yaprağının boş köşesinden kare kesebilirsin.",
      "steps": [
        "Kareyi üst kenarı alt kenara gelecek şekilde ikiye katla.",
        "Dikdörtgenin sağ ve sol kısa kenarlarını buluşturup açarak ortayı işaretle.",
        "Sol üst köşeyi, üst kenarın sol yarısı orta izin üzerine yatana kadar içe katla.",
        "Aynı katı sağ üst köşede tekrarla."
      ],
      "success_criterion": "İki eğimli kenar ortada bir çatı tepesi oluşturuyor; altta dikdörtgen bir duvar kalıyor.",
      "expected_outcome": "Pencere çizebileceğin yassı bir kâğıt ev.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk çatı",
        "goal": "Kenarları hizala.",
        "duration_minutes": 10,
        "activity": "İlk evini geniş bir kâğıtla katla."
      },
      {
        "day": 2,
        "title": "Kare kontrolü",
        "goal": "Başlangıç şeklini doğru hazırla.",
        "duration_minutes": 15,
        "activity": "Üç kare hazırla; köşegen boyunca katlayıp kenarların örtüşmesini kontrol et."
      },
      {
        "day": 3,
        "title": "İki yüz",
        "goal": "Desenin yerini öngör.",
        "duration_minutes": 15,
        "activity": "Bir yüzü renkli iki kareyi zıt yüzleri yukarı bakacak şekilde eve dönüştür."
      },
      {
        "day": 4,
        "title": "Köşe ayracı",
        "goal": "Bir cep katını öğren.",
        "duration_minutes": 25,
        "activity": "Bir köşe ayracı anlatımını izleyerek kitap sayfasına geçen üçgen bir cep katla."
      },
      {
        "day": 5,
        "title": "Hafızadan katla",
        "goal": "Kat sırasını hatırla.",
        "duration_minutes": 15,
        "activity": "Ayracı örneğe bakmadan yeniden yap; takıldığın katı işaretle."
      },
      {
        "day": 6,
        "title": "Küçük mahalle",
        "goal": "Ölçeğin etkisini gör.",
        "duration_minutes": 20,
        "activity": "Üç farklı boy kareden evler katlayıp çatılarını yan yana getir."
      },
      {
        "day": 7,
        "title": "Kat tarifi",
        "goal": "Bir modeli tekrar edilebilir kıl.",
        "duration_minutes": 20,
        "activity": "Sevdiğin modelin katlarını oklarla çiz ve çiziminden bir kopya yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: origami üçgen köşe ayracı yapımı",
        "url": "https://www.youtube.com/results?search_query=origami+%C3%BC%C3%A7gen+k%C3%B6%C5%9Fe+ayrac%C4%B1+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: origami corner bookmark for beginners",
        "url": "https://www.youtube.com/results?search_query=origami+corner+bookmark+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi · Origami",
        "url": "https://tr.wikipedia.org/wiki/Origami",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kenarlar birleşmeden kat izini bastırmak",
      "Kare yerine hafif dikdörtgen bir parçayla başlamak",
      "Cep katında bütün katmanları birlikte açmak"
    ],
    "quit_reasons": [
      {
        "reason": "Model yamuk çıkıyor.",
        "solution": "Önce iki köşeyi sabitle, sonra parmağını katın ortasından dışa kaydır."
      },
      {
        "reason": "Videoda hangi yüzün üstte kaldığını kaçırıyorsun.",
        "solution": "Kâğıdın bir yüzüne küçük bir nokta koy."
      },
      {
        "reason": "Kat sırası uzun geliyor.",
        "solution": "Dört adımlı eve dön; bugün yalnızca çatıyı düzgün çıkarmayı hedefle."
      }
    ]
  },
  "terrarium-building": {
    "shortDescription": "Kapaklı bir kavanozda küçük bir orman köşesi kurup suyun camda toplanışını izleyebilirsin. En ilginç değişimleri bazen hiçbir şey eklemeden fark edersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.6,
      "creativity": 0.8,
      "physical_movement": 0.15,
      "discovery_curation": 0.9,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kapaklı geniş ağızlı cam kap",
          "is_mandatory": true,
          "approx_cost": 230,
          "note": "Tahmini TL; evdeki sağlam kavanoz da olur."
        },
        {
          "item": "Teraryuma uygun bitki harcı",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Hafif, suyu tutarken hava da geçiren harç seç."
        },
        {
          "item": "Küçük köklü fitonya",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Yaprakları kapağa değmeyecek boyda bir fide al."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Fitonyaya kavanozda bir yer aç",
      "duration_minutes": 15,
      "materials_needed": "Temiz ve kuru kapaklı kavanoz, hafif nemli harç, küçük fitonya, kaşık",
      "home_alternative": "Bitki almadan önce reçel kavanozuna bir saksı fidesini kabıyla indirerek boyunu ve ağız genişliğini dene.",
      "steps": [
        "Kavanoza kök topunu örtecek derinlikte hafif nemli harç koy.",
        "Kaşıkla ortada kök topu kadar bir çukur aç.",
        "Fitonyayı saksısından çıkarıp kök topunu çukura oturtarak çevresini harçla doldur.",
        "Kapağı kapalı kavanozu doğrudan güneş almayan aydınlık bir yere yerleştir."
      ],
      "success_criterion": "Bitki dik duruyor, yaprakları cama sıkışmıyor ve dipte su birikmiyor.",
      "expected_outcome": "İlk haftasında nemini gözlemleyebileceğin tek bitkili bir teraryum.",
      "safety_note": "Çatlak cam kullanma; kapalı kavanoz doğrudan güneşte hızla ısınabilir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yerleşim",
        "goal": "Fideyi yerleştir.",
        "duration_minutes": 15,
        "activity": "Kavanozu kur ve ön yüzünü küçük bir kâğıt etikette belirt."
      },
      {
        "day": 2,
        "title": "Camdaki su",
        "goal": "Gün içindeki farkı gör.",
        "duration_minutes": 15,
        "activity": "Sabah ve akşam camdaki buğunun kapladığı alanı iki küçük çizimle kaydet."
      },
      {
        "day": 3,
        "title": "Işık turu",
        "goal": "Doğrudan güneşi fark et.",
        "duration_minutes": 15,
        "activity": "Farklı saatlerde kavanoza güneş vurup vurmadığını kontrol et; gerekiyorsa yerini değiştir."
      },
      {
        "day": 4,
        "title": "Yaprak portresi",
        "goal": "Bitkinin ilk hâlini kaydet.",
        "duration_minutes": 20,
        "activity": "Bir yaprağın şeklini, damar rengini ve duruşunu çiz."
      },
      {
        "day": 5,
        "title": "Nem kararı",
        "goal": "Gerektiğinde müdahale et.",
        "duration_minutes": 15,
        "activity": "Cam gün boyu iri damlalarla kaplıysa kısa süre havalandır; hafif sabah buğusunu günlüğüne işle."
      },
      {
        "day": 6,
        "title": "Zemin haritası",
        "goal": "Değişimleri takip et.",
        "duration_minutes": 15,
        "activity": "Harç yüzeyini dışarıdan inceleyip düşen yaprakların ve ıslak bölgelerin yerini çiz."
      },
      {
        "day": 7,
        "title": "İlk hafta kaydı",
        "goal": "Bakım kararını gözleme dayandır.",
        "duration_minutes": 20,
        "activity": "Buğu çizimlerinle bugünkü camı karşılaştır; gelecek hafta izleyeceğin bir değişken seç."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kapalı teraryum fitonya nem dengesi",
        "url": "https://www.youtube.com/results?search_query=kapal%C4%B1+teraryum+fitonya+nem+dengesi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: closed terrarium fittonia condensation",
        "url": "https://www.youtube.com/results?search_query=closed+terrarium+fittonia+condensation",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Terrarium",
        "url": "https://en.wikipedia.org/wiki/Terrarium",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hafif buğuyu görür görmez yeniden sulamak",
      "Kapalı kaba kuru ortam seven kaktüs koymak",
      "Fidenin büyüyeceği boşluğu bırakmamak"
    ],
    "quit_reasons": [
      {
        "reason": "Cam sürekli ıslak kalıyor.",
        "solution": "Sulamaya ara ver; kısa havalandırmalardan sonra camın gün içinde açılıp açılmadığını izle."
      },
      {
        "reason": "Kavanozun ağzından elin geçmiyor.",
        "solution": "Dikimden önce boş kapta kaşıkla prova yap veya daha geniş ağızlı bir kap seç."
      },
      {
        "reason": "Her gün aynı görünüyor.",
        "solution": "Tek bir sürgünü işaretle ve haftada bir aynı açıdan çiz."
      }
    ]
  },
  "linocut-printmaking": {
    "shortDescription": "Linolyumda açtığın oyuklar baskıda kâğıdın renginde kalır. Tek bir yaprak çizerek bu ters mantığın desenini nasıl değiştirdiğini görebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.95,
      "physical_movement": 0.25,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yumuşak baskı plakası",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Tahmini TL; küçük boyla başla."
        },
        {
          "item": "Saplı oyma ucu",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Tek bir dar U uç ilk desen için yeter."
        },
        {
          "item": "Su bazlı yüksek baskı boyası",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Tek renk küçük tüp seç."
        },
        {
          "item": "Küçük kauçuk merdane",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Boyayı plakanın yüksek yüzeyine yayar."
        },
        {
          "item": "Kâğıt, kaşık ve kaydırmaz altlık",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki düz kâğıdı, eski kaşığı ve sağlam bir silikon altlığı kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Oymadan önce ilk baskını çiz",
      "duration_minutes": 12,
      "materials_needed": "Kâğıt, koyu renk kalem, küçük baskı plakası",
      "home_alternative": "Plaka yerine kartondan bir şablon kes; ilk görev için oyma aleti gerekmiyor.",
      "steps": [
        "Kâğıda plakanın çevresini çiz.",
        "Çerçevenin içine tek bir geniş yaprak çiz.",
        "Yaprağın içine kalın bir orta damar ekle.",
        "Baskıda boyalı kalacak yaprak yüzeyini karala; damar ve çevreyi beyaz bırak."
      ],
      "success_criterion": "Çizime baktığında oyulacak damarı ve boyayı taşıyacak alanı ayrı ayrı gösterebiliyorsun.",
      "expected_outcome": "Plakaya aktarabileceğin iki tonlu bir yaprak taslağı.",
      "safety_note": "Oymaya geçtiğinde plakayı kaydırmaz zeminde sabitle; boşta kalan elini ucun gerisinde tut ve vücudundan uzağa doğru oy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Siyah ve beyaz",
        "goal": "Oyulacak alanı seç.",
        "duration_minutes": 15,
        "activity": "Yaprak taslağını hazırla ve beyaz bölgeleri incele."
      },
      {
        "day": 2,
        "title": "Ayna provası",
        "goal": "Baskının yönünü öngör.",
        "duration_minutes": 20,
        "activity": "Taslağı pencereye dayayıp arkasından kopyala; bu ters çizimi plakaya geçir."
      },
      {
        "day": 3,
        "title": "İlk oluklar",
        "goal": "Ucun hareketini tanı.",
        "duration_minutes": 25,
        "activity": "Artan bir plaka parçasında kendinden uzağa beş kısa, sığ oluk aç."
      },
      {
        "day": 4,
        "title": "Yaprağı oy",
        "goal": "Boyasız alanları aç.",
        "duration_minutes": 35,
        "activity": "Önce damarı, sonra çevreyi küçük parçalar hâlinde oy; dönüşlerde plakayı çevir."
      },
      {
        "day": 5,
        "title": "Prova baskısı",
        "goal": "İlk izi al.",
        "duration_minutes": 30,
        "activity": "Boyayı düz bir yüzeyde merdaneyle incelt, plakaya sür ve üstündeki kâğıdı kaşığın sırtıyla ovuştur."
      },
      {
        "day": 6,
        "title": "Tek düzeltme",
        "goal": "İstenmeyen bir izi gider.",
        "duration_minutes": 25,
        "activity": "Prova baskısındaki bir lekeyi bul; temiz ve kuru plakada karşılığını biraz daha oyup yeniden bas."
      },
      {
        "day": 7,
        "title": "Küçük seri",
        "goal": "Aynı plakadan iki baskı al.",
        "duration_minutes": 30,
        "activity": "İki kâğıda ayrı baskı al; kuruyunca arkalarına tarih ve kullandığın kâğıdı yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: linol baskı oyma ve kaşıkla baskı",
        "url": "https://www.youtube.com/results?search_query=linol+bask%C4%B1+oyma+ve+ka%C5%9F%C4%B1kla+bask%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner linocut hand printing with a spoon",
        "url": "https://www.youtube.com/results?search_query=beginner+linocut+hand+printing+with+a+spoon",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Linocut",
        "url": "https://en.wikipedia.org/wiki/Linocut",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Baskıda koyu çıkmasını istediğin kısmı oymak",
      "Tek geçişte derin bir oluk açmaya çalışmak",
      "Fazla boyayla ince oyukları doldurmak"
    ],
    "quit_reasons": [
      {
        "reason": "Desen baskıda kayboluyor.",
        "solution": "Bir sonraki provada yalnızca boya miktarını azalt; iki izi yan yana incele."
      },
      {
        "reason": "Kıvrımlarda uç takılıyor.",
        "solution": "Daha kısa kesiler yap ve yönü her kesiden önce plakayı çevirerek ayarla."
      },
      {
        "reason": "Her hata kalıcı geliyor.",
        "solution": "Asıl desenin yanında bir deneme parçası tut; yeni çizgiyi önce orada oy."
      }
    ]
  },
  "amigurumi-crochet": {
    "shortDescription": "Tığındaki tek ilmekten başlayıp avucuna sığan tombul bir figür örebilirsin. İlk küçük top, daha sonra yapacağın başların ve gövdelerin temelidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.85,
      "creativity": 0.85,
      "physical_movement": 0.15,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Açık renk pamuklu ip",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Tahmini TL; düz ve tüysüz ipte ilmekler görünür."
        },
        {
          "item": "İpe uygun tığ",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Başlangıç boyunu ip etiketinden seç."
        },
        {
          "item": "Oyuncak dolgusu",
          "is_mandatory": true,
          "approx_cost": 70,
          "note": "İlk top için küçük paket yeter."
        },
        {
          "item": "Küt uçlu yün iğnesi",
          "is_mandatory": true,
          "approx_cost": 40,
          "note": "Kalan açıklığı kapatıp ipi gizlemek için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Altı sık iğnelik bir başlangıç halkası ör",
      "duration_minutes": 15,
      "materials_needed": "Açık renk ip, tığ, işaret için farklı renkte kısa ip",
      "home_alternative": "Ödünç bir tığ ve artan ip kullan; tur işaretleyicisi yerine kısa ip parçası geçir.",
      "steps": [
        "Ayarlanabilir bir başlangıç düğümünü tığına geçir.",
        "İpi tığla yakalayıp mevcut ilmekten çekme hareketini iki kez yaparak iki zincir ör.",
        "Tığdan ikinci zincire altı sık iğne yap: her seferinde aynı deliğe bat, ip çek, yeniden ip alıp tığdaki iki ilmekten geçir.",
        "Altıncı sık iğnenin tepesinden renkli işaret ipini geçir."
      ],
      "success_criterion": "Ortadaki deliğin çevresinde altı küçük V sayabiliyorsun.",
      "expected_outcome": "Figürün başına dönüşebilecek, son ilmeği işaretli küçük bir halka.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Altı ilmek",
        "goal": "Başlangıç turunu say.",
        "duration_minutes": 15,
        "activity": "İki zincirli başlangıcı dene ve altı sık iğnenin tepelerini bul."
      },
      {
        "day": 2,
        "title": "Çemberi büyüt",
        "goal": "Artırmayı öğren.",
        "duration_minutes": 25,
        "activity": "Her ilmeğe iki sık iğne örerek altıdan on ikiye çık; işareti yeni turun sonuna taşı."
      },
      {
        "day": 3,
        "title": "Eşit genişleme",
        "goal": "Artırmaları dağıt.",
        "duration_minutes": 25,
        "activity": "Bir ilmeğe tek, sonrakine çift sık iğne ör; bu ikiliyi altı kez tekrarlayıp on sekiz ilmek say."
      },
      {
        "day": 4,
        "title": "Yan duvar",
        "goal": "Hacim oluştur.",
        "duration_minutes": 30,
        "activity": "Her ilmeğe bir sık iğne örerek on sekizer ilmeklik üç tur tamamla."
      },
      {
        "day": 5,
        "title": "Ağzı daralt",
        "goal": "Eksiltmeyi dene.",
        "duration_minutes": 30,
        "activity": "Bir sık iğne ör, sonraki iki ilmeği birlikte ör; altı tekrarla on iki ilmeğe düş."
      },
      {
        "day": 6,
        "title": "Topu kapat",
        "goal": "Dolguyu içeride tut.",
        "duration_minutes": 30,
        "activity": "İçine az dolgu koy, altı eksiltme yap ve uzun bıraktığın ipi son altı ilmekten iğneyle geçirip büz."
      },
      {
        "day": 7,
        "title": "Yüz ifadesi",
        "goal": "Topa karakter ver.",
        "duration_minutes": 25,
        "activity": "Kontrast iplikle iki kısa göz ve küçük bir ağız işle; ip uçlarını içeri gizle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: amigurumi iki zincirle başlama sık iğne",
        "url": "https://www.youtube.com/results?search_query=amigurumi+iki+zincirle+ba%C5%9Flama+s%C4%B1k+i%C4%9Fne",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: amigurumi ball chain two start single crochet",
        "url": "https://www.youtube.com/results?search_query=amigurumi+ball+chain+two+start+single+crochet",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Amigurumi",
        "url": "https://en.wikipedia.org/wiki/Amigurumi",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tığdaki hareketli ilmeği tur sayısına katmak",
      "Tur sonu işaretini eski yerinde bırakmak",
      "Tığı sokabilmek için zorlayacak kadar sıkı örmek"
    ],
    "quit_reasons": [
      {
        "reason": "Sayımı sık sık kaybediyorsun.",
        "solution": "Her tur bitince işareti taşı ve toplamı bir kâğıda yaz."
      },
      {
        "reason": "İlmeklerin tepesi seçilmiyor.",
        "solution": "İlk topu açık renk, tüysüz iple ve yandan gelen ışıkta ör."
      },
      {
        "reason": "Dolgudan sonra aralar açılıyor.",
        "solution": "Kapatmadan önce bir tutam dolguyu geri çıkar ve yüzeyi yeniden kontrol et."
      }
    ]
  },
  "resin-jewelry": {
    "shortDescription": "Kurutulmuş bir çiçeğin hangi yüzünün kolyede görüneceğini seçip onu şeffaf reçinenin içinde saklayabilirsin. En rahat başlangıç, çiçek yerleşimini kuru kalıpta denemek.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.85,
      "creativity": 0.95,
      "physical_movement": 0.15,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.45,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "İki bileşenli takı döküm epoksisi",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Tahmini TL; küçük döküme uygun, talimatlı set seç."
        },
        {
          "item": "Delik pimli silikon kolye kalıbı",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Pim, kordon deliğini dökümde oluşturur."
        },
        {
          "item": "Nitril eldiven ve sıçrama gözlüğü",
          "is_mandatory": true,
          "approx_cost": 230,
          "note": "Ürünün güvenlik bilgi formundaki koruma şartlarını kontrol et."
        },
        {
          "item": "Ölçü kabı, çubuk ve koruyucu örtü",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Hacimle ölçülen set için; gıdayla temas etmeyecek araçlar kullan."
        },
        {
          "item": "Preslenmiş kuru çiçek ve kordon",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Bir küçük çiçek ve bir kolyelik kordon yeter."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çiçeğin ön yüzünü kuru provada seç",
      "duration_minutes": 12,
      "materials_needed": "Kuru çiçek, kalıp, kâğıt, kalem",
      "home_alternative": "Kâğıda bir kolye ucu çiz ve çiçek yerine kâğıttan kestiğin küçük bir yaprak kullan.",
      "steps": [
        "Kalıbın dış çizgisini kâğıda geçir.",
        "Kordon deliğinin yerini çizimde işaretle.",
        "Çiçeği çizimin içinde döndürerek beğendiğin yönü seç.",
        "Kalıp tabanı ön yüz olacak şekilde çiçeği kalıba yüzüstü yerleştir."
      ],
      "success_criterion": "Çiçeğin taç yaprakları kenarlara taşmıyor ve kordon deliği açık kalıyor.",
      "expected_outcome": "Reçine karıştırmadan karar verdiğin bir kolye düzeni.",
      "safety_note": "Gerçek döküm için ürünün istediği havalandırmayı ve koruyucuları sağla. Çıplak cilde teması önle; çalışma alanını çocuklardan, evcil hayvanlardan ve yiyeceklerden uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kuru kompozisyon",
        "goal": "Çiçeğin yönünü seç.",
        "duration_minutes": 12,
        "activity": "İki yerleşim dene ve beğendiğinin dış çizgisini sakla."
      },
      {
        "day": 2,
        "title": "Ürün kartı",
        "goal": "Setine özgü ölçüleri öğren.",
        "duration_minutes": 25,
        "activity": "Etiketten oranı, ölçüm birimini, en az karışım miktarını, kalınlık sınırını ve kür sürelerini bir karta yaz."
      },
      {
        "day": 3,
        "title": "Masa provası",
        "goal": "Döküm yerini hazırla.",
        "duration_minutes": 25,
        "activity": "Güvenlik bilgi formunu kontrol et; uygun alanda kalıbı düzleştirip kapları ve koruyucuları erişim sırasına diz."
      },
      {
        "day": 4,
        "title": "İlk döküm",
        "goal": "Bir küçük kalıbı doldur.",
        "duration_minutes": 35,
        "activity": "Koruyucularını tak; bileşenleri ürün talimatına göre ölçüp karıştır. Çiçeği seçtiğin yönde yerleştirerek kalıbı izin verilen kalınlıkta doldur."
      },
      {
        "day": 5,
        "title": "Kordon örneği",
        "goal": "Bekleme süresinde bağlantıyı dene.",
        "duration_minutes": 20,
        "activity": "Dökümü yerinde bırak; delikli karton bir modelde kordon boyunu ve düğümünü ayarla."
      },
      {
        "day": 6,
        "title": "Kalıptan ayırma",
        "goal": "Doğru çıkarma zamanını bul.",
        "duration_minutes": 20,
        "activity": "Ürünün kalıptan çıkarma süresini kontrol et; koşullar uygunsa silikonu geriye sıyır. Süre dolmadıysa ikinci taslağı çiz."
      },
      {
        "day": 7,
        "title": "Takıya geçiş",
        "goal": "Parçanın takılmaya hazır olup olmadığını belirle.",
        "duration_minutes": 25,
        "activity": "Tam kür süresi ve koşulları sağlandıysa yüzeyi ve kenarları kontrol et; yalnızca sert, yapışmayan, düzgün parçaya kordon geçir. Kür sürüyorsa bitiş tarihini kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: epoksi kuru çiçek kolye silikon kalıp",
        "url": "https://www.youtube.com/results?search_query=epoksi+kuru+%C3%A7i%C3%A7ek+kolye+silikon+kal%C4%B1p",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: pressed flower epoxy pendant beginner safety",
        "url": "https://www.youtube.com/results?search_query=pressed+flower+epoxy+pendant+beginner+safety",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Epoxy",
        "url": "https://en.wikipedia.org/wiki/Epoxy",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Taze veya hâlâ nemli çiçeği kalıba koymak",
      "Ağırlık oranını hacim oranı gibi kullanmak",
      "Kalıptan çıkma süresini tam kür süresiyle karıştırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Parça yapışkan kalıyor.",
        "solution": "Parçayı takma; ölçüm birimini, ortam sıcaklığını ve kür süresini ürün kartından kontrol et. Kürlenmemiş atığı ürün talimatına göre uzaklaştır."
      },
      {
        "reason": "Çiçek hep kalıba büyük geliyor.",
        "solution": "Tek bir taç yaprağıyla prova yap ve kenarında şeffaf bir pay bırak."
      },
      {
        "reason": "Evde uygun döküm alanın yok.",
        "solution": "Kuru tasarımlarını kâğıtta hazırla; dökümü uygun donanımlı bir atölyede yap."
      }
    ]
  },
  "embroidery-hoop": {
    "shortDescription": "Bir kumaş parçasına kısa dikişlerle kendi çizgini işleyebilirsin. Aynı kasnakta küçük bir dal motifiyle sayılı kanaviçe çarpılarını yan yana denemek eline hangisinin yakıştığını gösterir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.85,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Küçük nakış kasnağı",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Tahmini TL; 12–15 cm çap elde rahat tutulur."
        },
        {
          "item": "Sayılabilir dokulu keten",
          "is_mandatory": true,
          "approx_cost": 85,
          "note": "Kenarları kasnaktan taşacak bir parça seç."
        },
        {
          "item": "İki renk nakış ipliği",
          "is_mandatory": true,
          "approx_cost": 95,
          "note": "Katlarına ayrılabilen muline iplik seç."
        },
        {
          "item": "Nakış iğnesi",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Gözü iki kat ipliği rahat geçirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kesik bir çizgiyi kumaşa işle",
      "duration_minutes": 12,
      "materials_needed": "Kasnak, kumaş, iğne, iki kat nakış ipliği, kurşun kalem",
      "home_alternative": "Kasnaksız denemek için eski, esnemeyen bir gömlek parçasını elinde hafifçe gergin tut.",
      "steps": [
        "Kumaşı iki kasnak halkası arasına kırışıksız ger.",
        "Kumaşa yaklaşık 3 cm uzunluğunda soluk bir çizgi çek.",
        "İğneye 30 cm kadar ip geçirip uzun ucuna küçük bir düğüm at.",
        "Çizginin başında alttan üste çıkarak iğneyi çizgi boyunca eşit aralıklarla alta ve üste geçir."
      ],
      "success_criterion": "İpişmeden düz duran kumaşta en az beş ayrı dikiş ve aralarında küçük boşluklar görüyorsun.",
      "expected_outcome": "Temel teyel dikişiyle işlediğin kısa bir çizgi.",
      "safety_note": "Ara verirken iğneyi iğneliğe sapla; kumaşın veya koltuğun üzerinde bırakma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kesik çizgi",
        "goal": "İp gerginliğini hisset.",
        "duration_minutes": 15,
        "activity": "İlk çizgini işle ve kasnağı gevşetince kumaşın düz kalıp kalmadığına bak."
      },
      {
        "day": 2,
        "title": "Geri dikiş",
        "goal": "Kesintisiz çizgi oluştur.",
        "duration_minutes": 25,
        "activity": "Her yeni dikişte iğneyi önceki dikişin bittiği deliğe geri batırarak bir dal sapı işle."
      },
      {
        "day": 3,
        "title": "Yaprak kıvrımı",
        "goal": "Eğriyi takip et.",
        "duration_minutes": 25,
        "activity": "Sapın iki yanına birer yaprak çiz; sivri uçlarda dikiş boyunu kısalt."
      },
      {
        "day": 4,
        "title": "İlk çarpılar",
        "goal": "Kanaviçe birimini tanı.",
        "duration_minutes": 25,
        "activity": "Ketenin ikiye iki dokuma ipliğini kare say; beş kareye aynı yönde eğik dikiş atıp ters yönde dönerek çarpıları tamamla."
      },
      {
        "day": 5,
        "title": "Kareli tomurcuk",
        "goal": "Sayarak desen kur.",
        "duration_minutes": 30,
        "activity": "Kareli kâğıtta bir, üç ve bir karelik üç sıra boya; bu beş çarpıyı dalın ucuna işle."
      },
      {
        "day": 6,
        "title": "İkinci renk",
        "goal": "Motife vurgu ekle.",
        "duration_minutes": 30,
        "activity": "Yaprakların ortasına ikinci renkle birer damar işle; ip uçlarını arkadaki dikişlerin altından geçir."
      },
      {
        "day": 7,
        "title": "Kasnaktan çıkar",
        "goal": "Bitmiş dokuyu incele.",
        "duration_minutes": 25,
        "activity": "Kumaşı düz zemine yay; dal ve tomurcuğu kontrol edip örneklerinin yanına kullandığın ip katını yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kasnak nakışı geri dikiş ve kanaviçe",
        "url": "https://www.youtube.com/results?search_query=kasnak+nak%C4%B1%C5%9F%C4%B1+geri+diki%C5%9F+ve+kanavi%C3%A7e",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: running stitch backstitch counted cross stitch beginner",
        "url": "https://www.youtube.com/results?search_query=running+stitch+backstitch+counted+cross+stitch+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Embroidery",
        "url": "https://en.wikipedia.org/wiki/Embroidery",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çok uzun iple çalışıp düğüm oluşturmak",
      "Kumaşı büzecek kadar sert çekmek",
      "Çarpıların üst kolunu sıradan sıraya ters çevirmek"
    ],
    "quit_reasons": [
      {
        "reason": "Çizgiler titrek görünüyor.",
        "solution": "Kıvrımda daha kısa dikiş at; düz bölümde önceki boyuna dön."
      },
      {
        "reason": "Ketenin iplerini saymak yoruyor.",
        "solution": "Çarpı provanı daha iri kareli bir etamin parçasında yap."
      },
      {
        "reason": "Arka yüz karışıyor.",
        "solution": "Uzak bir bölüme geçerken ipi arkadan uzun taşımak yerine mevcut dikişlerin altında sabitleyip kes."
      }
    ]
  },
  "miniature-painting": {
    "shortDescription": "Avucundan küçük bir figürde pelerinin kıvrımını tek bir açık renk çizgisiyle belirginleştirebilirsin. İlk figüründe üç renk seçmek, ince ayrıntılara geçmeden bütünü görmeni kolaylaştırır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.95,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.55,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Önceden astarlanmış figür",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Tahmini TL; belirgin kıvrımlı, tek parçalı bir model seç."
        },
        {
          "item": "Üç su bazlı model akriliği",
          "is_mandatory": true,
          "approx_cost": 430,
          "note": "Bir ana renk, bir koyu kahve ve açık krem karıştırmaya yeter."
        },
        {
          "item": "Sivri uçlu yuvarlak fırça",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Ucu düzgün kapanan orta boy bir fırça tercih et."
        },
        {
          "item": "Palet ve durulama kabı",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Eski bir plastik kapak ve yalnızca boya için ayırdığın bir kavanoz kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Pelerinin bir yüzüne ince bir temel kat sür",
      "duration_minutes": 15,
      "materials_needed": "Astarlı figür, su bazlı akrilik, fırça, palet, su, kâğıt havlu",
      "home_alternative": "Elinde guaj ve karton varsa kartona birkaç kıvrım çiz; sınır içinde ince kat sürmeyi ücretsiz dene.",
      "steps": [
        "Palete bir damla ana renk koy.",
        "Nemli fırçayla boyayı palette kolay yayılacak kıvama getir.",
        "Fırçanın fazlasını paletin temiz kenarına sıyır.",
        "Boyayı pelerinin tek yüzüne, olukları doldurmadan ince bir kat hâlinde yay."
      ],
      "success_criterion": "Seçtiğin alan renk aldı ve kıvrımların çizgileri hâlâ seçiliyor; ilk katta astarın hafif görünmesi sorun değil.",
      "expected_outcome": "İnce temel kat ile kaplanmış bir pelerin yüzü.",
      "safety_note": "Fırçayı ağzında sivriltme; boya suyunu içeceklerden ayrı tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tek yüzey",
        "goal": "Boyanın akışını gör.",
        "duration_minutes": 15,
        "activity": "Pelerinin bir yüzüne ilk ince katı sür; fırçayı durulayıp ucunu düzelt."
      },
      {
        "day": 2,
        "title": "Düz renk",
        "goal": "Örtücülüğü katlarla kur.",
        "duration_minutes": 25,
        "activity": "Kuruyan yüzeye ikinci ince katı geç ve pelerinin kalanını aynı renkle boya."
      },
      {
        "day": 3,
        "title": "Üç renk haritası",
        "goal": "Büyük bölgeleri ayır.",
        "duration_minutes": 30,
        "activity": "Çizme ve kemere koyu kahve, açık kalmasını istediğin bölgelere krem uygula."
      },
      {
        "day": 4,
        "title": "Kıvrım gölgesi",
        "goal": "Çukurlara derinlik ver.",
        "duration_minutes": 25,
        "activity": "Ana renge az kahve karıştır; bu koyu tonu yalnızca iki derin kıvrımın içine sür."
      },
      {
        "day": 5,
        "title": "Işık çizgisi",
        "goal": "Çıkıntılı kenarı vurgula.",
        "duration_minutes": 30,
        "activity": "Ana rengi kremle hafifçe aç; az yüklü fırçanın yanıyla iki kabarık kıvrıma ince bir iz bırak."
      },
      {
        "day": 6,
        "title": "Sınır temizliği",
        "goal": "Taşmaları toparla.",
        "duration_minutes": 25,
        "activity": "Kurumuş taşmaları komşu alanın temel rengiyle daralt; dirseklerini masaya dayayarak çalış."
      },
      {
        "day": 7,
        "title": "Masa mesafesi",
        "goal": "Figürü bütünüyle değerlendir.",
        "duration_minutes": 25,
        "activity": "Figürü kol boyu uzağa koy; en az seçilen kenara tek vurgu ekle ve renk karışımını kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: minyatür figür boyama ince kat gölgelendirme",
        "url": "https://www.youtube.com/results?search_query=minyat%C3%BCr+fig%C3%BCr+boyama+ince+kat+g%C3%B6lgelendirme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: miniature painting beginner cloak highlights",
        "url": "https://www.youtube.com/results?search_query=miniature+painting+beginner+cloak+highlights",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia · Miniature figure",
        "url": "https://en.wikipedia.org/wiki/Miniature_figure",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk katta tam örtücülük için boyayı kalın sürmek",
      "Yarı kurumuş katın üzerinden tekrar geçmek",
      "Fırçayı metal bileziğine kadar boyaya batırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Elin titreyince kenarlar taşıyor.",
        "solution": "İki bileğini birbirine yasla ve çizginin yönünü figürü çevirerek ayarla."
      },
      {
        "reason": "Gölge fazla sert görünüyor.",
        "solution": "Gölgeyle ana rengi palette karıştır; aradaki tonu iki rengin birleştiği yere ince sür."
      },
      {
        "reason": "Figürün yüzü gözünü korkutuyor.",
        "solution": "Bu figürde yüzü temel renkte bırakıp pelerin ve çizmelere odaklan."
      }
    ]
  },
  "mosaic-art": {
    "shortDescription": "Küçük cam ve seramik parçalarını yan yana getirip bir desen kurarsın. Aynı parçaları biraz araladığında desenin nasıl değiştiğini daha yapıştırmadan görebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Hazır mozaik taşları",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "TL tahmini. İki renk, benzer kalınlık ve yuvarlatılmış kenar seç."
        },
        {
          "item": "Sert pano altlığı",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Küçük bir iç mekân panosu için."
        },
        {
          "item": "Mozaik yapıştırıcısı",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Taş ve altlıkla uyumlu ürün seç."
        },
        {
          "item": "Hazır derz dolgusu",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Taş aralarını doldurmak için küçük ambalaj yeter."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki renkle basamak deseni diz",
      "duration_minutes": 12,
      "materials_needed": "İki renkte 16 eş boyutlu mozaik taşı, kâğıt, kalem.",
      "home_alternative": "İki farklı ambalajdan kestiğin karelerle aynı deseni ücretsiz dene.",
      "steps": [
        "Kâğıda dört taş eninde ve dört taş boyunda bir kare çiz.",
        "Bir renkten dört taşı sol üstten sağ alta basamak gibi diz.",
        "Boş yerleri ikinci renkle tamamla.",
        "Komşu taşların aralarını birbirine yakın genişliğe getir."
      ],
      "success_criterion": "Bir kol mesafesinden baktığında çapraz çizgiyi seçebiliyorsun.",
      "expected_outcome": "Yapıştırmadan önce değiştirebileceğin 16 parçalık bir taslak.",
      "safety_note": "Kenarı çatlak taşları ayır. İlk çalışmada cam kesme veya kırma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kuru dizim",
        "goal": "Renk farkını gör.",
        "duration_minutes": 20,
        "activity": "Basamak desenini diz. Ardından açık ve koyu renklerin yerlerini değiştir."
      },
      {
        "day": 2,
        "title": "Pano sınırı",
        "goal": "Deseni altlığa sığdır.",
        "duration_minutes": 25,
        "activity": "Altlığın çevresini kâğıda çiz. Taşları bu sınır içinde bir sıra boşluk bırakmadan prova et."
      },
      {
        "day": 3,
        "title": "Aralık provası",
        "goal": "Derz için yer aç.",
        "duration_minutes": 25,
        "activity": "Taş aralarını dolgu etiketinde önerilen genişliğe ayarla. Sığmayan sıradan bir taş çıkar."
      },
      {
        "day": 4,
        "title": "Deseni sabitle",
        "goal": "Sıraları kaydırmadan aktar.",
        "duration_minutes": 35,
        "activity": "Kâğıttaki sıraları tek tek altlığa yapıştır. Etiketteki kuruma süresini başlat."
      },
      {
        "day": 5,
        "title": "Dolgu provası",
        "goal": "Yüzeyi temizlemeye hazırlan.",
        "duration_minutes": 20,
        "activity": "Artan birkaç taşı kuru diz. Bir süngeri iyice sıkıp taş yüzeylerinde çapraz gezdirmeyi dene."
      },
      {
        "day": 6,
        "title": "Taş araları",
        "goal": "Boşlukları doldur.",
        "duration_minutes": 35,
        "activity": "Yapıştırıcının bekleme süresi dolunca eldivenle hazır dolguyu uygula. Fazlasını ürünün belirttiği zamanda sil."
      },
      {
        "day": 7,
        "title": "Yüzey kontrolü",
        "goal": "Bitmiş deseni değerlendir.",
        "duration_minutes": 20,
        "activity": "Dolgunun bakım talimatına göre yüzeyi kontrol et. Bir sonraki panoda değiştireceğin tek renk veya aralığı çiz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hazır taşla mozaik pano",
        "url": "https://www.youtube.com/results?search_query=haz%C4%B1r+ta%C5%9Fla+mozaik+pano",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner mosaic tile spacing",
        "url": "https://www.youtube.com/results?search_query=beginner+mosaic+tile+spacing",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi – Mozaik",
        "url": "https://tr.wikipedia.org/wiki/Mozaik",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Taşları prova etmeden yapıştırmak.",
      "Derz için yeterli aralık bırakmamak.",
      "Yapıştırıcı kurumadan dolguya geçmek."
    ],
    "quit_reasons": [
      {
        "reason": "Desen uzaktan kayboluyor.",
        "solution": "Ana çizgideki taşları zeminden daha koyu bir renkle değiştir."
      },
      {
        "reason": "Büyük pano gözümü korkutuyor.",
        "solution": "İlk panoyu dört sırayla sınırla."
      },
      {
        "reason": "Cam kesmek istemiyorum.",
        "solution": "Aynı ölçüde hazır taşlarla kareli kâğıt üzerindeki desenleri kullan."
      }
    ]
  },
  "quilling-paper": {
    "shortDescription": "İnce kâğıt şeritlerini sarıp gevşeterek damlalar, yapraklar ve çiçekler yaparsın. Bir ucunu hafifçe sıkman bile yuvarlak bir sarmala bambaşka bir şekil verir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kâğıt şerit paketi",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "TL tahmini. Başlangıçta 5 mm en rahat tutulur."
        },
        {
          "item": "Yarıklı sarma kalemi",
          "is_mandatory": false,
          "approx_cost": 100,
          "note": "Şeridin ucunu kavrar. Kürdanla da sarabilirsin."
        },
        {
          "item": "Kâğıt tutkalı",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Kuruyunca şeffaflaşan türden birkaç damla kullanırsın."
        },
        {
          "item": "Kart tabanı",
          "is_mandatory": false,
          "approx_cost": 30,
          "note": "Düz bir ambalaj kartonu da iş görür."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek şeritten bir damla yap",
      "duration_minutes": 8,
      "materials_needed": "Bir kâğıt şerit, kürdan veya sarma kalemi, kâğıt tutkalı.",
      "home_alternative": "Eski bir zarfın kenarından şerit kesip kürdana sar. Tutkal yoksa şekli parmaklarının arasında incele.",
      "steps": [
        "Şeridi kürdanın çevresine sar.",
        "Ruloyu kürdandan çıkarıp avucunda biraz gevşet.",
        "Dıştaki ucu minicik bir tutkal noktasıyla sabitle.",
        "Rulonun bir kenarını iki parmağınla sık."
      ],
      "success_criterion": "Damlada bir sivri uç, bir yuvarlak uç ve içeride görünen halkalar var.",
      "expected_outcome": "Çiçek yaprağı olarak kullanabileceğin tek bir kâğıt damla.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk damla",
        "goal": "Kâğıdın esnemesini hisset.",
        "duration_minutes": 15,
        "activity": "İki damla yap. İkinci ruloyu sıkmadan önce biraz daha fazla gevşet."
      },
      {
        "day": 2,
        "title": "Boy eşleme",
        "goal": "Yakın büyüklükte rulolar sar.",
        "duration_minutes": 15,
        "activity": "Kâğıda bir madeni paranın çevresini çiz. Üç ruloyu bu çember kadar aç."
      },
      {
        "day": 3,
        "title": "İki sivri uç",
        "goal": "Yaprak biçimini öğren.",
        "duration_minutes": 15,
        "activity": "Üç gevşek rulonun karşılıklı iki kenarını sıkıp yaprak haline getir."
      },
      {
        "day": 4,
        "title": "Çiçek taslağı",
        "goal": "Parçaları dengeli yerleştir.",
        "duration_minutes": 20,
        "activity": "Beş damlanın sivri uçlarını ortada buluştur. Ortaya sıkı bir rulo koy."
      },
      {
        "day": 5,
        "title": "Temiz yapışma",
        "goal": "Tutkal izini azalt.",
        "duration_minutes": 15,
        "activity": "Bir damlanın alt kenarına kürdanla tutkal sür. Deneme kartonuna bastırıp izi kontrol et."
      },
      {
        "day": 6,
        "title": "Çiçekli kart",
        "goal": "Motifi sabitle.",
        "duration_minutes": 25,
        "activity": "Çiçeği kartın bir köşesine yapıştır. Yanına iki sivri uçlu yaprak ekle."
      },
      {
        "day": 7,
        "title": "Küçük imza",
        "goal": "Kartı kullanılabilir hale getir.",
        "duration_minutes": 15,
        "activity": "Boş alana kısa bir not yaz. Kartı kaldırıp gevşek kalan parçaları kontrol et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kağıt telkari damla yapımı",
        "url": "https://www.youtube.com/results?search_query=ka%C4%9F%C4%B1t+telkari+damla+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: quilling loose coil teardrop",
        "url": "https://www.youtube.com/results?search_query=quilling+loose+coil+teardrop",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia – Quilling",
        "url": "https://en.wikipedia.org/wiki/Quilling",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ruloyu gevşetmeden ucunu yapıştırmak.",
      "Tutkalı iç halkalara taşırmak.",
      "Şeridi sararken kenarları üst üste bindirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Şerit sürekli elimden kaçıyor.",
        "solution": "İlk turları daha geniş bir şeritle sar."
      },
      {
        "reason": "Yaprakların boyu tutmuyor.",
        "solution": "Eş uzunlukta şeritleri aynı çizili çember içinde gevşet."
      },
      {
        "reason": "Çiçeği bitirecek sabrım kalmıyor.",
        "solution": "İki damlayı sivri uçlarından birleştirip küçük bir kalple bitir."
      }
    ]
  },
  "tie-dye-textile": {
    "shortDescription": "Pamuklu kumaşı katlayıp bağladığında boya bazı bölgelere daha az ulaşır. Bağları açarken kendi çizgilerinin nerede belirdiğini keşfedersin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.4,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Pamuk için hazır sıvı batik boyası",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "TL tahmini. Bağlama boyamaya uygun, gereken sabitleyicisi dahil ürün seç."
        },
        {
          "item": "Pamuklu kumaş parçası",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Eski beyaz pamuklu tişörtün varsa onu kullan."
        },
        {
          "item": "Lastikler ve koruyucu eldiven",
          "is_mandatory": true,
          "approx_cost": 70,
          "note": "Boya etiketinde önerilen eldiveni seç."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kuru kumaşa iki çizgilik bağlama provası yap",
      "duration_minutes": 10,
      "materials_needed": "Avuç içinden biraz büyük bir kumaş parçası ve iki lastik.",
      "home_alternative": "Eski bir tişörtün eteğinde iki saç lastiğiyle prova yapıp bağları çözebilirsin.",
      "steps": [
        "Kumaşı masaya düz ser.",
        "Bir kenardan başlayıp kumaşı akordeon gibi bir öne bir arkaya katla.",
        "Katlı şeridin ortasına bir lastik geçir.",
        "İkinci lastiği ilkinden iki parmak uzağa sıkıca sar."
      ],
      "success_criterion": "Kumaşı kaldırdığında iki bağ da kaymadan katları tutuyor.",
      "expected_outcome": "Boya kullanmadan hazırladığın çizgili desen numunesi.",
      "safety_note": "Lastiği yüzüne doğru germe. Boyaya geçtiğinde yüzeyi ört, eldiven tak ve ürünün havalandırma talimatına uy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İki bağ",
        "goal": "Katları tuttur.",
        "duration_minutes": 10,
        "activity": "Kuru provayı yap. Bağların yerini kâğıda iki çizgiyle işaretle."
      },
      {
        "day": 2,
        "title": "Kumaş seçimi",
        "goal": "Boyayla uyumlu bir örnek hazırla.",
        "duration_minutes": 15,
        "activity": "Pamuk oranını etiketten kontrol et. Küçük parçayı boya talimatına göre ön yıkamadan geçir."
      },
      {
        "day": 3,
        "title": "Kapalı alanlar",
        "goal": "Deseni öngör.",
        "duration_minutes": 15,
        "activity": "Numuneyi tekrar katlayıp bağla. Açık kalmasını beklediğin şeritleri eskizinde göster."
      },
      {
        "day": 4,
        "title": "Tek renk",
        "goal": "Boya miktarını kontrol et.",
        "duration_minutes": 25,
        "activity": "Örtülü tepside, eldivenle boyayı etikete göre uygula. Bekleme süresini ürün talimatından belirle."
      },
      {
        "day": 5,
        "title": "Deseni aç",
        "goal": "Fazla boyayı uzaklaştır.",
        "duration_minutes": 20,
        "activity": "Etiketteki süre dolduğunda bağları açma, durulama ve ilk yıkama işlemlerini belirtilen sırada yap. Süre daha kısaysa bu işi dördüncü güne al."
      },
      {
        "day": 6,
        "title": "Deseni oku",
        "goal": "Bağların etkisini ayırt et.",
        "duration_minutes": 15,
        "activity": "Kuru kumaşı eskizinin yanına ser. En net çizginin hangi lastiğe denk geldiğini işaretle."
      },
      {
        "day": 7,
        "title": "İkinci desen",
        "goal": "Tek değişkenle yeni motif kur.",
        "duration_minutes": 20,
        "activity": "Başka bir parçada yalnızca bağ aralığını değiştir. İki yerleşimi yan yana çiz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bağlama batik çizgili desen",
        "url": "https://www.youtube.com/results?search_query=ba%C4%9Flama+batik+%C3%A7izgili+desen",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: accordion fold tie dye stripes",
        "url": "https://www.youtube.com/results?search_query=accordion+fold+tie+dye+stripes",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia – Tie-dye",
        "url": "https://en.wikipedia.org/wiki/Tie-dye",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Pamuk boyasını sentetik kumaşta denemek.",
      "Lastikleri katlar kayacak kadar gevşek bırakmak.",
      "Her boyanın aynı sürede sabitlendiğini varsaymak."
    ],
    "quit_reasons": [
      {
        "reason": "Sevdiğim tişörtü bozmak istemiyorum.",
        "solution": "Eski bir tişörtün içinden küçük bir deneme parçası ayır."
      },
      {
        "reason": "Renkler birbirine karıştı.",
        "solution": "Sonraki numunede tek renkle çalışıp boşlukları bağlarla oluştur."
      },
      {
        "reason": "Ortalık çok kirleniyor.",
        "solution": "Kumaşı kenarlı, yalnızca boya işinde kullandığın bir tepsiye sığacak ölçüde küçült."
      }
    ]
  },
  "pressed-flower-art": {
    "shortDescription": "Bir yaprağı presleyip nerede ve ne zaman bulduğunu kaydederek kendi küçük bitki arşivini kurarsın. Yaprağı düz sererken dallanan ince damarları yakından görebilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.6,
      "creativity": 0.7,
      "physical_movement": 0.2,
      "discovery_curation": 1,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Yaprak örneği",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evindeki naneden bir yaprak yeter."
        },
        {
          "item": "Emici kâğıt ve ağırlık",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki baskısız kâğıtları ve ağır kitapları kullan."
        },
        {
          "item": "Kayıt kartı ve kalem",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Kullanılmış bir zarfın boş yüzüne yazabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bir nane yaprağını tarih atarak prese al",
      "duration_minutes": 10,
      "materials_needed": "Yüzeyi kuru bir nane yaprağı, iki emici kâğıt, ağır kitap, kalem.",
      "home_alternative": "Nane yerine mutfaktaki bir maydanoz yaprağını kullan. Ağırlık için üst üste defter koyabilirsin.",
      "steps": [
        "Alt kâğıdın köşesine bitkinin adını, geldiği yeri ve tarihi yaz.",
        "Yaprağı kenarları kıvrılmadan kâğıda ser.",
        "İkinci kâğıdı yaprağın üzerine kapat.",
        "Kâğıtların üstüne düz ve ağır bir kitap koy."
      ],
      "success_criterion": "Yaprak iki kâğıt arasında düz duruyor ve kaydı okunuyor.",
      "expected_outcome": "Kurumaya başlamış, kaynağı belli bir bitki örneği.",
      "safety_note": "Tanıdığın, cildini tahriş etmeyen bir bitki seç. Küflenen örneği saklama."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk örnek",
        "goal": "Presi kur.",
        "duration_minutes": 15,
        "activity": "Nane yaprağını prese al. Kalan bir yaprağa bakarak kenar çizgisini defterine geçir."
      },
      {
        "day": 2,
        "title": "Nem kontrolü",
        "goal": "Kâğıdı kuru tut.",
        "duration_minutes": 15,
        "activity": "Presi dikkatle aç. Nemli kâğıtları değiştirirken örnek bilgilerini yeni kâğıda aktar."
      },
      {
        "day": 3,
        "title": "Damar haritası",
        "goal": "İnce ayrıntıları gözle.",
        "duration_minutes": 15,
        "activity": "Aynı bitkiden taze bir yaprağın ana damarını ve üç yan damarını büyüterek çiz."
      },
      {
        "day": 4,
        "title": "İkinci tür",
        "goal": "İki biçimi karşılaştır.",
        "duration_minutes": 20,
        "activity": "Mutfaktan farklı bir yaprağı ayrı kâğıtta etiketleyip prese al. İlk örnekle bir farkını yaz."
      },
      {
        "day": 5,
        "title": "Arşiv kartı",
        "goal": "Kaydı okunur kıl.",
        "duration_minutes": 20,
        "activity": "Bir kartta örnek için yer bırak. Altına ad, tarih, kaynak ve yaprak kenarı gözlemini yaz."
      },
      {
        "day": 6,
        "title": "Sayfa düzeni",
        "goal": "Kırılgan örneği koru.",
        "duration_minutes": 15,
        "activity": "Çiziminin kâğıt kopyasıyla kart üzerinde yerleşim dene. Sapın geleceği yeri işaretle."
      },
      {
        "day": 7,
        "title": "Kuruluk kararı",
        "goal": "Doğru zamanda arşivle.",
        "duration_minutes": 20,
        "activity": "İlk örnek bütünüyle kuruysa dar kâğıt şeritlerle karta tuttur. Hâlâ nemliyse temiz kâğıtla prese geri koyup sonraki kontrol tarihini yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: evde herbaryum yaprak presleme",
        "url": "https://www.youtube.com/results?search_query=evde+herbaryum+yaprak+presleme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: press leaves herbarium at home",
        "url": "https://www.youtube.com/results?search_query=press+leaves+herbarium+at+home",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi – Herbaryum",
        "url": "https://tr.wikipedia.org/wiki/Herbaryum",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Islak yaprağı doğrudan prese koymak.",
      "İki örneği üst üste sermek.",
      "Tarih ve kaynak bilgisini sonraya bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kurumasını beklerken ilgim dağılıyor.",
        "solution": "Beklerken yaprağın çizimini ve arşiv kartını tamamla."
      },
      {
        "reason": "Çiçeğin ortası kahverengileşti.",
        "solution": "Sonraki denemede kalın bir çiçek yerine tek, ince bir taç yaprak seç."
      },
      {
        "reason": "Türün adından emin değilim.",
        "solution": "Etikete bildiğin kaynakla gözlediğin özellikleri yaz. Tür adını kesinleşince ekle."
      }
    ]
  },
  "polymer-clay": {
    "shortDescription": "Parmaklarınla biçim verdiğin küçük bir kil parçasını boncuğa, minyatüre ya da takı ucuna çevirebilirsin. Tek renkle başlarsan biçimi ve yüzey izlerini daha kolay görürsün.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 1,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Fırınlanan polimer kil",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "TL tahmini. Tek renk küçük paketle başla."
        },
        {
          "item": "Fırın termometresi",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Evde uygun fırın olduğu varsayılır. Gerçek sıcaklığı kontrol etmek için."
        },
        {
          "item": "Isıya dayanıklı küçük karo",
          "is_mandatory": false,
          "approx_cost": 80,
          "note": "Yalnızca el işi için ayırdığın uygun bir fırın yüzeyi varsa onu kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Askı deliği olan bir yaprak biçimlendir",
      "duration_minutes": 12,
      "materials_needed": "Fındık kadar polimer kil, kürdan ve pürüzsüz çalışma yüzeyi.",
      "home_alternative": "Şekli önce oyun hamuruyla dene. Bu prova için fırın gerekmez.",
      "steps": [
        "Kili parmaklarının arasında yumuşat.",
        "Kili yassı bir oval haline getir.",
        "Ovalin bir ucunu hafifçe sıkarak sivrilt.",
        "Geniş ucun biraz içinden kürdanla askı deliği aç."
      ],
      "success_criterion": "Delik karşı tarafa açılıyor ve çevresindeki kil kenara kadar yırtılmıyor.",
      "expected_outcome": "Henüz sertleştirilmemiş, yaprak biçiminde bir takı ucu.",
      "safety_note": "Çalışma araçlarını yemekten ayrı tut. Sertleştirme için yalnızca ambalajdaki fırın türünü, sıcaklığı ve süreyi kullan. Mikrodalga kullanma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yaprak biçimi",
        "goal": "Kilin kıvamını tanı.",
        "duration_minutes": 20,
        "activity": "Bir yaprak ucu hazırla. Artan kili sarıp tozdan koru."
      },
      {
        "day": 2,
        "title": "Eş boyut",
        "goal": "Çift parça yap.",
        "duration_minutes": 25,
        "activity": "Eş büyüklükte iki top yuvarla. İkisini benzer kalınlıkta yaprağa dönüştür."
      },
      {
        "day": 3,
        "title": "Damar izi",
        "goal": "Baskı derinliğini ayarla.",
        "duration_minutes": 20,
        "activity": "Artık kilde kürdanın yanıyla üç farklı iz dene. Seçtiğin izi bir yaprağa uygula."
      },
      {
        "day": 4,
        "title": "Askı payı",
        "goal": "Deliğin yerini seç.",
        "duration_minutes": 25,
        "activity": "Deneme parçalarında deliği iki farklı uzaklığa aç. Kullanacağın ipin rahat geçtiği, kenarı sağlam biçimi seç."
      },
      {
        "day": 5,
        "title": "Fırın provası",
        "goal": "Sıcaklığı ve süreyi belirle.",
        "duration_minutes": 25,
        "activity": "En kalın yeri ölç. Etiketten gereken süreyi bul. Uygun fırını ön ısıtırken sıcaklığı termometreyle kontrol et."
      },
      {
        "day": 6,
        "title": "Sertleştirme",
        "goal": "Parçayı kullanılabilir hale getir.",
        "duration_minutes": 45,
        "activity": "Havalandırılan ortamda parçayı ürün talimatına göre fırınla ve soğut. Gerçek süre kilin markasına ve kalınlığına bağlı."
      },
      {
        "day": 7,
        "title": "İlk takı ucu",
        "goal": "Askıyı tamamla.",
        "duration_minutes": 20,
        "activity": "Tamamen soğuyan yaprağın deliğinden ip geçir. Dik asıldığında hangi yüzünün öne geldiğine bak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: polimer kil yaprak kolye ucu",
        "url": "https://www.youtube.com/results?search_query=polimer+kil+yaprak+kolye+ucu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner polymer clay leaf pendant",
        "url": "https://www.youtube.com/results?search_query=beginner+polymer+clay+leaf+pendant",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia – Polymer clay",
        "url": "https://en.wikipedia.org/wiki/Polymer_clay",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sert kili yumuşatmadan ince uç yapmaya çalışmak.",
      "Askı deliğini tam kenardan açmak.",
      "Farklı markalara aynı fırın ayarını uygulamak."
    ],
    "quit_reasons": [
      {
        "reason": "Üstünde hep parmak izi kalıyor.",
        "solution": "Parça karonun üzerindeyken son izleri temiz parmak ucunla hafifçe düzelt."
      },
      {
        "reason": "İki küpe birbirine benzemiyor.",
        "solution": "Biçim vermeden önce iki kil topunu yan yana getirip boylarını eşitle."
      },
      {
        "reason": "Fırını kullanamıyorum.",
        "solution": "Oturumu biçim provasıyla bitir. Ham parçayı uygun fırına erişene kadar düz ve tozsuz sakla."
      }
    ]
  },
  "needle-felting": {
    "shortDescription": "Gevşek yünü çentikli bir keçe iğnesiyle yavaş yavaş sıkılaştırırsın. Küçük bir yastık üstünde çalışırken yumuşak bir tutamın nasıl tok bir şekle dönüştüğünü elinle hissedersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Keçeleme yünü",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "TL tahmini. Bir renk taranmış yün yeter."
        },
        {
          "item": "Keçe iğnesi ve yedeği",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Orta kalınlıkta çentikli iğne seç."
        },
        {
          "item": "Keçeleme altlığı",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "İğnenin masaya ulaşmayacağı kalınlıkta olsun."
        },
        {
          "item": "Parmak koruyucu",
          "is_mandatory": false,
          "approx_cost": 50,
          "note": "Yünü tutan el için ek koruma sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yünden küçük bir oval kabartma yap",
      "duration_minutes": 15,
      "materials_needed": "Bir tutam keçeleme yünü, keçe iğnesi, kalın keçeleme altlığı.",
      "home_alternative": "İğnen yoksa bir yün tutamını gevşekçe katlayıp ovalin boyunu prova et. Dikiş iğnesi keçeleme işini görmez.",
      "steps": [
        "Yün tutamını birkaç kez katlayıp oval bir yumak hazırla.",
        "Yumağı kalın altlığın ortasına yerleştir.",
        "Parmaklarını iğne yolundan uzak tutarak merkeze kısa, dik batışlar yap.",
        "İğne dışarıdayken parçayı ara ara çevirip çevresini aynı şekilde sıkılaştır."
      ],
      "success_criterion": "İğneyi kenara koyup ovali kaldırdığında katlar birbirinden ayrılmıyor.",
      "expected_outcome": "İleride figür gövdesine dönüştürebileceğin yumuşak bir keçe oval.",
      "safety_note": "Yünü avucunda iğneleme. İğneyi girdiği açıyla çıkar. Kırılırsa çalışmayı bırakıp tüm parçaları bul."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk oval",
        "goal": "Dik batışa alış.",
        "duration_minutes": 15,
        "activity": "Küçük ovali altlıkta oluştur. Sıkılığını yalnızca iğneyi bıraktıktan sonra kontrol et."
      },
      {
        "day": 2,
        "title": "Dengeli gövde",
        "goal": "İki yüzü eşitle.",
        "duration_minutes": 15,
        "activity": "Ovali birkaç batışta bir çevir. Daha kabarık kalan yüzü azar azar sıkılaştır."
      },
      {
        "day": 3,
        "title": "Renk lekesi",
        "goal": "İnce bir katmanı tuttur.",
        "duration_minutes": 15,
        "activity": "Gövdenin üstüne bir tutam yün yay. İkinci rengin yoksa aynı renkle küçük bir kabartma yap."
      },
      {
        "day": 4,
        "title": "Balık kuyruğu",
        "goal": "Ayrı bir parçaya biçim ver.",
        "duration_minutes": 20,
        "activity": "Altlık üzerinde yünü üçgen yap. Gövdeye bağlanacak kenarı gevşek bırak."
      },
      {
        "day": 5,
        "title": "İki parçayı birleştir",
        "goal": "Kuyruğu sabitle.",
        "duration_minutes": 20,
        "activity": "Kuyruğun gevşek liflerini ovalin dar ucuna yay. Birleşim yerini iki yüzden iğnele."
      },
      {
        "day": 6,
        "title": "Yüzgeç izi",
        "goal": "Yüzeyde ayrıntı oluştur.",
        "duration_minutes": 20,
        "activity": "İnce bir yün tutamını gövdeye eğik yerleştir. Kısa batışlarla küçük bir yüzgeç oluştur."
      },
      {
        "day": 7,
        "title": "Son biçim",
        "goal": "Silueti okunur kıl.",
        "duration_minutes": 15,
        "activity": "Balığı açık renk bir kâğıda yatır. Belirsiz görünen tek bir kenarı altlığa dönerek düzelt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: iğne keçe başlangıç şekilleri",
        "url": "https://www.youtube.com/results?search_query=i%C4%9Fne+ke%C3%A7e+ba%C5%9Flang%C4%B1%C3%A7+%C5%9Fekilleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: needle felting basic shapes beginner",
        "url": "https://www.youtube.com/results?search_query=needle+felting+basic+shapes+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia – Felt",
        "url": "https://en.wikipedia.org/wiki/Felt",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İğneyi yünün içindeyken yana bükmek.",
      "Aynı noktaya sürekli batıp çukur açmak.",
      "Birleşecek kenarları önceden tamamen sıkılaştırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yün şekil almıyor.",
        "solution": "Tutamı küçültüp sıkıca katla. Önce merkezini sabitle."
      },
      {
        "reason": "İğnem sık kırılıyor.",
        "solution": "Batışları kısalt. Yön değiştirmeden önce iğneyi tamamen çıkar."
      },
      {
        "reason": "Ayrıntılar seçilmiyor.",
        "solution": "Bir sonraki figürü biraz büyüt. İlk ayrıntıyı tek bir yüzgeçle sınırla."
      }
    ]
  },
  "terrazzo-jesmonite": {
    "shortDescription": "Su bazlı ve kokusuz akrilik reçineyle dakikalar içinde sertleşen modern terrazzo tepsiler, bardak altlıkları ve saksılar döküyorsun. Zımpara altından renkli taş parçacıklarının çıkışını izlemek inanılmaz tatmin edici.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.55,
      "creativity": 0.85,
      "physical_movement": 0.15,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "1 kg Jesmonite AC100 (sıvı + toz ikili set)",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Solvent içermeyen, kokusuz ve 30 dakikada kalıptan çıkabilen başlangıç seti"
        },
        {
          "item": "Silikon bardak altlığı veya oval tepsi kalıbı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Tekrar tekrar kullanılabilen esnek silikon kalıp çıkarmayı kolaylaştırır"
        },
        {
          "item": "Pigment boya seti, zımpara (220-400 kum) ve dijital tartı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Evdeki mutfak tartısı uygundur; toz/sıvı oranını mutlaka gramla ölçmelisin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek renk sade bardak altlığı dökümü",
      "duration_minutes": 15,
      "materials_needed": "Jesmonite toz ve sıvı, plastik kap, tahta karıştırıcı, tartı ve küçük silikon kalıp",
      "home_alternative": "Jesmonite almadan önce nalburdan alacağın küçük bir paket beyaz saten alçı ile kalıp dökme ve karıştırma tekniğini ucuza deneyebilirsin",
      "steps": [
        "Çalışma masana muşamba veya gazete ser; 2.5 birim toza 1 birim sıvı oranını tart (örneğin 100 gr toz, 40 gr sıvı).",
        "Önce sıvıyı kaba koy, içine birkaç damla renk pigmenti ekle ve yavaşça karıştır; sonra tozu döküp topaksız olana dek çırp.",
        "Hava kabarcıklarını çıkarmak için kabı masaya hafifçe 3-4 kez vur ve karışımı silikon kalıba dök.",
        "Kalıbı kenarlarından hafifçe salla ve 30-45 dakika tam sertleşmesi için sabit bırak."
      ],
      "success_criterion": "Kalıptan kırılmadan çıkan, yüzeyi pürüzsüz ve hava kabarcığı az bir bardak altlığı elde etmek",
      "expected_outcome": "Karışımın kremamsı akışkanlığını, kürlenme sıcaklığını ve 30 dakikada taş gibi sertleşmesini canlı olarak yaşarsın",
      "safety_note": "Zımpara yaparken ince toz çıkmaması için mutlaka ıslak zımpara (suyun altında zımparalama) yap ve maske tak; artan karışımı asla lavaboya dökme, kuruyunca çöpe at."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Oranları tanıma ve renk çipsleri",
        "goal": "Terrazzo parçacıklarını (çips) sıfırdan hazırlamak",
        "duration_minutes": 20,
        "activity": "Az miktarda Jesmonite'i 3 farklı renge boyayıp yağlı kağıda ince tabaka halinde yay, kuruyunca küçük parçalara kır."
      },
      {
        "day": 2,
        "title": "İlk sade kalıp denemesi",
        "goal": "Kabarcıksız döküm tekniğine alışmak",
        "duration_minutes": 20,
        "activity": "Renksiz veya tek renk bir bardak altlığı döküp kalıptan sorunsuz çıkar."
      },
      {
        "day": 3,
        "title": "İlk terrazzo dökümü",
        "goal": "Kırdığın renkli çipsleri ana harca eşit dağıtmak",
        "duration_minutes": 25,
        "activity": "Beyaz harcın içine 1. gün yaptığın renkli parçacıkları katıp bardak altlığı kalıbına dök."
      },
      {
        "day": 4,
        "title": "Kürlenme ve dinlenme",
        "goal": "Zımparalamadan önce parçanın tam iç sertliğe ulaşmasını beklemek",
        "duration_minutes": 0,
        "activity": "Dökülen parçayı hava alan kuru bir yerde 24 saat tam kuruma için dinlendir."
      },
      {
        "day": 5,
        "title": "Islak zımpara büyüsü",
        "goal": "Mat beyaz yüzeyin altından renkli taşları ortaya çıkarmak",
        "duration_minutes": 25,
        "activity": "Bir kase su içinde 180 ve 400 kum su zımparasıyla yüzeyi dairesel hareketlerle aşındırıp çipsleri parlat."
      },
      {
        "day": 6,
        "title": "Koruyucu cila (Sealer) uygulama",
        "goal": "Yüzeyi kahve ve su lekelerine karşı korumak",
        "duration_minutes": 10,
        "activity": "Tamamen kuruyan parçanın üzerine ince bir kat balmumu veya akrilik koruyucu sür."
      },
      {
        "day": 7,
        "title": "İlk oval tepsi tasarımı",
        "goal": "Tüm teknikleri birleştirip kullanışlı bir ev dekoru üretmek",
        "duration_minutes": 25,
        "activity": "Kendi seçtiğin kontrast iki renkle ilk terrazzo takı/mum tepsini dök."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: jesmonite terrazzo tepsi yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=jesmonite+terrazzo+tepsi+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: jesmonite terrazzo tray beginner tutorial",
        "url": "https://www.youtube.com/results?search_query=jesmonite+terrazzo+tray+beginner+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Jesmonite Resmi Kullanım ve Oran Rehberi",
        "url": "https://www.youtube.com/results?search_query=Jesmonite%20Resmi%20Kullan%C4%B1m%20ve%20Oran%20Rehberi%20rehber",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tartı kullanmadan göz kararı karıştırıp harcın hiç donmamasına ya da hemen taşlaşmasına neden olmak",
      "Pigment boyayı toplam harcın %2'sinden fazla koyup malzemenin yapısını yumuşatmak ve kırılganlaştırmak",
      "Artan harcı lavabo giderine döküp boruları tıkamak"
    ],
    "quit_reasons": [
      {
        "reason": "Yüzeyde küçük hava kabarcığı delikleri kalması",
        "solution": "Kalıba dökerken ince ip gibi yüksekten dök ve kalıbı yanlarından 30 saniye hafifçe titreştir."
      },
      {
        "reason": "Çipslerin zımparalamada bile çok az görünmesi",
        "solution": "Kalıp tabanına önce az harç dök, sonra bol çips serp ve zımparalamaya 120 kum gibi biraz daha kalın zımparayla başla."
      },
      {
        "reason": "Malzemenin hızlı katılaşıp şekil veremeden kapta donması",
        "solution": "Önce kalıbını, çipslerini ve tartını hazırla; yaz sıcağında karıştırmaya son anda başla ve az porsiyon dök."
      }
    ]
  },
  "stained-glass": {
    "shortDescription": "Renkli cam parçalarını elmasla kesip bakır folyo ile sarıyor, ardından lehimle birleştirerek güneş ışığını rengarenk yansıtan vitray süsler üretiyorsun. Sabır ve hassasiyet isteyen, sonucu ise mücevher gibi parlayan bir zanaat.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.25,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Yağlı cam kesici elmas ve cam kırma pensesi (running pliers)",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Düz kesimlerde temiz kırma için kesici ve pense ikilisi başlangıcın bel kemiğidir"
        },
        {
          "item": "Isı ayarlı havya, kurşunsuz lehim teli, flux ve bakır folyo bandı",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "Bakır folyo kalınlığı 7/32 inç olanı çoğu standart 3mm cam için uygundur"
        },
        {
          "item": "Renkli vitray camı başlangıç paketi + koruyucu gözlük",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Küçük düz kesim parçalarıyla başlamak için küçük renkli cam plakaları al"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek cam şeridi düz çizip temizçe kırma",
      "duration_minutes": 15,
      "materials_needed": "Küçük bir parça düz cam (pencere camı artığı bile olur), cam kesici, cetvel ve koruyucu gözlük",
      "home_alternative": "Renkli vitray camı ve havya almadan önce bir camcıdan alacağın küçük şeffaf artık cam parçası ve basit bir elmas kesiciyle kesme hissini deneyebilirsin",
      "steps": [
        "Koruyucu gözlüğünü tak ve masanın üzerine eski bir havlu veya gazete ser.",
        "Cam kesiciyi kalem gibi dik tut, cetvele yaslayıp tek bir akıcı harekette (aynı yerden iki kez geçmeden) camı baştan sona çiz; hafif 'cırt' sesi duymalısın.",
        "Camı elinle veya kırma pensesiyle çizginin iki yanından tutup bileklerini dışa doğru nazikçe bükerek ikiye ayır.",
        "Kesilen kenarlara dokunma; önce zımpara taşıyla (carborundum) kenarın keskinliğini al."
      ],
      "success_criterion": "Camın çatlamadan tam çizilen çizgi boyunca iki temiz parçaya ayrılması",
      "expected_outcome": "Camın sanıldığı gibi güçle değil, çizilen hattaki gerilimle ne kadar kolay ikiye ayrıldığını keşfedersin",
      "safety_note": "MUTLAKA koruyucu gözlük kullan, çalışma sırasında yemek yeme/içme ve cam tozunu elektrikli süpürge veya ıslak bezle temizle; lehim yaparken odayı havalandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düz kesim ve kırma hakimiyeti",
        "goal": "Cam kesici baskısını ayarlamak ve el titremesini yenmek",
        "duration_minutes": 35,
        "activity": "Artık veya ucuz şeffaf cam üzerinde 10 adet paralel düz şerit çizip kırma pratiği yap."
      },
      {
        "day": 2,
        "title": "3 parçalı şablon ve kavisli kesim",
        "goal": "Düz kenarlı geometrik bir mini desen (ör. elmas/üçgen) kesmek",
        "duration_minutes": 45,
        "activity": "Karton şablon kes, camın üzerine aktar, 3 renkli üçgeni kes ve kenarlarını zımpara taşıyla törpüle."
      },
      {
        "day": 3,
        "title": "Bakır folyo sarma sanatı",
        "goal": "Lehimin camı tutabilmesi için folyoyu iki tarafa eşit katlamak",
        "duration_minutes": 35,
        "activity": "Yıkanıp kurulanmış cam kenarlarına bakır folyoyu tam ortalayarak sar ve tahta çubukla (fid) kenarları sıva."
      },
      {
        "day": 4,
        "title": "Göz ve el dinlenmesi",
        "goal": "Yeni desen çizip ekipman güvenliğini kontrol etmek",
        "duration_minutes": 15,
        "activity": "Cam kesmeden kağıt üzerinde 5-6 parçalı sade bir yaprak veya dağ deseni çiz."
      },
      {
        "day": 5,
        "title": "İlk nokta lehim (Tack soldering)",
        "goal": "Parçaları kaydırmadan birbirine sabitlemek",
        "duration_minutes": 40,
        "activity": "Parçaları sabitle, bakır folyoya flux sür ve ek yerlerine havyayla ilk sabitleme noktalarını at."
      },
      {
        "day": 6,
        "title": "Tam lehim ve kenar kapama",
        "goal": "Düzgün ve bombeli (beaded) lehim hattı çekmek",
        "duration_minutes": 45,
        "activity": "Havyayı akıcı hızda çekerek tüm dikiş hatlarını doldur ve askı halkasını (jump ring) lehimle."
      },
      {
        "day": 7,
        "title": "Yıkama ve güneşte ilk gösterim",
        "goal": "Flux kalıntılarını temizleyip ilk pencere süsünü asmak",
        "duration_minutes": 25,
        "activity": "Eseri bulaşık deterjanı ve suyla yıka, parlat ve güneş alan pencereye asıp ışığı izle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tiffany vitray yapımı cam kesme lehim",
        "url": "https://www.youtube.com/results?search_query=tiffany+vitray+yap%C4%B1m%C4%B1+cam+kesme+lehim",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tiffany stained glass beginner tutorial soldering",
        "url": "https://www.youtube.com/results?search_query=tiffany+stained+glass+beginner+tutorial+soldering",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Vitray sanatı ve teknikleri",
        "url": "https://tr.wikipedia.org/wiki/Vitray",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Camı kesiciyle ileri geri iki kez çizip cam elmas ucunu köreltmek ve camı parçalamak",
      "Flux sürmeden lehim yapmaya çalışıp lehimin bakıra yapışmadan topaklanmasına yol açmak",
      "İlk projede çok keskin içe kıvrımlı (U şekilli) parçalar seçip camı sürekli kırmak"
    ],
    "quit_reasons": [
      {
        "reason": "Lehim hatlarının pütürlü, düzensiz ve çirkin durması",
        "solution": "Havyanın sıcaklığını yükselt (yaklaşık 360-380°C) ve yeterince lehim teli besleyerek havyayı kesintisiz kaydır."
      },
      {
        "reason": "Pahalı renkli camları keserken kırıp israf etme korkusu",
        "solution": "Kavisli desenlerden önce her zaman pencere artığı ucuz düz camda 1 saat pratik yap."
      },
      {
        "reason": "Çalışma masasında küçük cam kıymıkları oluşması",
        "solution": "Waffle grid denilen plastik ızgara üzerinde kesim yap; tüm cam kırıkları deliklerin içine düşer ve dağılmaz."
      }
    ]
  },
  "leather-pyrography": {
    "shortDescription": "Isınan metal bir kalem ucuyla ham ahşap veya bitkisel tabaklanmış deriye kalıcı desenler yakıyorsun. Kızarmış ahşabın kokusu eşliğinde çizgi kalınlığını ısıyla yönetmek tamamen analog bir odaklanma verir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.85,
      "physical_movement": 0.1,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Isı ayarlı pirografi / ahşap yakma kalemi seti",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Ucunda sıcaklık ayarı olan bir cihaz ince gölge ve koyu çizgi ayrımı yapmanı sağlar"
        },
        {
          "item": "Ihlamur veya kavak ağacı plaka (3-4 adet) + ince zımpara",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Budaksız, açık renkli ve yumuşak ıhlamur ağacı yeni başlayanlar için en pürüzsüz zemindir"
        },
        {
          "item": "Karbon transfer kağıdı ve kurşun kalem",
          "is_mandatory": false,
          "approx_cost": 40,
          "note": "Deseni ahşaba aktarmak için; istersen doğrudan kurşun kalemle de çizebilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Hurda ahşap üzerinde 5 kademeli ısı ve hız testi",
      "duration_minutes": 15,
      "materials_needed": "Yakma havyası, metal sehpa, küçük zımparalanmış ıhlamur veya çam tahta parçası",
      "home_alternative": "Cihazın gelene kadar desenlerini kurşun kalemle ahşap bir kaşık veya kesme tahtasına çizip gölgeleme planı hazırlayabilirsin",
      "steps": [
        "Tahta parçasını 220 kum zımpara ile damar yönünde zımparala ki pürüzsüz olsun ve tozunu sil.",
        "Havyayı metal standına koyup orta ısıda 3 dakika ısınmasını bekle.",
        "Ucu ahşaba bastırmadan sadece değdirerek 3 çizgi çek: hızlı, orta ve yavaş hızda (bastırırsan ucu bükersin).",
        "Sonra bir küre şekli çizip ucu yatık tutarak bir kenarını hafif kahverengi gölgelendir."
      ],
      "success_criterion": "Ahşabı derin oyup yakmadan açık bal renginden koyu kahverengiye kadar 3 net ton elde etmek",
      "expected_outcome": "Rengin baskı gücüyle değil ısı ve kalemi ilerletme hızıyla nasıl kontrol edildiğini anlarsın",
      "safety_note": "Havya ucu 300-450°C sıcaklığa ulaşır; mutlaka metal standa koy, vernikli/boyalı MDF veya kimyasal kaplı sunta kesinlikle yakma (zehirli duman çıkarır) ve odayı havalandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Isı paleti ve temel çizgiler",
        "goal": "Damarlara takılmadan akıcı çizgi çekmeyi öğrenmek",
        "duration_minutes": 25,
        "activity": "Test tahtasında damar yönüne paralel, dik ve dairesel çizgiler yakıp el hızını sabitle."
      },
      {
        "day": 2,
        "title": "Noktalama (Stippling) ve doku",
        "goal": "Çizgi dışındaki gölge tekniklerini denemek",
        "duration_minutes": 25,
        "activity": "Sadece nokta koyarak bir dağ silueti veya yaprak gölgesi oluştur."
      },
      {
        "day": 3,
        "title": "Desen aktarımı ve ilk botanik dal",
        "goal": "Karbon kağıdıyla çizim aktarıp temiz kontur geçmek",
        "duration_minutes": 30,
        "activity": "Küçük bir zeytin veya lavanta dalını ahşap bardak altlığına aktar ve ince uçla yak."
      },
      {
        "day": 4,
        "title": "El ve göz dinlenmesi",
        "goal": "Parmak kaslarını dinlendirip bitkisel tabaklanmış deriyi tanımak",
        "duration_minutes": 15,
        "activity": "Cihazı açma; ahşap ve deri arasındaki ısı farklarını araştır ve sonraki projenin eskizini çiz."
      },
      {
        "day": 5,
        "title": "Hafif gölgelendirme (Shading)",
        "goal": "Düz çizimi 3 boyutlu hale getirmek",
        "duration_minutes": 30,
        "activity": "Yaptığın botanik dalın yapraklarına düşük ısıda yassı uçla yumuşak gölge tonları ekle."
      },
      {
        "day": 6,
        "title": "Deri veya ahşap anahtarlık denemesi",
        "goal": "Farklı yüzeyde (doğal deri veya ahşap dilim) monogram yakmak",
        "duration_minutes": 25,
        "activity": "Küçük bir doğal deri veya ahşap etikete kendi baş harflerini ve basit bir çerçeve yak."
      },
      {
        "day": 7,
        "title": "Zımpara temizliği ve yağlama",
        "goal": "Kurşun kalem izlerini silip eseri ömürlük korumaya almak",
        "duration_minutes": 25,
        "activity": "Kalan kurşun kalem çizgilerini silgiyle temizle, üzerine doğal keten tohumu yağı veya balmumu sürerek rengi canlandır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ahşap yakma sanatı pirografi başlangıç",
        "url": "https://www.youtube.com/results?search_query=ah%C5%9Fap+yakma+sanat%C4%B1+pirografi+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: wood burning pyrography beginner tips shading",
        "url": "https://www.youtube.com/results?search_query=wood+burning+pyrography+beginner+tips+shading",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi - Pirografi (Ahşap yakma)",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20-%20Pirografi%20%28Ah%C5%9Fap%20yakma%29%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Renk koyulaşsın diye sıcak kalemi tahtaya sertçe bastırıp çukur açmak ve ucu eğmek",
      "Çam veya sert damarlı ahşapta damarların kalemi saptırdığını fark etmeyip düz çizgi çekememek",
      "İşlem bitmeden uç değiştirmeye çalışıp parmaklarını yakmak"
    ],
    "quit_reasons": [
      {
        "reason": "Çizgilerin yanık lekeli ve kalın çıkması",
        "solution": "Isıyı bir kademe düşür, kalemi ahşaba değdirmeden hemen önce hafifçe hareket etmeye başla."
      },
      {
        "reason": "Havyanın sapının ısınıp elini rahatsız etmesi",
        "solution": "Her 15 dakikada bir 5 dakika mola ver veya silikon parmak koruyucu kullan."
      },
      {
        "reason": "Çizim yeteneği olmadığı için desen bulamamak",
        "solution": "Serbest çizmek zorunda değilsin; karbon kağıdıyla istediğin tipografi veya botanik şablonu aktararak harika işler çıkarabilirsin."
      }
    ]
  },
  "natural-perfumery": {
    "shortDescription": "Doğal uçucu yağları, çiçek özlerini ve odunsu notaları damla damla ölçerek tamamen kendi karakterini yansıtan kokular tasarlıyorsun. Üst, orta ve alt notaların saatler içinde teninde nasıl dönüştüğünü izlemek büyüleyici.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.7,
      "creativity": 0.9,
      "physical_movement": 0,
      "discovery_curation": 0.85,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "6'lı başlangıç saf uçucu yağ seti (lavanta, bergamot, sedir, portakal, nane, paçuli/ylang)",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Üst, orta ve alt notaları temsil eden çeşitlilikte saf uçucu yağlar seç"
        },
        {
          "item": "Jojoba taşıyıcı yağı, amber 10 ml roll-on şişe ve pipet",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Jojoba yağı kokusuzdur ve uzun süre bozulmadığı için yağ bazlı parfümlerde en iyi bazdır"
        },
        {
          "item": "Koku test kağıt şeritleri (blotter) ve hassas tartı",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Kalın suluboya kağıdından 1 cm eninde şeritler keserek de blotter yapabilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Test şeritleriyle üst-orta-alt nota üçlü uyumu keşfi",
      "duration_minutes": 15,
      "materials_needed": "3 farklı esansiyel yağ (narenciye, çiçeksi/otsu, odunsu) ve 3 ince kağıt şerit",
      "home_alternative": "Başlangıç seti almadan önce evdeki gerçek malzemeleri (taze limon kabuğu, lavanta veya gül, tarçın kabuğu/kahve) 3 ayrı kağıda sürerek burun eğitimi yapabilirsin",
      "steps": [
        "Üç kağıt şeridin ucuna kalemle adlarını yaz: 1. Bergamot/Portakal (Üst), 2. Lavanta (Orta), 3. Sedir (Alt).",
        "Her bir şeridin ucuna ilgili yağdan sadece 1 damla damlat ve burnundan 5 cm uzakta ayrı ayrı kokla.",
        "Şimdi üç şeridi yelpaze gibi bir arada tutarak kokla; en baskın gelen narenciye şeridini hafifçe geriye çekip dengenin nasıl değiştiğini hisset.",
        "Şeritleri temiz bir bardağa koy ve 2 saat sonra hangisinin kaldığını (kalıcılık) kontrol et."
      ],
      "success_criterion": "Narenciyenin ilk uçan, odunsu notanın ise saatlerce kalan temel olduğunu burnunla ayırt etmek",
      "expected_outcome": "Rastgele yağ karıştırmak yerine parfüm piramidinin (30% üst - 50% orta - 20% alt) mantığını bizzat deneyimlersin",
      "safety_note": "Saf uçucu yağları asla seyreltmeden doğrudan cilde sürme (kimyasal yanık veya alerji yapabilir); bergamot ve limon gibi narenciye yağları güneş ışığında cilt lekesine yol açabileceğinden bilek içinde güvenli oranda (%2-5) kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tekil yağ günlüğü",
        "goal": "Elindeki yağların uçuculuk ve karakterini ezberlemek",
        "duration_minutes": 20,
        "activity": "Her bir yağı ayrı kağıt şeride damlat; 5. dakika, 30. dakika ve 3. saatte kokunun nasıl değiştiğini defterine yaz."
      },
      {
        "day": 2,
        "title": "İkili akor çalışması",
        "goal": "İki farklı kokunun birleşip nasıl üçüncü yeni bir koku doğurduğunu görmek",
        "duration_minutes": 20,
        "activity": "Şerit yelpazesiyle 'bergamot + sedir' ve 'lavanta + paçuli' gibi ikili eşleşmeleri farklı uzaklıklarda koklayıp denge kur."
      },
      {
        "day": 3,
        "title": "İlk minik şişe formülü (5 ml)",
        "goal": "Kayıtlı ve tekrarlanabilir ilk formülü hazırlamak",
        "duration_minutes": 25,
        "activity": "Küçük şişeye 4 ml Jojoba yağı ve toplam 15-20 damla olacak şekilde notalarını damlat, her damlayı mutlaka defterine kaydet."
      },
      {
        "day": 4,
        "title": "Dinlenme ve demleme (Maceration)",
        "goal": "Yağların birbiriyle kaynaşmasına izin verip burnu dinlendirmek",
        "duration_minutes": 0,
        "activity": "Şişeyi serin ve karanlık bir çekmecede bırak; bugün koku testi yapma ki koku körlüğü oluşmasın."
      },
      {
        "day": 5,
        "title": "Burun sıfırlama ve düzeltme",
        "goal": "Demlenen karışımın eksiklerini tarafsız burunla görmek",
        "duration_minutes": 15,
        "activity": "3. gün yaptığın şişeyi kağıt şeritte dene; çok keskinse 2 damla daha alt nota ekle."
      },
      {
        "day": 6,
        "title": "İkinci kontrast deneme",
        "goal": "Bir taze/ferah, bir sıcak/baharatlı olmak üzere iki karakter oluşturmak",
        "duration_minutes": 25,
        "activity": "İlk parfümünün tam zıttı karakterde ikinci bir 5 ml'lik deneme formülü daha karıştır."
      },
      {
        "day": 7,
        "title": "Etiketleme ve ilk kullanım",
        "goal": "Kendi parfümünü isimlendirip bilekte test etmek",
        "duration_minutes": 15,
        "activity": "Şişeye tarih ve formül adını yaz, bileğinin iç kısmına az miktarda sürüp gün boyu tenindeki evrimini izle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: doğal parfüm yapımı esansiyel yağ oranları",
        "url": "https://www.youtube.com/results?search_query=do%C4%9Fal+parf%C3%BCm+yap%C4%B1m%C4%B1+esansiyel+ya%C4%9F+oranlar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: natural perfumery beginner blending essential oils",
        "url": "https://www.youtube.com/results?search_query=natural+perfumery+beginner+blending+essential+oils",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi - Parfüm ve koku piramidi",
        "url": "https://tr.wikipedia.org/wiki/Parf%C3%BCm",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Formülü deftere yazmadan rastgele damlatıp çok beğendiği kokuyu bir daha asla tutturamamak",
      "Aynı anda 10'dan fazla yağı karıştırıp çamur gibi belirsiz bir koku elde etmek",
      "Sentetik oda kokularını (esans) saf uçucu yağ sanıp cilt temasında alerjiye yol açmak"
    ],
    "quit_reasons": [
      {
        "reason": "Yapılan parfümlerin 15 dakikada uçup gitmesi",
        "solution": "Alt nota (sedir, vetiver, sandal, paçuli) oranını artır ve jojoba gibi yağ bazında yapıp alkolden daha yavaş salınmasını sağla."
      },
      {
        "reason": "Birkaç denemeden sonra burnun yorulup tüm kokuları aynı algılaması",
        "solution": "Seans başına en fazla 3-4 koku dene, aralarda açık pencereden temiz hava al ve kendi temiz kolunu kokla."
      },
      {
        "reason": "Gerçek gül veya yasemin gibi yağların çok pahalı olması",
        "solution": "Bunlar yerine uygun fiyatlı ama çok güçlü etki veren sardunya (geranium), ylang-ylang veya seyreltilmiş %10'luk yağlar kullan."
      }
    ]
  },
  "cyanotype-sunprint": {
    "shortDescription": "1840'ların karanlık oda gerektirmeyen fotoğraf tekniğiyle yaprakları, dantelleri veya negatifleri güneş ışığına koyup Prusya mavisi sanat eserleri basıyorsun. Sadece suyla yıkadığında görüntünün belirmesi saf bir mucize gibi.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.6,
      "creativity": 0.9,
      "physical_movement": 0.15,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Siyanotip A+B kimyasal seti (ferrik amonyum sitrat + potasyum ferrisiyanür)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Hazır iki şişe halinde satılır; sadece su ekleyip karanlıkta karıştırman yeterlidir"
        },
        {
          "item": "300 gr pamuklu suluboya kağıdı ve sünger fırça",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Suyla yıkanacağı için yırtılmayan kalın suluboya kağıdı şarttır"
        },
        {
          "item": "Çerçeve camı ve alt mukavva (sıkıştırma tahtası)",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Evdeki eski bir fotoğraf çerçevesinin camı ve arkası kusursuz bir baskı çerçevesidir"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek yaprakla 10 dakikalık güneş baskısı",
      "duration_minutes": 15,
      "materials_needed": "Hazır sürülüp kurutulmuş duyarlı kağıt (veya hazır cyanotype kağıdı), tek bir eğrelti otu yaprağı ve cam çerçeve",
      "home_alternative": "Kimyasal karıştırmadan denemek istersen kırtasiye/hobi dükkanlarından hazır siyanotip (sunprint) kağıdı alarak sadece yaprak ve suyla aynı gün deneyebilirsin",
      "steps": [
        "Loş bir odada (güneş ışığı girmeyen banyo veya mutfak köşesi) duyarlı kağıdın üstüne düz bir yaprak veya dantel parçası yerleştir.",
        "Rüzgarda kaymaması ve kenarların keskin çıkması için üzerine şeffaf çerçeve camını kapat.",
        "Dışarıya, doğrudan güneş altına çıkar; kağıt sarımtrak-yeşilden koyu bronz/gümüşümsü griye dönene kadar (yaklaşık 5-12 dakika) beklet.",
        "Gölgeye al, camı kaldırıp kağıdı soğuk musluk suyu dolu bir kaba daldır; 2 dakika çalkalayarak yıka ve mavi görüntünün çıkışını izle."
      ],
      "success_criterion": "Yaprağın altı bembeyaz kalırken arka planın derin Prusya mavisine dönüşmesi",
      "expected_outcome": "Güneş ışığının kimyasal reaksiyonu ve ardından suyun görüntüyü nasıl sabitlediğini anında görürsün",
      "safety_note": "Kimyasal sıvıyı sürerken eldiven kullan ve çocuklardan/evcil hayvanlardan uzak tut; karanlık odada karıştırıp artan çözeltiyi kahverengi şişede sakla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Malzeme ve yaprak koleksiyonu",
        "goal": "Güneş ışığını kısmen veya tamamen kesen güzel siluetler toplamak",
        "duration_minutes": 20,
        "activity": "Yürüyüşe çıkıp ince damarlı yapraklar, kurutulmuş çiçekler, dantel veya tül parçaları topla ve kitap arasında düzleştir."
      },
      {
        "day": 2,
        "title": "Kağıt kaplama ve kurutma",
        "goal": "Eşit ve fırça izi bırakmayan duyarlı zemin hazırlamak",
        "duration_minutes": 20,
        "activity": "Akşam loş ışıkta A ve B solüsyonunu eşit karıştır, 4-5 kağıda sünger fırçayla sürüp karanlık bir dolapta kurumaya bırak."
      },
      {
        "day": 3,
        "title": "Pozlama süresi testi (Test Strip)",
        "goal": "Bulunduğun mevsimdeki güneşin doğru dakikasını bulmak",
        "duration_minutes": 25,
        "activity": "Tek bir kağıt şeridini kartonla kapatarak her 3 dakikada bir aç ve 3, 6, 9, 12 dakikalık mavi tonlarını kıyasla."
      },
      {
        "day": 4,
        "title": "Hava durumu veya dinlenme",
        "goal": "Güneşsiz günler için kompozisyon planlamak",
        "duration_minutes": 10,
        "activity": "Kağıt üzerinde çerçeveleme ve boşluk dengesi kurarak sonraki baskılar için 3 farklı düzen tasarımı yap."
      },
      {
        "day": 5,
        "title": "Yarı saydam nesnelerle derinlik",
        "goal": "Sadece siyah-beyaz değil ara mavi tonları da elde etmek",
        "duration_minutes": 20,
        "activity": "Cam şişe, tül, ince taç yaprağı veya röntgen/asetat kullanarak çok katmanlı ton geçişli baskı al."
      },
      {
        "day": 6,
        "title": "Çay ile tonlama (Toning) deneyi",
        "goal": "Klasik maviyi siyah-mor veya sepya tonlarına dönüştürmek",
        "duration_minutes": 15,
        "activity": "Kurumuş eski bir baskıyı soğuk demlenmiş siyah veya yeşil çay banyosuna batırıp rengin dönüşümünü izle."
      },
      {
        "day": 7,
        "title": "İlk seri ve kurutma",
        "goal": "En iyi 3 botanik baskıyı tamamlayıp düzleştirmek",
        "duration_minutes": 20,
        "activity": "İkinci parti kağıtlarla en sevdiğin 3 kompozisyonu bas, yıka, ipe asıp kurut."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: siyanotip mavi baskı nasıl yapılır cyanotype",
        "url": "https://www.youtube.com/results?search_query=siyanotip+mavi+bask%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r+cyanotype",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cyanotype printing beginner tutorial sun print",
        "url": "https://www.youtube.com/results?search_query=cyanotype+printing+beginner+tutorial+sun+print",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi - Siyanotip baskı tekniği",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20-%20Siyanotip%20bask%C4%B1%20tekni%C4%9Fi%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kimyasalı sürdükten sonra kurutmayı aydınlık odada yapıp kağıdı daha kullanmadan bozmak",
      "Üzerine cam bastırmadan yaprak koyup güneş altında gölgelerin bulanık çıkmasına neden olmak",
      "Yıkama suyunu erken kesip kağıt üzerinde sarı kimyasal artığı bırakmak (su berraklaşana kadar yıkanmalı)"
    ],
    "quit_reasons": [
      {
        "reason": "Yıkadıktan sonra tüm mavinin akıp kağıdın bembeyaz kalması",
        "solution": "Güneş altında yeterince uzun bekletilmemiş (az pozlama); kağıt bronz/gümüşümsü gri olana kadar güneş altında tut."
      },
      {
        "reason": "Kış aylarında veya bulutlu havalarda güneş bulamamak",
        "solution": "Ucuz bir 365nm UV LED lamba veya tırnak kurutucu UV ışığı altında evde istediğin saatte baskı alabilirsin."
      },
      {
        "reason": "Kağıtların kuruyunca dalgalı bükülmesi",
        "solution": "Baskı tamamen kuruduktan sonra arkasına temiz kağıt koyup ütüleyebilir veya ağır kitaplar altında bir gece bırakabilirsin."
      }
    ]
  },
  "bookbinding-art": {
    "shortDescription": "Boş kağıtları kendi elinle katlayıp iğne ve iplikle birleştirerek tam 180 derece düz açılan el yapımı defterler dikiyorsun. Kırtasiyeden aldıklarına benzemeyen, kapağını ve dikiş sırtını kendi tasarladığın kalıcı bir eşya yaratır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.75,
      "creativity": 0.8,
      "physical_movement": 0.15,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Bız (delik açıcı), kalın uçlu cilt iğnesi ve mumlu keten ip",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Mumlu ip dikiş sırasında dolanmaz ve düğümü sıkı tutar"
        },
        {
          "item": "Kemik katlama çubuğu (bone folder) ve çelik cetvel + maket bıçağı",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Kağıtları temiz kesmek ve kat izini jilet gibi keskinleştirmek için"
        },
        {
          "item": "90-120 gr çizgisiz kağıtlar ve 250-300 gr kapak kartonu",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Sadece dikiş tekniği için evdeki standart A4 kağıtlar bile ilk denemeye yeter"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 delikli basit broşür dikişi (Pamphlet Stitch) ile mini cep defteri",
      "duration_minutes": 15,
      "materials_needed": "6 adet A4 kağıt, 1 adet kalın kapak kağıdı, iğne, kalın dikiş ipi ve raptiye/bız",
      "home_alternative": "Özel cilt aletlerin yoksa 6 adet A4 kağıdı ortadan katla, bir raptiye veya kalın iğneyle 3 delik açıp evdeki kalın iplikle 10 dakikada dik",
      "steps": [
        "6 adet A4 kağıdı ve 1 kapak kartonunu tek tek ortadan ikiye katla ve bir kaşığın sırtıyla kat yerini iyice ez (hepsini aynı anda katlama, kenarlar kayar).",
        "Hepsini iç içe tek bir forma (fasikül) halinde yerleştirip mandala tuttur.",
        "Kat sırtının tam ortasına bir delik, üst ve alt kenardan 2 cm içeriye birer delik olmak üzere toplam 3 delik aç.",
        "İpi ortadaki delikten içten dışa geçir, üst delikten içeri gir, doğrudan alt delikten dışarı çık ve tekrar ortadan içeri girip iki ucu düğümle."
      ],
      "success_criterion": "Sayfaları sallanmayan, gergin ipli ve ortadan düz açılan bir mini deftercik elde etmek",
      "expected_outcome": "Kağıdı nasıl yönlendireceğini ve basit bir 3 delikli düğümün sayfaları nasıl sağlam tuttuğunu anlarsın",
      "safety_note": "Bız veya maket bıçağı kullanırken parmağını asla kesim veya delme yönünün önünde tutma; kesim matı veya kalın eski dergi üzerinde çalış."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kağıt damar yönünü keşfetme",
        "goal": "Sayfaların neden kabardığını anlamak için doğru katlama yönünü bulmak",
        "duration_minutes": 15,
        "activity": "Bir kağıdı iki farklı yönden bükerek daha kolay eğilen (damar yönü) tarafı tespit et ve ilk 3 delikli broşür defterini dik."
      },
      {
        "day": 2,
        "title": "5 delikli broşür ve kapak kesimi",
        "goal": "Defterin taşan dış kenarlarını çelik cetvelle düzeltmek",
        "duration_minutes": 30,
        "activity": "10 yapraklı daha kalın bir deftercik dik ve kenarındaki çıkıntıyı maket bıçağıyla (bir defada değil 4-5 hafif geçişte) keserek düzle."
      },
      {
        "day": 3,
        "title": "Çoklu forma (Koptik) hazırlığı",
        "goal": "Birçok formayı üst üste getirecek delik şablonu yapmak",
        "duration_minutes": 30,
        "activity": "4'er kağıttan oluşan 4 ayrı forma katla, hepsinin sırtını aynı hizada 4 delikli bir kağıt şablonla del."
      },
      {
        "day": 4,
        "title": "Dinlenme ve kapak malzemesi seçimi",
        "goal": "Mukavva ve kumaş/kağıt kaplama mantığını öğrenmek",
        "duration_minutes": 15,
        "activity": "Dikiş yapma; iki kapak kartonu kes ve defterin sırtı açıkta kalacak Koptik dikiş videosu izle."
      },
      {
        "day": 5,
        "title": "Koptik (Coptic) dikiş başlangıcı",
        "goal": "İlk iki formayı ön kapakla zincir dikişle birbirine örmek",
        "duration_minutes": 35,
        "activity": "Ön kapağı ve ilk iki formayı Koptik zincir ilmeğiyle birbirine tuttur; gerginliği kontrol et."
      },
      {
        "day": 6,
        "title": "Formaları tamamlama ve arka kapak",
        "goal": "Sırtı estetik görünen açık sırtlı cildi bitirmek",
        "duration_minutes": 35,
        "activity": "Kalan formaları ve arka kapağı aynı zincir örgüyle birleştirip içe sağlam düğüm at."
      },
      {
        "day": 7,
        "title": "İlk sayfayı açılış ve test",
        "goal": "Defterin 180 derece düz açılışını test etmek",
        "duration_minutes": 15,
        "activity": "Defterini masaya tamamen düz aç, sırtındaki örgü desenini incele ve ilk sayfasına başlangıç tarihini yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: el yapımı defter ciltleme koptik dikiş başlangıç",
        "url": "https://www.youtube.com/results?search_query=el+yap%C4%B1m%C4%B1+defter+ciltleme+koptik+diki%C5%9F+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: coptic stitch bookbinding beginner tutorial",
        "url": "https://www.youtube.com/results?search_query=coptic+stitch+bookbinding+beginner+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi - Ciltçilik tarihi ve teknikleri",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20-%20Cilt%C3%A7ilik%20tarihi%20ve%20teknikleri%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Maket bıçağını kağıdı tek seferde kesmek için aşırı bastırıp cetvelden kaydırmak",
      "Kağıdın damar yönüne ters katlama yapıp defterin dalga dalga kabarmasına yol açmak",
      "İpi dikerken her dikişte sıkılaştırmayı unutup gevşek ve sallanan bir sırt elde etmek"
    ],
    "quit_reasons": [
      {
        "reason": "Defterin dış kenarlarının merdiven gibi girintili çıkıntılı kalması",
        "solution": "İlk defterlerinde tıraşlama yapmaya çalışma; el yapımı defterin bu doğal kenar görünümü (deckle edge) estetiğinin bir parçasıdır."
      },
      {
        "reason": "Koptik dikiş sırasında ipin düğümlenmesi veya kopması",
        "solution": "Tek seferde çok uzun ip alma (kol boyunu geçmesin) ve mutlaka balmumundan geçirilmiş mumlu ip kullan."
      },
      {
        "reason": "Deliklerin karşılıklı denk gelmemesi",
        "solution": "Her formayı göz kararı delmek yerine katlanmış sert bir kartondan sabit delik şablonu (punching cradle) kullan."
      }
    ]
  },
  "punch-needle": {
    "shortDescription": "Özel delikli iğneyi kumaşa batırıp çıkararak yün iplikle kadifemsi, pofuduk dokulu yastıklar ve duvar panoları işliyorsun. İğne iplik geçirme derdi az, ilerleyişi çok hızlı ve ritmik batır-çek hareketi terapi gibi.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.55,
      "creativity": 0.85,
      "physical_movement": 0.15,
      "discovery_curation": 0.15,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "Ayarlanabilir punch needle (panç iğnesi) ve iplik geçirme teli",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Orta-kalın (4-5 mm) ayarlanabilir uçlar yün ipliklerle hızlı dolum yapmanı sağlar"
        },
        {
          "item": "Vidalı sıkı kasnak ve monk's cloth / kalın keten panç kumaşı",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Kumaşın davul gibi gergin kalması şarttır; sıradan gevşek kasnak kumaşı salar"
        },
        {
          "item": "2-3 yumak akrilik/yün iplik ve beyaz PVA (tutkal)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "İpin yumak içinde çekilmeden serbestçe akabilmesi en önemli kuraldır"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "10x10 cm alanda tek renk ilmek sıralaması testi",
      "duration_minutes": 15,
      "materials_needed": "Panç iğnesi, geçirme teli, kasnağa gerilmiş panç kumaşı ve orta kalınlıkta yün ip",
      "home_alternative": "Setin gelene kadar eski bir kot veya kalın keten parçasının üzerine kurşun kalemle sade, yuvarlak hatlı ilk desen şablonunu çizebilirsin",
      "steps": [
        "Kumaşı kasnağa davul gibi gergin şekilde yerleştir ve vidasını iyice sık.",
        "İplik geçirme telini iğnenin arka ucundan geçir, ipi takıp geri çek; ardından ipi iğnenin ucundaki küçük delikten de geçir.",
        "Yumaktan en az 1 metre ipi gevşekçe sal (ip asla gergin olmamalı).",
        "İğnenin açık oluklu yüzü gideceğin yöne bakacak şekilde dibine kadar batır, geri çekerken iğnenin ucunu kumaştan tamamen kaldırmadan kumaş yüzeyinde sürüyerek yarım cm ileri batır."
      ],
      "success_criterion": "Kumaşın arka yüzünde sökülmeden duran eşit boyda 3 sıra yumuşak ilmek sırası çıkarmak",
      "expected_outcome": "İpi gerdirmediğin ve iğneyi havaya fazla kaldırmadığın sürece ilmeklerin nasıl kendiliğinden tutunduğunu görürsün",
      "safety_note": "İğneyi dik tutarken elini kumaşın arka tarafında tam iğne ucunun altında tutma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Gerginlik ve serbest ip kuralı",
        "goal": "İlmeklerin sökülmesinin ana sebebini sıfırlamak",
        "duration_minutes": 25,
        "activity": "Küçük bir kare içine düz çizgiler ve spiral doldurma çalışması yaparak batır-sürükle ritmini oturt."
      },
      {
        "day": 2,
        "title": "Düz dikiş ve kabarık ilmek yüzü",
        "goal": "İki tarafın da farklı doku verdiğini deneyimlemek",
        "duration_minutes": 25,
        "activity": "İki farklı renk kullanarak küçük bir gökkuşağı veya çiçek çizip hem düz tarafını hem ilmek tarafını incele."
      },
      {
        "day": 3,
        "title": "İlk bardak altlığı tasarımı",
        "goal": "Küçük, işlevsel ve bir oturuşta biten bir parça tamamlamak",
        "duration_minutes": 35,
        "activity": "10 cm çapında basit bir daire şekli içine renk blokları (color block) tekniğiyle ilk panç bardak altlığını işle."
      },
      {
        "day": 4,
        "title": "Sabitleme ve dinlenme",
        "goal": "Arka yüzü yapıştırıcıyla sağlamlaştırıp parmakları dinlendirmek",
        "duration_minutes": 15,
        "activity": "Yaptığın bardak altlığının arka yüzüne ince bir kat beyaz tutkal veya keçe sür ve kurumaya bırak."
      },
      {
        "day": 5,
        "title": "Yastık kılıfı ön yüzü planı",
        "goal": "Daha büyük bir yüzey için uygun iğne ayarı ve desen çizimi",
        "duration_minutes": 25,
        "activity": "35x35 cm yastık kumaşına kalın keçeli kalemle cesur, büyük şekilli (ince detaysız) bir desen aktar."
      },
      {
        "day": 6,
        "title": "Ana hatları işleme",
        "goal": "Dış konturları doldurup çerçeveyi kurmak",
        "duration_minutes": 35,
        "activity": "Yastık deseninin önce dış çizgilerini 2 sıra geçerek belirginleştir ve merkez şekli doldurmaya başla."
      },
      {
        "day": 7,
        "title": "Dolgu, tıraşlama ve tamamlama",
        "goal": "Yüzeydeki bozuk ilmekleri düzeltip işi sergilemek",
        "duration_minutes": 25,
        "activity": "Kalan arka planı doldur, dışarı fırlayan tek tük uzun ilmekleri makasla eşitle ve arkayı sabitle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: punch needle panç nakışı başlangıç nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=punch+needle+pan%C3%A7+nak%C4%B1%C5%9F%C4%B1+ba%C5%9Flang%C4%B1%C3%A7+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: punch needle beginner tutorial tips loops",
        "url": "https://www.youtube.com/results?search_query=punch+needle+beginner+tutorial+tips+loops",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia - Punch needle",
        "url": "https://en.wikipedia.org/wiki/Punch_needle",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yumaktan gelen ipi gevşek bırakmayıp her batışta önceki ilmeği geri çekip sökmek",
      "İğneyi kumaştan çıkarırken 2-3 cm havaya kaldırıp ilmeklerin tutunmasını bozmak",
      "Çok ince dokulu standart patiska kumaşa kalın panç iğnesi batırıp kumaşı yırtmak"
    ],
    "quit_reasons": [
      {
        "reason": "Her batırışta bir önceki ilmeğin sökülüp çıkması",
        "solution": "İp akışının bir yere takılmadığından emin ol, kumaşı davul gibi ger ve iğneyi kumaştan kaldırmadan yüzeyde kaydır."
      },
      {
        "reason": "Kumaşın gevşeyip kasnaktan kayması",
        "solution": "Vidalar kayıyorsa kasnağın iç halkasına ince bir kumaş şerit sar veya tutuşu çok güçlü olan ahşap/kaymaz kasnak seç."
      },
      {
        "reason": "Sık dokulu küçük harf veya detaylı yüz işleyememek",
        "solution": "Punch needle kalın ipli bir dokuma sanatıdır; ince detaylar yerine büyük, geometrik ve akıcı renk blokları seç."
      }
    ]
  },
  "wire-wrapping-jewelry": {
    "shortDescription": "Lehim ya da ısı kullanmadan sadece pense ve bakır telle taşları sarıp özgün takılar üreteceğin meditatif bir el sanatı. İlk bükümden itibaren elinde somut, takılabilir bir parça görmek çok tatmin edici.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.7,
      "creativity": 0.85,
      "physical_movement": 0.1,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "0.8 mm ve 0.4 mm yumuşak bakır tel (10 m)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Kalın tel iskelet, ince tel sarım içindir"
        },
        {
          "item": "Yuvarlak uçlu ve kargaburun pense seti (2'li)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Dişsiz uç teli çizmez"
        },
        {
          "item": "Yan keski",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Tel uçlarını temiz kesmek için"
        },
        {
          "item": "Tamburlanmış doğal taş veya cam boncuk",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Başlangıçta tek delikli boncukla da deneyebilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Telle Spiral Kolye Ucu Yapımı",
      "duration_minutes": 15,
      "materials_needed": "25 cm 0.8 mm bakır tel, yuvarlak uçlu pense, kargaburun pense, yan keski",
      "home_alternative": "Hırdavatçıdan alacağın ince elektrik bakır kablosunun plastiğini soyup içindeki tek damar teli ve evdeki düz ağızlı penseyi kullanabilirsin.",
      "steps": [
        "Telin bir ucunu yuvarlak uçlu pensenin en ince kısmıyla tutup yarım daire kıvırarak minik bir halka oluştur.",
        "Kargaburun pensenin düz çenesiyle bu halkayı bastırıp sıkıştır ve saat yönünde çevirerek salyangoz kabuğu gibi bir spiral sar.",
        "Spiral 2 cm çapa ulaşınca kalan düz tel ucunu yukarı doğru bük ve penseyle kolye zincirinin geçeceği 4 mm'lik bir tepe halkası (bail) yap.",
        "Fazla teli yan keskiyle dipte kes, keskin ucu kargaburunla spiralin arkasına doğru bastırıp gizle."
      ],
      "success_criterion": "Spiral katları birbirine değmeden düzlemde duruyor ve tepe halkası cildi çizmiyor.",
      "expected_outcome": "Zincire veya ipe geçirip hemen takabileceğin el yapımı bakır spiral kolye ucu.",
      "safety_note": "Tel uçlarını keserken göz hizandan uzak tut; fırlayan minik tel parçalarına karşı dikkatli ol."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Spiral",
        "goal": "Pense tutuşuna ve telin sertliğine alışmak",
        "duration_minutes": 15,
        "activity": "25 cm telle tek parçalı spiral kolye ucu yap."
      },
      {
        "day": 2,
        "title": "Temel Halkalar",
        "goal": "Eşit boyutlu atlama halkaları (jump ring) bükmek",
        "duration_minutes": 15,
        "activity": "Kalem gövdesine tel sarıp yan keskiyle 10 adet eşit halka kes."
      },
      {
        "day": 3,
        "title": "Tel Kafes",
        "goal": "Bir boncuğu deliğinden geçirmeden telle hapsetmek",
        "duration_minutes": 20,
        "activity": "İki kalın teli birbirine ince telle sararak küçük bir cam bilyeyi ortasına sabitle."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Tasarım",
        "goal": "Gözlem ve form eskizi yapmak",
        "duration_minutes": 10,
        "activity": "Defterine sonraki deneme için 3 farklı damla veya yaprak kolye formu çiz."
      },
      {
        "day": 5,
        "title": "Hayat Ağacı Denemesi",
        "goal": "Çoklu ince telleri bükme tekniğini öğrenmek",
        "duration_minutes": 25,
        "activity": "Bir halka içine 5 ince tel bağlayıp dallar halinde ayırarak basit ağaç motifi ör."
      },
      {
        "day": 6,
        "title": "Basit Yüzük",
        "goal": "Parmak ölçüsüne uygun simetrik form vermek",
        "duration_minutes": 20,
        "activity": "Bir ruj kapağı etrafına kalın tel sarıp uçlarını kıvırarak ayarlanabilir yüzük yap."
      },
      {
        "day": 7,
        "title": "Bitirme ve Parlatma",
        "goal": "El işçiliğini temizleme alışkanlığı kazanmak",
        "duration_minutes": 15,
        "activity": "Hafta içi yaptığın parçaların keskin uçlarını kontrol et ve bulaşık süngerinin yeşil yüzeyiyle bakırı parlat."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bakır tel sarma takı yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=bak%C4%B1r+tel+sarma+tak%C4%B1+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: wire wrapping jewelry beginner tutorial",
        "url": "https://www.youtube.com/results?search_query=wire+wrapping+jewelry+beginner+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Wikipedia: Wire wrapped jewelry",
        "url": "https://en.wikipedia.org/wiki/Wire_wrapped_jewelry",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Başlangıçta çok kalın (1.2 mm üstü) veya çelik sert tel alıp parmakları yormak.",
      "Teli aynı yerden defalarca bükerek metali sertleştirip (work hardening) kırmak.",
      "Tırtıklı penseler kullanıp yumuşak bakırın yüzeyinde derin izler bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Parmak uçları acıyor ve tel şekil almıyor.",
        "solution": "0.8 mm yumuşak (dead soft) bakırla başla ve büküm işini parmakla değil pensenin ucuyla yap."
      },
      {
        "reason": "Sarımlar gevşek kalıyor, taş düşüyor.",
        "solution": "Taşın ön ve arka çıkıntısına ince telle çapraz kilit atarak üç noktadan tutuş sağla."
      },
      {
        "reason": "Bakır birkaç günde kararıyor.",
        "solution": "Kararma bakırın doğasıdır; şeffaf oje değil, mikrofiber bez veya hafif zımparayla doğal antik görünüm yakala."
      }
    ]
  },
  "paper-mache-sculpture": {
    "shortDescription": "Evdeki eski gazete, dergi veya kartonları un ve suyla karıştırıp üç boyutlu heykellere dönüştürebileceğin tamamen ücretsiz bir ileri dönüşüm sanatı. Hem ellerini kirletmenin keyfini çıkarır hem de atık kağıtlara yeni bir ruh verirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.55,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.2,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Eski gazete, broşür veya yumurta kartonu",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Geri dönüşümden toplanabilir"
        },
        {
          "item": "Mutfaktaki beyaz un ve su (tutkal için)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "1 ölçü un + 2 ölçü su karıştırılır"
        },
        {
          "item": "Alüminyum folyo veya buruşturulmuş kağıt iskelet",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "İç hacim vermek için"
        },
        {
          "item": "Akrilik boya ve beyaz tutkal",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "İstersen sadece kahve/çay lekesiyle de renklendirebilirsin"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mini Kedi veya Baykuş Masa Figürü İskeleti",
      "duration_minutes": 15,
      "materials_needed": "3-4 yaprak eski gazete/broşür, 2 yemek kaşığı un, yarım su bardağı su, bir kase",
      "home_alternative": "Zaten tamamı evdeki mutfak malzemeleri ve atık kağıtlarla yapılır.",
      "steps": [
        "Kasede 2 yemek kaşığı unu yarım bardak suyla topak kalmayana kadar çırparak akışkan boza kıvamında doğal tutkal hazırla.",
        "Bir gazete sayfasını avuç içinde sıkıca buruşturup yumurta büyüklüğünde gövde ve ceviz büyüklüğünde kafa topu yap.",
        "Başka bir kağıdı 2 cm eninde şeritlere böl (makas yerine elinle yırtarsan kenarlar yüzeye daha pürüzsüz oturur).",
        "Şeritleri unlu karışıma batırıp iki parmağınla fazlasını sıyır ve kafa ile gövdeyi birleştirecek şekilde 2 kat kapla."
      ],
      "success_criterion": "Kafa ve gövde parçaları birbirinden ayrılmıyor ve yüzeyde hava kabarcığı kalmıyor.",
      "expected_outcome": "Kuruduktan sonra sertleşecek ilk katmanı atılmış sevimli bir masaüstü figür taslağı.",
      "safety_note": "Unlu karışım nemli kalırsa küflenebilir; figürü kalorifer yanı veya güneş alan havadar bir yerde iyice kurut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Doğal Tutkal ve İskelet",
        "goal": "Un tutkalı kıvamını öğrenmek",
        "duration_minutes": 20,
        "activity": "Buruşturulmuş kağıtlardan küçük bir figür iskeleti kur ve ilk 2 kat şeridi yapıştır."
      },
      {
        "day": 2,
        "title": "Kuruma ve İkinci Kat",
        "goal": "Katmanlar arası kurumanın önemini görmek",
        "duration_minutes": 25,
        "activity": "Kuruyan gövdeye kulak veya gaga gibi çıkıntılar ekleyip 2 kat daha kağıt şeritle kapla."
      },
      {
        "day": 3,
        "title": "Kağıt Hamuru (Pulp) Hazırlama",
        "goal": "Detay işlemek için macun kıvamında hamur yapmak",
        "duration_minutes": 30,
        "activity": "Yumurta kartonunu küçük parçalara ayırıp sıcak suda beklet, elinle ezip un tutkalıyla yoğur."
      },
      {
        "day": 4,
        "title": "Yüzey Modelleme",
        "goal": "Hamurla pürüzleri kapatmak ve doku vermek",
        "duration_minutes": 30,
        "activity": "Hazırladığın kağıt hamurunu figürün üzerine sıvayarak göz çukuru ve kanat detaylarını şekillendir."
      },
      {
        "day": 5,
        "title": "Kuruma Günü",
        "goal": "İç nemin tamamen çıkmasını beklemek",
        "duration_minutes": 10,
        "activity": "Heykeli ters çevirip alt kısmının da hava almasını sağla, çatlak var mı kontrol et."
      },
      {
        "day": 6,
        "title": "Zımpara ve Düzeltme",
        "goal": "Pürüzsüz yüzey elde etmek",
        "duration_minutes": 25,
        "activity": "Tam kuruyan yüzeyi kuru sünger veya ince kağıtla ovup pürüzleri al, gerekirse son bir ince kağıt katı geç."
      },
      {
        "day": 7,
        "title": "Karakter ve Son Dokunuş",
        "goal": "İlk heykeli sergilenebilir hale getirmek",
        "duration_minutes": 30,
        "activity": "Çay/kahve suyu veya elindeki boyalarla figüre ton verip masana yerleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kağıt hamuru heykel yapımı paper mache",
        "url": "https://www.youtube.com/results?search_query=ka%C4%9F%C4%B1t+hamuru+heykel+yap%C4%B1m%C4%B1+paper+mache",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: paper mache clay sculpture tutorial",
        "url": "https://www.youtube.com/results?search_query=paper+mache+clay+sculpture+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Kâğıt hamuru (Papier-mâché)",
        "url": "https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_hamuru",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Önceki kat tam kurumadan üst üste 5-6 kat kağıt sarıp içinin çürümesine/küflenmesine yol açmak.",
      "Kağıt şeritleri makasla dümdüz kesmek; düz kenarlar üst üste binince belirgin sırt izi bırakır.",
      "Un karışımını çok sulu yapmak ve kağıdın formunun çökmesine neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kuruması çok uzun sürüyor, sabırsızlanıyorum.",
        "solution": "Büyük heykeller yerine avuç içi kadar minyatürlerle başla ve bir projeyi kururken ikinci bir iskelet hazırla."
      },
      {
        "reason": "Yüzey çok pütürlü ve amatör görünüyor.",
        "solution": "Son katmanda ince tuvalet kağıdı veya peçete şeritleri kullanırsan alçı gibi pürüzsüz bir doku elde edersin."
      },
      {
        "reason": "Masa etrafı çok yapış yapış oluyor.",
        "solution": "Masanın üstüne eski bir poşet veya çöp torbası ser; işin bitince katlayıp kaldırman 10 saniye sürer."
      }
    ]
  },
  "screen-printing": {
    "shortDescription": "Özel dokunmuş elek bezi üzerinden boyayı sıyırarak (rakle ile çekerek) kendi tişört, bez çanta veya poster baskılarını üretmeni sağlayan endüstriyel ama evde de kurulabilen bir baskı sanatı. Tek bir kalıpla onlarca özdeş baskı almanın keyfi bambaşka.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.7,
      "creativity": 0.85,
      "physical_movement": 0.35,
      "discovery_curation": 0.25,
      "digital_making": 0.15,
      "relaxation": 0.45,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 180,
      "starter_kit": [
        {
          "item": "Ahşap çerçeveli gerilmiş serigrafi ipeği (A4 boyut, 43T/55T)",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Kumaş baskısı için 43T veya 55T gözenek idealdir"
        },
        {
          "item": "Serigrafi raklesi (20 cm, 70 shore sertlik)",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Boyayı ipekten geçiren kauçuk sıyırıcı"
        },
        {
          "item": "Su bazlı tekstil serigrafi boyası (siyah 250 ml)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Suyla yıkanabilir, kokusuzdur"
        },
        {
          "item": "Asetat / yapışkanlı folyo şablon kesim seti ve maskeleme bandı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Emülsiyonsuz başlangıç şablonu için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kağıt Şablonla İlk Tekstil Baskısı",
      "duration_minutes": 25,
      "materials_needed": "İpek çerçeve, rakle, su bazlı tekstil boyası, A4 kağıt, maket bıçağı, kağıt bant, eski bir tişört",
      "home_alternative": "Profesyonel çerçeve almadan önce büyük bir ahşap kasnağa ince organze tül gerip kredi kartını rakle gibi kullanarak bez parçası üzerinde tek renk deneyebilirsin.",
      "steps": [
        "A4 kağıda kalın hatlı basit bir sembol (örneğin yıldız veya şimşek) çizip içini maket bıçağıyla dikkatlice keserek şablon (stencil) çıkar.",
        "Kumaşın içine mürekkep arkaya geçmesin diye sert bir karton yerleştir ve kağıt şablonu kumaşın üstüne düz koy.",
        "İpek çerçeveyi şablonun üzerine yasla, kenar boşluklarını boya sızmasın diye kağıt bantla kapat ve üst kenara bir kaşık boya dök.",
        "Rakleyi 45 derece açıyla tutup sabit bir baskıyla yukarıdan aşağı tek seferde çek; çerçeveyi kaldırıp boyanın kağıdı eleğe yapıştırmasını izle ve ikinci temiz baskını al."
      ],
      "success_criterion": "Kumaş üzerindeki şeklin kenarları akmadan net çıkıyor ve boya dokunun içine işlemiş oluyor.",
      "expected_outcome": "Üzerinde kendi elinle bastığın net grafik bulunan ilk deneme kumaşın.",
      "safety_note": "Su bazlı boya kurursa ipeğin gözeneklerini kalıcı tıkar; baskı biter bitmez çerçeveyi soğuk suyla yıka."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Şablon ve Baskı Mekaniği",
        "goal": "Rakle açısını ve el basıncını keşfetmek",
        "duration_minutes": 40,
        "activity": "Kağıt şablon tekniğiyle eski bir kumaş parçasına 3 kez arka arkaya deneme baskısı yap."
      },
      {
        "day": 2,
        "title": "Yapışkan Folyo Kalıbı",
        "goal": "Daha keskin hatlı ve dayanıklı şablon kesmek",
        "duration_minutes": 35,
        "activity": "Eleğin alt yüzüne yapışkanlı PVC folyo yapıştırıp basit bir yazı veya logo kes, kenarları bantla yalıt."
      },
      {
        "day": 3,
        "title": "Bez Çantaya Baskı",
        "goal": "Gerçek bir kullanım ürünü çıkarmak",
        "duration_minutes": 40,
        "activity": "Dikiş yerlerine gelmeyecek şekilde ham bez çantaya iç karton koyarak temiz bir baskı al ve ütüyle fikse et."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Boya Bakımı",
        "goal": "Malzeme temizliğini ve tasarım hazırlığını öğrenmek",
        "duration_minutes": 20,
        "activity": "Elekte kuruyan ufak lekeleri kontrol et, hafta sonu tişörtü için 2 renkli veya büyük grafik tasarla."
      },
      {
        "day": 5,
        "title": "Kağıt Poster Baskısı",
        "goal": "Farklı yüzeyde (kalın kağıt) boya davranışını görmek",
        "duration_minutes": 35,
        "activity": "250 gr kartona 3 adet baskı alıp aynı kalıpla seri üretim hissini yaşa."
      },
      {
        "day": 6,
        "title": "İlk Tişört Baskısı",
        "goal": "Esnek kumaşta kaymayı önlemek",
        "duration_minutes": 45,
        "activity": "Tişörtün içine sert karton geçirip mandalla gerginleştir ve göğüs kısmına tasarımını bas."
      },
      {
        "day": 7,
        "title": "Fikse ve Kalite Kontrol",
        "goal": "Yıkamaya dayanıklı sonuç almak",
        "duration_minutes": 25,
        "activity": "Kuruyan tişörtün üstüne yağlı kağıt koyup 3 dakika buharsız ütüyle sabitle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: evde serigrafi baskı yapımı",
        "url": "https://www.youtube.com/results?search_query=evde+serigrafi+bask%C4%B1+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: screen printing at home beginner",
        "url": "https://www.youtube.com/results?search_query=screen+printing+at+home+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi: Serigrafi",
        "url": "https://tr.wikipedia.org/wiki/Serigrafi",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Eleği yıkamayı 10 dakika geciktirip boyanın ince ipek gözeneklerinde taşlaşmasına izin vermek.",
      "Boya üstünden rakleyle defalarca gidip gelerek deseni bulandırmak (flood ve tek çekiş yeterlidir).",
      "Tişörtün içine karton koymadan basıp boyanın arka sırt kısmına geçmesine neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Karanlık oda ve UV pozlama emülsiyonu gözümü korkutuyor.",
        "solution": "İlk aylarda hiç kimyasal emülsiyona girmeden sadece yapışkanlı folyo şablonlarla harika tişörtler basabilirsin."
      },
      {
        "reason": "Baskı ilk yıkamada soldu veya döküldü.",
        "solution": "Su bazlı boyaların yıkamaya dayanması için tamamen kuruduktan sonra yağlı kağıt üstünden yüksek ısıda ütülenmesi şarttır."
      },
      {
        "reason": "Boya etrafa bulaşıyor, temizlik yorucu.",
        "solution": "Baskı alanını gazete veya muşamba ile kapla, yanında her zaman nemli bir bez ve ıslak mendil bulundur."
      }
    ]
  },
  "hobby-gen-0": {
    "shortDescription": "Renkli cam parçalarını elmas uçlu kesiciyle şekillendirip seramik fırınlarda birbirine kaynatarak (füzyon) ışık geçiren tabaklar ve takılar üretirsin. Evde güvenli soğuk tasarım ve kesim pratiğiyle başlayıp mahalle/belediye atölyelerinin fırınlarında eserini pişirebilirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.6,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "COE90 uyumlu başlangıç füzyon cam parçaları (1 set)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Tahmini atölye başlangıç seti"
        },
        {
          "item": "Ortak cam fırını (kiln) pişirim katılım payı / atölye saati",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "İlk fırınlama ve kesim ekipmanı erişimi için"
        },
        {
          "item": "Kişisel cam kesici kalem ve koruyucu gözlük",
          "is_mandatory": false,
          "approx_cost": 750,
          "note": "Düzenli evde kesim yapmak istersen"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Işık geçirgenlikli katman tasarımı yap ve cam kesim çizgisi mantığını kur",
      "duration_minutes": 15,
      "materials_needed": "Beyaz karton, kurşun kalem, varsa renkli yarı saydam jelatin/kağıt ve makas (cam kesimine geçmeden önceki tasarım provası)",
      "home_alternative": "Evde kendi cam fırının olmasına gerek yok; tasarım kurallarını renkli yarı saydam kağıtlarla pencere camında test edip belediye veya sanat atölyelerinin deneme dersinde sadece fırınlama yaptırabilirsin.",
      "steps": [
        "10x10 cm boyutunda bir kare taban çiz; cam füzyonda keskin içe dönük dar açılar (L veya U oyuklar) kırılmadan kesilemeyeceği için tüm parçaları dışbükey/yumuşak hatlı tasarla.",
        "Taban üstüne gelecek 3-4 geometrik parça çiz ve iki rengin üst üste bindiği yerlerin ışığı nasıl karıştıracağını pencere camına tutarak dene.",
        "Kenarların kalınlık eşitliğini (tam füzyon için genelde 2 kat = 6 mm kuralını) tasarım notuna ekle.",
        "Şehirdeki belediye/sanat merkezi cam füzyon atölyelerinin saatlerini not alıp şablonunu yanında götürmeye hazırla."
      ],
      "success_criterion": "Camın fiziksel kırılma kurallarına uygun, dar iç açısız ve katman dengesi kurulmuş kesilebilir bir 10x10 cm tasarım şablonu üretmek.",
      "expected_outcome": "Atölyeye gittiğinde doğrudan cam kesip fırına verebileceğin hazır ilk bardak altlığı tasarımın.",
      "safety_note": "Gerçek cam keserken mutlaka koruyucu gözlük tak, açık ayakkabı giyme, cam tozunu asla üfleyerek temizleme (ıslak bezle sil) ve sadece aynı genleşme katsayısına (COE) sahip camları birleştir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "COE (Genleşme Katsayısı) ve Füzyon Tipleri",
        "goal": "Tam füzyon (full fuse), kabartma (tack fuse) ve çökertme (slumping) kavramlarını anlamak",
        "duration_minutes": 20,
        "activity": "Farklı COE90 ve COE96 camların neden karıştırılmaması gerektiğini ve pişirme sıcaklık eğrilerini incele."
      },
      {
        "day": 2,
        "title": "Kesilebilir Form Geometrisi",
        "goal": "Cam kesicinin kırabileceği ve kıramayacağı eğrileri öğrenmek",
        "duration_minutes": 20,
        "activity": "Kareli kağıda bardak altlığı veya sade bir yaprak motifi için 4 parçalı kesin çizgi şablonu çiz."
      },
      {
        "day": 3,
        "title": "Renk ve Opaklık Katmanları",
        "goal": "Şeffaf (transparent) ve opak (opalescent) cam katmanlarının pişince nasıl görüneceğini planlamak",
        "duration_minutes": 15,
        "activity": "Şablonun üzerine hangi parçaların opak zemin, hangilerinin yarı saydam üst katman olacağını renk kodlarıyla işaretle."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Atölye Araştırması",
        "goal": "Fırın kiralama veya ortak atölye imkanlarını bulmak",
        "duration_minutes": 15,
        "activity": "Yakınındaki belediye sanat kursları, halk eğitim veya cam atölyelerinin açık atölye / fırın pişirim koşullarını araştır."
      },
      {
        "day": 5,
        "title": "Kesim Hareketi ve El Basıncı Provası",
        "goal": "Camı keserken testere gibi git-gel yapmak yerine tek seferde sabit basınçla çizmeyi kavramak",
        "duration_minutes": 15,
        "activity": "Eline kurşun kalem alıp cetvel boyunca tek bir kesintisiz çizgiyle düzgün omuz hareketi provası yap."
      },
      {
        "day": 6,
        "title": "Atölye Ziyareti veya İlk Kesim Denemesi",
        "goal": "Güvenlik gözlüğüyle ilk düz cam kesimini ve kırma pensesi kullanımını denemek",
        "duration_minutes": 25,
        "activity": "Ortak atölyede veya deneme seansında çizdiğin şablona göre düz şeritler kesip taban camına beyaz tutkal damlasıyla sabitle."
      },
      {
        "day": 7,
        "title": "Fırın Takibi ve Sonuç Değerlendirmesi",
        "goal": "Isınma, erime ve tavlama (annealing) döngüsünün camdaki etkisini gözlemlemek",
        "duration_minutes": 15,
        "activity": "Fırınlanan parçanı incele: kenarların nasıl yuvarlandığını (6 mm kuralı) ve kabarcıkların nerede oluştuğunu not al."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cam füzyon sanatı başlangıç kesim fırınlama",
        "url": "https://www.youtube.com/results?search_query=cam+f%C3%BCzyon+sanat%C4%B1+ba%C5%9Flang%C4%B1%C3%A7+kesim+f%C4%B1r%C4%B1nlama",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: glass fusing for beginners scoring cutting coe90",
        "url": "https://www.youtube.com/results?search_query=glass+fusing+for+beginners+scoring+cutting+coe90",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Bullseye Glass — Cam Füzyon Teknik Eğitim Sayfası",
        "url": "https://www.bullseyeglass.com/education/",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Pencere camı veya farklı COE değerine sahip camları karıştırıp fırından çıkınca parçanın çatlamasına neden olmak.",
      "Cam kesiciyle aynı çizginin üzerinden iki kez geçip elmas tekerleği ve cam kenarını zedelemek.",
      "Cam yüzeyindeki parmak izi ve yağları alkolle silmeden fırına koyup yüzeyde mat yanık izleri bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Evde özel cam fırını kurmanın maliyetli ve yer kaplayıcı görünmesi",
        "solution": "Kendi fırınını almak zorunda değilsin; evde kesip yapıştırdığın işleri atölyelerde sadece küçük bir raf kirası karşılığı pişirtebilir veya mikrodalga füzyon fırınını (microwave kiln) araştırabilirsin."
      },
      {
        "reason": "İlk cam kesimlerinin çizgiden sapıp kırılması",
        "solution": "Kesim çizgisini çektiğin an camı hemen kırmak zorundasın; bekledikçe mikro çatlak iyileşir ve yanlış yerden kırılır."
      },
      {
        "reason": "Minik cam kıymıklarından çekinmek",
        "solution": "Sadece kesim tepsisi veya kalın muşamba üzerinde çalışıp her seans sonunda nemli kağıt havluyla süpürmek alanı %100 güvenli kılar."
      }
    ]
  },
  "wool-spinning": {
    "shortDescription": "Dağınık ham yün liflerini elindeki basit ahşap kirmanın (drop spindle) dönüşüyle bükerek kendi dokuma veya örgü ipine dönüştürürsün. Binlerce yıllık bu kadim ritim hem ellerini meşgul eder hem de zihni derin bir sükunete çeker.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.7,
      "creativity": 0.75,
      "physical_movement": 0.25,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "Üstten çengelli ahşap kirman (drop spindle, 25-35 gr)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Başlangıç için ne çok hafif ne çok ağır orta ağırlık idealdir"
        },
        {
          "item": "Taranmış merinos veya yerli yün şerit (roving, 200 gr)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Lifleri birbirine paralel taranmış yün ilk denemeyi kolaylaştırır"
        },
        {
          "item": "Hazır ip başlangıç kılavuzu (leader yarn, 1 m)",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Kendi büktüğün yünü kirmandan başlatmak için mevcut bir örgü ipi de olur"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kirman olmadan önce sadece parmaklarınla 1 metre yün büküp ip gücünü hisset",
      "duration_minutes": 10,
      "materials_needed": "Küçük bir parça taranmış yün veya pamuk/makyaj pamuğu şeridi (home alternative için), bir kalem ve ağırlık olarak küçük patates veya karton disk",
      "home_alternative": "Kirman ve ham yün almadan önce eczanedeki rulo pamuğu ince bir şerit halinde açıp parmak uçlarında bükerek liflerin bükümle nasıl sağlamlaştığını (park-and-draft mantığını) hemen test edebilirsin.",
      "steps": [
        "Yün (veya pamuk) tutamından başparmak kalınlığında yumuşak bir parça ayır; lifleri sıkmadan hafifçe çekerek gevşet.",
        "Uçtan 5 cm kadar ince bir tutam çekip bir elinle tut, diğer elinle hep aynı yöne (saat yönüne) yuvarlayarak bük.",
        "Bükülen kısmı gergin tutup diğer elinle yeni lifleri yavaşça geriye doğru çek (drafting); bükümün yeni liflere tırmanmasına izin ver.",
        "50 cm ip oluşturunca iki ucunu birbirine yaklaştırıp kıvrılmasını izle; bükümün ipi nasıl kilitlediğini gör."
      ],
      "success_criterion": "Çektiğin liflerin kopmadan bükümü yakalayıp elle çekmeye dirençli ince bir tek kat ip oluşturması.",
      "expected_outcome": "İp eğirmenin temel sırrı olan 'çekme (draft) ve büküm (twist)' dengesini parmaklarında hissetmen.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Park-and-Draft Tekniği ile Tanışma",
        "goal": "Kirman havada dönerken telaşlanmadan 'döndür-tut-çek' adımlarını ayırmak",
        "duration_minutes": 25,
        "activity": "Kılavuz ipi kirmana bağla, kirmanı döndür ve bacaklarının arasına sıkıştırıp (park) sadece ellerinle yünü çekerek bükümü yukarı sal."
      },
      {
        "day": 2,
        "title": "Lif Çekme (Drafting) Tutarlılığı",
        "goal": "Hamur gibi topaklanmayan, eşit kalınlıkta iplik bölgesi (drafting triangle) kurmak",
        "duration_minutes": 25,
        "activity": "Yün tutamını sıkı tutan arka elini gevşet; sadece ön elinin çektiği liflerin arasına büküm girmesine izin vererek 5 metre eğir."
      },
      {
        "day": 3,
        "title": "Kirman Üzerinde Kesintisiz Dönüş",
        "goal": "Bacak arasında durdurmadan yavaş tempoda kısa çekişler yapmayı denemek",
        "duration_minutes": 30,
        "activity": "Kirmanı uyluğundan yukarı doğru yuvarlayıp havada dönerken 2-3 kısa çekiş yap, ip uzayınca milin üstüne sar."
      },
      {
        "day": 4,
        "title": "Dinlenme ve İp Kalınlığı İncelemesi",
        "goal": "İlk 3 günde çıkan ipin kalın-ince yerlerini yargılamadan gözlemlemek",
        "duration_minutes": 15,
        "activity": "Kirman miline sarılı ipini elinle kontrol et; nerelerde aşırı büküm (kıvrılma), nerelerde az büküm olduğunu gör."
      },
      {
        "day": 5,
        "title": "İki Katlı İp Yapma (Plying)",
        "goal": "Tek katlı ipi ters yöne bükerek dengeli ve örülebilir çift katlı ipe dönüştürmek",
        "duration_minutes": 30,
        "activity": "Tek katlı ipini iki top yapıp uçlarını birleştir; saat yönünde eğirdiysen şimdi saat yönünün TERSİNE döndürerek iki teli birbirine sar."
      },
      {
        "day": 6,
        "title": "Bükümü Sabitleme (Wet Finishing)",
        "goal": "Eğirdiğin çileyi ılık suda yıkayıp iplik liflerini rahatlatmak",
        "duration_minutes": 25,
        "activity": "İpi bir sandalye arkasına sarıp çile yap, 4 noktadan gevşekçe bağla ve ılık suda 15 dakika bekletip havluda sıkarak kurut."
      },
      {
        "day": 7,
        "title": "İlk Kendi İpinle Örgü/Bileklik Denemesi",
        "goal": "Sıfırdan yünden ürettiğin iplikle küçük bir nesne görmek",
        "duration_minutes": 30,
        "activity": "Kuruyan el eğirmesi ipinden küçük bir bileklik ör veya bir anahtarlık püskülü yapıp etiketle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kirman ile yün eğirme nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=kirman+ile+y%C3%BCn+e%C4%9Firme+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: drop spindle spinning wool park and draft beginner",
        "url": "https://www.youtube.com/results?search_query=drop+spindle+spinning+wool+park+and+draft+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi — Kirman ve İplik Eğirme",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20%E2%80%94%20Kirman%20ve%20%C4%B0plik%20E%C4%9Firme%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yün tutamını arka elinle yumruk gibi sıkıp liflerin kaymasını tamamen engellemek.",
      "Tek katı eğirdiğin yönün aynısına büküm vererek katlamaya (plying) çalışmak — bu durumda ip daha da kıvrılır, açılmaz.",
      "İlk günden incecik dantel ipi çıkarmaya çalışıp kirmanı sürekli yere düşürmek (başlangıçta kalın ip daha kolaydır)."
    ],
    "quit_reasons": [
      {
        "reason": "Kirmanın sürekli yere düşüp ipin kopması",
        "solution": "İlk 3 gün mutlaka 'park-and-draft' (bacak arasında durdurup çekme) yöntemini kullan; havada kesintisiz eğirme eller kas hafızası kazanınca kendiliğinden gelir."
      },
      {
        "reason": "Çıkan ipin kalın-ince (art yarn) olması ve düzensiz görünmesi",
        "solution": "El eğirmesinin güzelliği o dokudur; ilk ipini düzleştirme takıntısı olmadan dokulu bir atkı veya duvar süsünde kullan."
      },
      {
        "reason": "Omuz ve bilek yorgunluğu",
        "solution": "Koltukta dirseklerini yaslayarak çalış ve 20 dakikada bir ellerini dinlendir."
      }
    ]
  },
  "basket-weaving": {
    "shortDescription": "Suda yumuşatılmış doğal bambu, saz veya kâğıt ip şeritlerini temel örgülerle birbirine kenetleyerek evin için sağlam ve sıcak hasır sepetler örersin. Ellerinle tekrarlayan örme hareketi ritim duygunu canlandırır ve günlük hayatta kullanacağın dayanıklı kaplar üretir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.65,
      "creativity": 0.75,
      "physical_movement": 0.3,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "2 mm veya 2.5 mm doğal rattan/bambu fitil (500 gr)",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "İlk 2-3 küçük sepet için yeterli esnek örgü malzemesi"
        },
        {
          "item": "Budama makası veya kalın makas, su sprey şişesi ve ahşap mandal seti",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Fitili ıslatarak çatlamadan bükmek ve sabitlemek için"
        },
        {
          "item": "Biz (örgüyü aralamak için sivri ahşap/metal çubuk)",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Son bitiş sıkıştırmalarında aralığı açmak için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kağıt şerit veya esnek kordonla ilk 8-bacaklı sepet tabanı yıldızını ör",
      "duration_minutes": 15,
      "materials_needed": "8 adet 30 cm kağıt şerit (veya rulo yapılmış gazete/dergi şeridi) ya da ıslatılmış rattan çubuk, bir miktar ince ip",
      "home_alternative": "Rattan/bambu almadan önce eski dergi/kese kağıdından sardığın 8 adet ince kağıt pipetle (paper wicker) taban artısı ve örme mantığını sıfır maliyetle deneyebilirsin.",
      "steps": [
        "Eşit uzunlukta 8 çubuk kes; bunları 4'erli iki grup halinde artı (+) işareti oluşturacak şekilde üst üste koy.",
        "Uzun ve esnek örgü ipini merkezin etrafından iki tam tur dolayarak artıyı sıkıca kilitle.",
        "Şimdi 4'lü grupları tek tek (veya 2'şerli) güneş ışını gibi eşit aralıklarla dışa doğru aç; toplam tek sayı elde etmek için bir kenara fazladan bir yarım bacak ekleyebilirsin (tek sayıda 'bir alt bir üst' döner).",
        "Örgü ipini ışınların bir altından bir üstünden geçirerek 4 sıra boyunca merkezden dışa doğru daireyi büyüt."
      ],
      "success_criterion": "Merkezdeki çubukların kaymadan sabit kalması ve dairesel örgünün düz bir taban altlığı formunu koruması.",
      "expected_outcome": "Her yuvarlak sepetin temelini oluşturan ilk örülü taban rozeti (bardak altlığı boyunda).",
      "safety_note": "Kuru bambu ve rattan kırılınca keskin kıymık çıkarabilir; örmeden önce mutlaka 10-15 dakika ılık suda ıslat ve çalışma boyunca sprey şişeyle nemli tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Malzeme Hazırlığı ve Taban Yıldızı",
        "goal": "Fitili ıslatma süresini ayarlayıp sağlam bir yuvarlak merkez taban kurmak",
        "duration_minutes": 35,
        "activity": "Ana taşıyıcı çubukları (spokes) 15 dakika ıslat, artı tabanını kurup 8 cm çapında düz bir taban ör."
      },
      {
        "day": 2,
        "title": "Tabanı Genişletme ve Tek Sayı Kuralı",
        "goal": "Tabanı 14 cm çapa ulaştırıp örgüyü sıkılaştırmayı öğrenmek",
        "duration_minutes": 35,
        "activity": "Bacakları tek tek ayırarak bir alt bir üst örgüsüne geç, her turda örgü şeridini hafifçe merkeze doğru bastırarak boşlukları kapat."
      },
      {
        "day": 3,
        "title": "Duvar Kaldırma (Upsetting the Stakes)",
        "goal": "Yatay tabandan dikey duvarlara kırmadan geçiş yapmak",
        "duration_minutes": 35,
        "activity": "Taşıyıcı çubukların dibini iyice ıslat, her birini dik açıyla yukarı büküp mandalla tuttur ve ilk 3 duvar sırasını ör."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Çift Örücü (Twining) İncelemesi",
        "goal": "Ellerini dinlendirirken duvarın dışa açılmasını nasıl kontrol edeceğini öğrenmek",
        "duration_minutes": 15,
        "activity": "Ördüğün sepet duvarının eğimini kontrol et ve kenar kapatma (border) tekniğinin adımlarını incele."
      },
      {
        "day": 5,
        "title": "Duvarı Yükseltme ve Form Kontrolü",
        "goal": "Sepetin ağzının ne daralması ne de aşırı yayılmasını sağlamak",
        "duration_minutes": 40,
        "activity": "Duvarı 8-10 cm yüksekliğe çıkar; her sırada bacakların dikliğini göz hizasında kontrol ederek formu dengele."
      },
      {
        "day": 6,
        "title": "Ağız Kenarı Kapatma (Border Finish)",
        "goal": "Taşıyıcı çubukları estetik bir örgü halkasıyla kilitleyerek sepeti tamamlamak",
        "duration_minutes": 40,
        "activity": "Bacakların uçlarını tekrar ıslat, her çubuğu bir sonrakinin arkasından geçirip içeri sokarak temiz ve sağlam ağız kenarını oluştur."
      },
      {
        "day": 7,
        "title": "Kurutma, Kırpma ve Tamamlama",
        "goal": "Fazlalık uçları temizleyip formunu sabitlemek",
        "duration_minutes": 25,
        "activity": "Tamamen kuruyan sepetteki taşan kısa uçları iç taraftan makasla sıfırla ve ilk el yapımı hasır sepetini kullanmaya başla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hasır sepet örücülüğü rattan başlangıç taban",
        "url": "https://www.youtube.com/results?search_query=has%C4%B1r+sepet+%C3%B6r%C3%BCc%C3%BCl%C3%BC%C4%9F%C3%BC+rattan+ba%C5%9Flang%C4%B1%C3%A7+taban",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: round reed basket weaving for beginners",
        "url": "https://www.youtube.com/results?search_query=round+reed+basket+weaving+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Sepetçilik ve Örgü Teknikleri",
        "url": "https://tr.wikipedia.org/wiki/Sepet%C3%A7ilik",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Malzemeyi kuruyken bükmeye çalışıp tam duvar geçişinde çıt diye kırmak.",
      "Sepet duvarını örerken örgü şeridini fazla çekip sepetin ağzını istemsizce daraltmak.",
      "Yeni şerit eklerken birleşim yerini dış yüzeyde bırakmak (her zaman sepetin iç kısmında ve bir taşıyıcının arkasında saklanmalı)."
    ],
    "quit_reasons": [
      {
        "reason": "İlk sepetin yamuk ve asimetrik çıkması",
        "solution": "Sepetçilikte form elde şekillenir; sepet henüz nemliyken ellerinle bastırıp düzeltebilir veya içine bir kase kalıp koyarak kurutabilirsin."
      },
      {
        "reason": "Ellerin ve parmak eklemlerinin ıslak liflerden yorulması",
        "solution": "Çok kalın 4-5 mm rattan yerine ince 2 mm fitil veya kâğıt iple başla; çalışma süreni 30 dakikalık parçalara böl."
      },
      {
        "reason": "Çalışma masasının ıslanıp dağılması",
        "solution": "Altına büyük bir havlu serip sadece bir kova su ve spreyle çalışarak temizliği sıfır zahmete indir."
      }
    ]
  },
  "gourmet-chocolatier": {
    "shortDescription": "Kakao yağının kristal yapısını hassas ısı kontrolüyle (temperleme) hizalayarak aynadan farksız parlaklığa ve kırıldığında net 'çıt' sesine sahip artisan çikolatalar yaparsın. Kuru meyve, deniz tuzu ve baharat dokunuşlarıyla ev mutfağını butik bir çikolata atölyesine çevirirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.85,
      "physical_movement": 0.15,
      "discovery_curation": 0.65,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Yüksek kakao oranlı kuvertür çikolata (500 g)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Gerçek kakao yağı ile temperleme için zorunlu"
        },
        {
          "item": "Dijital mutfak termometresi",
          "is_mandatory": true,
          "approx_cost": 190,
          "note": "Temper sıcaklıklarını doğru ölçmek için"
        },
        {
          "item": "Evdeki benmari kabı, spatula ve yağlı kağıt",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Mutfaktaki mevcut araçlarla başlanabilir"
        },
        {
          "item": "Polikarbon çikolata kalıbı",
          "is_mandatory": false,
          "approx_cost": 260,
          "note": "Dolgulu veya parlak tablet formları için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tohumlama (seeding) yöntemiyle termometresiz çıtır çikolata mendiantları yap",
      "duration_minutes": 15,
      "materials_needed": "100 gr kaliteli bitter tablet çikolata, fındık/badem/kuru üzüm, pişirme kağıdı, küçük tencere ve ısıya dayanıklı kase",
      "home_alternative": "Pahalı kalıplar veya mermer tezgah almadan sadece mutfaktaki bir kase, tencere ve yağlı kağıtla Fransız tarzı fındıklı çikolata diskleri (mendiant) dökebilirsin.",
      "steps": [
        "Çikolatanın 70 gramını ince doğrayıp kuru bir kaseye al; kalan 30 gramı çok ince kıyarak kenarda 'tohum' olarak ayır.",
        "Altındaki tencerede suyu hafifçe ısıtıp ocağı kapat (kaynamamalı, kase suya değmemeli); 70 gram çikolatayı buharla yavaşça erit.",
        "Kaseyi tencereden alıp kuru bir havlunun üstüne koy (içine tek damla su/buhar girmemeli); ayırdığın 30 gram ince kıyılmış çikolatayı ekleyip tamamen eriyene kadar karıştır.",
        "Yağlı kağıt serili tepsiye kaşıkla bozuk para büyüklüğünde yuvarlaklar dök, üstüne kavrulmuş fındık/badem bastır ve oda sıcaklığında serin yerde donmaya bırak."
      ],
      "success_criterion": "Çikolatanın buzdolabına girmeden oda sıcaklığında 20-30 dakikada donması, yüzeyinde beyaz lekeler olmaması ve kırıldığında net 'çıt' sesi vermesi.",
      "expected_outcome": "Parlak dokulu, elinde hemen erimeyen ilk 8-10 adet artisan mendiant çikolatan.",
      "safety_note": "Sıcak su ve buhar yanıklarına dikkat et; kaseye tek bir damla bile su kaçarsa çikolata topaklanır (seize olur)."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tohumlama Yöntemiyle İlk Temper",
        "goal": "Kakao yağının neden temperlenmeden matlaştığını deneyimlemek",
        "duration_minutes": 25,
        "activity": "Küçük bir miktar bitter çikolatayı tohumlama tekniğiyle temperleyip yağlı kağıda 5 adet mendiant dök ve oda sıcaklığında donmasını izle."
      },
      {
        "day": 2,
        "title": "Çikolata Tadım ve Kakao Oranı Testi",
        "goal": "Gerçek kuvertür ile bitkisel yağlı kokolin arasındaki ağız hissini ayırt etmek",
        "duration_minutes": 15,
        "activity": "%55, %70 ve sütlü çikolata parçalarını ağzında çiğnemeden eriterek yağ erime noktalarını karşılaştır."
      },
      {
        "day": 3,
        "title": "Lezzet Katmanlama: Tuz, Baharat ve Kabuk",
        "goal": "Tatlılık dengesini bozmadan aromatik kontrast kurmak",
        "duration_minutes": 20,
        "activity": "Mendiant veya kırık bar (chocolate bark) yüzeyine iri taneli deniz tuzu, portakal kabuğu rendesi ve hafif kavrulmuş Antep fıstığı kombinasyonları dene."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Ganaj Teorisi",
        "goal": "Dolguların kalbi olan çikolata-krema emülsiyonunun oranlarını öğrenmek",
        "duration_minutes": 10,
        "activity": "Sert trüf için 2:1, yumuşak dolgu için 1:1 bitter-krema oranlarını ve raf ömrü kurallarını not al."
      },
      {
        "day": 5,
        "title": "Klasik Trüf (Truffle) Yapımı",
        "goal": "Temper kalıbına ihtiyaç duymadan yumuşak ganaj topları hazırlamak",
        "duration_minutes": 25,
        "activity": "Sıcak kremayı doğranmış bitter çikolatanın üstüne döküp pürüzsüz ganaj elde et, soğuduktan sonra elinle yuvarlayıp kakaoya bula."
      },
      {
        "day": 6,
        "title": "Tekrar Deneme ve Parlaklık Kontrolü",
        "goal": "İlk güne göre çok daha pürüzsüz ve lekesiz temper sonucu almak",
        "duration_minutes": 15,
        "activity": "Küçük bir miktar çikolatayı temperleyip kağıda sürerek 5 dakikalık 'şerit testi' (snap test) uygula."
      },
      {
        "day": 7,
        "title": "Hediye Kutusu Sunumu",
        "goal": "Hafta boyunca öğrendiğin ürünlerle küçük bir artisan seçki hazırlamak",
        "duration_minutes": 20,
        "activity": "Mendiant ve trüflerini küçük bir kutuda yağlı kağıtla katmanlayıp sevdiklerine tadım notlarıyla sun."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: çikolata temperleme nasıl yapılır evde tohumlama",
        "url": "https://www.youtube.com/results?search_query=%C3%A7ikolata+temperleme+nas%C4%B1l+yap%C4%B1l%C4%B1r+evde+tohumlama",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to temper chocolate seeding method at home",
        "url": "https://www.youtube.com/results?search_query=how+to+temper+chocolate+seeding+method+at+home",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Çikolata Temperleme ve Kakao Yağı Kristalleri",
        "url": "https://en.wikipedia.org/wiki/Chocolate#Tempering",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çikolatayı donması için hemen buzdolabına koyup nem yüzünden yüzeyinde beyaz şeker/yağ kusması (bloom) oluşturmak.",
      "Benmari kabının altını kaynayan suya değdirip çikolatayı yakmak (48°C üstü yanık ve donuk yapar).",
      "İçinde gerçek kakao yağı yerine bitkisel yağ olan ucuz kaplama çikolatalarını temperlemeye çalışmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk temperleme denemesinin donmaması ve beyazlaşması",
        "solution": "Temper tutmayan çikolata asla çöpe gitmez; içine biraz sıcak süt veya krema ekleyip harika bir sıcak çikolata ya da trüf ganajı yapabilirsin."
      },
      {
        "reason": "Mutfakta her yerin çikolata bulaşığı olması",
        "solution": "Tezgaha önce bir parça yağlı kağıt serip tek kase ve tek spatula ile çalış; işin bitince kağıdı katlayıp kaldır."
      },
      {
        "reason": "Kalıplardan çikolatanın çıkmaması",
        "solution": "Kalıp kullanıyorsan dökmeden önce kalıbın içini kuru pamukla iyice parlat ve çikolata tam büzüşene kadar sabırla bekle."
      }
    ]
  },
  "leather-shoe-making": {
    "shortDescription": "Doğal vaketa deriyi ayak kalıbına göre kesip bizle delik açarak mumlu iple elde diker; kendi ayağına tam oturan minimalist deri sandalet veya ev terliği yaparsın. Hem ayakkabı ergonomisini çözer hem de yıllarca giyeceğin eskidikçe güzelleşen bir parça üretirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.75,
      "physical_movement": 0.25,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "2.5-3 mm bitkisel tabaklanmış (vaketa) deri ve neolit/kauçuk taban parçası",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Bir çift sade sandalet veya ev terliği için yeterli"
        },
        {
          "item": "Temel el aletleri (biz, küt uçlu 2 saraç iğnesi, mumlu ip, su bazlı deri tutkalı)",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Saraç dikişi (saddle stitch) ve taban yapıştırma için"
        },
        {
          "item": "Kesim matı, çelik cetvel ve maket bıçağı",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Düzgün kayış kesimleri için (evdeki kesme tahtası da idare eder)"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Karton üzerinde kendi ayak izinle birebir sandalet taban ve kayış kalıbı çıkar",
      "duration_minutes": 15,
      "materials_needed": "Kalın karton veya ayakkabı kutusu kapağı, kurşun kalem, makas, şerit mezura",
      "home_alternative": "Hiç deri kesmeden önce evdeki bir karton kutunun üstünde kendi ayağının basma izini alıp kağıt şeritlerle kayış açılarını test ederek ergonomiyi sıfır riskle çözebilirsin.",
      "steps": [
        "Çorapsız ayağını yere tam ağırlığınla bas ve kalemi dik tutarak ayak çevreni kartonun üstüne çiz.",
        "Parmak uçlarından ve topuktan 5 mm pay ekleyip dış hattı makasla kes; üstüne tekrar basarak tarak kemiği ve topuk boşluğunu kontrol et.",
        "Kağıttan 2 cm eninde iki şerit kesip başparmak-tarak hizasından taban kartonunun altına bantla; ayağını içine sokup kayış gerginliğini işaretle.",
        "Sağ kalıbı ters çevirip sol ayak için simetrik kopyasını çıkararak çift kalıbını tamamla."
      ],
      "success_criterion": "Ayağın taban kartonunun dışına taşmadığı ve kağıt kayışların parmakları sıkmadan ayağı kavradığı çift yönlü kalıp.",
      "expected_outcome": "Deriye bıçak değdirmeden önce hataları sıfırladığın kişiye özel ergonomik sandalet şablonun.",
      "safety_note": "Keskin maket bıçağını ve delici bizi asla kendine doğru çekme; kesim sırasında parmaklarını çelik cetvelin arkasında tut ve tutkalı havadar ortamda kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Ayak Ölçüsü ve Karton Prototip",
        "goal": "Sol ve sağ ayak arasındaki milimetrik farkları da görerek tam oturan şablon çıkarmak",
        "duration_minutes": 25,
        "activity": "İki ayağının kalıbını ayrı ayrı çıkar, karton ve kağıt şeritlerle sandaledin tam oturup oturmadığını yürümeden prova et."
      },
      {
        "day": 2,
        "title": "Taban ve Kayış Derilerini Kesme",
        "goal": "Kalın deriyi tek seferde değil hafif çoklu geçişlerle temiz kesmek",
        "duration_minutes": 30,
        "activity": "Karton kalıbını derinin sırtına çiz; maket bıçağıyla önce hafif iz açıp 3 geçişte temizce kes, kenarları ince zımparayla düzelt."
      },
      {
        "day": 3,
        "title": "Kenar Pahı (Beveling) ve Kayış Delikleri",
        "goal": "Ayağa değecek deri kenarlarını yumuşatıp terlik/sandalet yuvalarını açmak",
        "duration_minutes": 25,
        "activity": "Kayışların iç kenarlarını hafifçe zımparala veya ıslatıp tahta çubukla parlat (burnishing) ki cildi tahriş etmesin."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Dikiş İzi Planı",
        "goal": "Saraç dikişi (saddle stitch) kanalını hatasız işaretlemek",
        "duration_minutes": 15,
        "activity": "Taban kenarından 4 mm içeride kalacak şekilde bir çizgi çek ve eşit 5 mm aralıklarla dikiş noktalarını işaretle."
      },
      {
        "day": 5,
        "title": "Kayış Montajı ve İlk Yapıştırma",
        "goal": "Kayış uçlarını taban katmanları arasına sağlamca kilitlemek",
        "duration_minutes": 30,
        "activity": "Ayağınla son provayı yapıp kayış uçlarını işaretli yuvalardan geçir, su bazlı deri tutkalıyla alt tabanla birleştirip ağırlık altında kurut."
      },
      {
        "day": 6,
        "title": "El Dikişi (Saraç Dikişi) Çevresi",
        "goal": "İki iğneli kopmayan saraç dikişiyle taban kenarını birleştirmek",
        "duration_minutes": 35,
        "activity": "İşaretli delikleri biz veya çatal deliciyle aç; iki uçlu mumlu iple adım adım dikişi dön ve ipi içeride düğümle."
      },
      {
        "day": 7,
        "title": "Kauçuk Alt Taban ve Balmumu Bakımı",
        "goal": "Kaymayı önleyen ince kauçuk altlığı yapıştırıp deriyi beslemek",
        "duration_minutes": 25,
        "activity": "Alt yüzeyi zımparala, ince kauçuk/neolit tabanı yapıştırıp kenar fazlalığını temizle ve deriye doğal balmumu sürüp ilk adımını at."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: el yapımı deri sandalet terlik yapımı saraç dikişi",
        "url": "https://www.youtube.com/results?search_query=el+yap%C4%B1m%C4%B1+deri+sandalet+terlik+yap%C4%B1m%C4%B1+sara%C3%A7+diki%C5%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: diy leather sandals making pattern saddle stitch",
        "url": "https://www.youtube.com/results?search_query=diy+leather+sandals+making+pattern+saddle+stitch",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Vikipedi — Saraçlık ve Deri İşçiliği",
        "url": "https://www.youtube.com/results?search_query=Vikipedi%20%E2%80%94%20Sara%C3%A7l%C4%B1k%20ve%20Deri%20%C4%B0%C5%9F%C3%A7ili%C4%9Fi%20rehber",
        "language": "TR",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Karton provası yapmadan doğrudan pahalı deriyi kesip kayışın parmaklara çok dar veya çok bol gelmesine yol açmak.",
      "Sağ ve sol tabanı aynı yönde çizip iki tane sağ ayak tabanı kesmek (ikinci ayak için kalıp mutlaka ters çevrilmeli).",
      "Kalın deriyi tek darbede kesmeye çalışıp bıçağı kaydırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Sandalet/ayakkabı kalıbının (last) çok karmaşık görünmesi",
        "solution": "Kalıp (wooden last) gerektirmeyen düz taban terlik veya Roma tarzı bantlı sandalet modelleriyle başla."
      },
      {
        "reason": "Kalın deride iğneleri geçirirken ellerin acıması",
        "solution": "Delikleri önce bizle yeterince genişlet ve iğneyi çekmek için ucuz bir kargaburun pense kullan."
      },
      {
        "reason": "Deri ve alet maliyetinden çekinmek",
        "solution": "Deri atölyelerinden parça/kırpıntı vaketa deri alarak sadece bir çift terliklik küçük malzeme maliyetine çalış."
      }
    ]
  },
  "needlepoint-tapestry": {
    "shortDescription": "Delikli goblen kanvası üzerinde yün veya pamuk ipliklerle yarım çarpı, sepet örgü ve tuğla dikişleri atarak dokulu tablolar, kırlentler veya duvar halıları dokursun. Kare kare dolan renk alanlarını izlemek televizyon veya sesli kitap eşliğinde benzersiz bir dinginlik verir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.7,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.95,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "Baskılı veya boş mono goblen kanvası (10-14 mesh)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "İlk çalışma için 20x20 cm küçük kare boyut ideal"
        },
        {
          "item": "Goblen yün iplik seti (4-6 renk)",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Kanvas delik boyutunu tamamen dolduran kalınlıkta"
        },
        {
          "item": "Küt uçlu goblen iğnesi (no 18-20) ve makas",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Küt uç kanvas tellerini yarmadan delikten geçer"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Delikli plastik veya karton ızgarada ilk 4x4 karelik 'Continental Stitch' örneğini işle",
      "duration_minutes": 15,
      "materials_needed": "Evdeki kalın yün/örgü ipi, büyük delikli küt uçlu iğne (yoksa ucu bantlanmış kalın iğne), küçük bir goblen kanvası veya delikli plastik kanvas parçası",
      "home_alternative": "Özel baskılı goblen kiti almadan önce tuhafiyeden çok ucuza bulabileceğin 10x10 cm boş kanvas veya kalın kareli mukavvaya delik açarak temel eğik goblen dikişini deneyebilirsin.",
      "steps": [
        "İpi yaklaşık 45 cm uzunluğunda kes (daha uzun kesersen iplik sürtünmeden tüylenir ve düğümlenir).",
        "Kanvasın kenarını kağıt bantla çevrele ki çalışırken kıyafetlerine takılıp sökülmesin.",
        "Düğüm atmadan ipi arkadan bırakıp 3-4 dikişin altında kıstırarak sabitle ve sağdan sola doğru her kare çaprazından birer eğik yarım dikiş (Continental stitch) at.",
        "Satır sonunda arkada ipliğin nasıl yatık köprüler kurduğuna bak; bu dikiş arkada dolgun bir yastık oluşturarak kanvasın yamulmasını azaltır."
      ],
      "success_criterion": "Ön yüzde tüm eğik dikişlerin aynı yöne (ör. / yönüne) yatması ve beyaz kanvas tellerinin aradan görünmemesi.",
      "expected_outcome": "Gerginliği düzgün, temiz ön ve arka yüzlü ilk 16 karelik goblen dokun.",
      "safety_note": null
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kanvası Çerçeveleme ve Düğümsüz Başlangıç",
        "goal": "Kanvas kenarlarını koruyup düğüm atmadan sağlam başlangıç yapmayı öğrenmek",
        "duration_minutes": 30,
        "activity": "20x20 cm kanvasın kenarlarına kağıt maskeleme bandı yapıştır; merkezden veya köşeden ilk renk bloğu için 3 satır Continental dikiş at."
      },
      {
        "day": 2,
        "title": "Basketweave (Sepet Örgüsü) Dikişi",
        "goal": "Geniş arka planları kanvası hiç yamultmadan hızlı ve dolgun kaplamak",
        "duration_minutes": 35,
        "activity": "Çapraz sıralar halinde yukarı ve aşağı inen Basketweave tekniğini çalışarak 5x5 cm'lik düz renk bir alan doldur."
      },
      {
        "day": 3,
        "title": "Kendi Desen Şablonunu Kurma",
        "goal": "Renk geçişli basit bir geometrik veya manzara motifi başlatmak",
        "duration_minutes": 35,
        "activity": "Kareli kağıda 3-4 renkli minimalist bir Bauhaus şekli veya dağ silüeti çizip kanvas üzerine kurşun kalemle/su bazlı kalemle aktar."
      },
      {
        "day": 4,
        "title": "Dinlenme ve İplik Düzenleme",
        "goal": "Göz ve parmakları dinlendirip renk uyumunu değerlendirmek",
        "duration_minutes": 15,
        "activity": "Yarım kalan kanvası gün ışığında duvara yaslayıp uzaktan bak; renk kontrastı zayıf kalan yer varsa iplik tonunu değiştir."
      },
      {
        "day": 5,
        "title": "Doku Katmanı: Tuğla Dikiş (Brick Stitch)",
        "goal": "Tek tip eğik dikişin dışına çıkıp farklı kabartma dokular eklemek",
        "duration_minutes": 40,
        "activity": "Deseninin bir bölümünü iki kare boyunda dikey tuğla dikişlerle işleyerek görsel derinlik yarat."
      },
      {
        "day": 6,
        "title": "Ana Motifi Tamamlama ve Boşluk Kontrolü",
        "goal": "Unutulmuş tek bir delik bile bırakmadan ön yüzü bitirmek",
        "duration_minutes": 45,
        "activity": "Ana motifi ve çerçeve kenarlarını tamamla; kanvası ışığa tutup ışık sızdıran boş delik varsa üzerinden geç."
      },
      {
        "day": 7,
        "title": "Buharlı Düzeltme (Blocking) ve Sergileme",
        "goal": "Dikiş çekmesiyle hafifçe eğilen kanvası tam kare formuna kavuşturmak",
        "duration_minutes": 30,
        "activity": "İşini nemli bir havlu arasına yatırıp hafifçe düzle veya bir tahtaya gererek kurut, ardından çerçevele ya da duvar halısı çubuğuna as."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: goblen işleme teknikleri başlangıç basketweave",
        "url": "https://www.youtube.com/results?search_query=goblen+i%C5%9Fleme+teknikleri+ba%C5%9Flang%C4%B1%C3%A7+basketweave",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: needlepoint for beginners continental basketweave stitch",
        "url": "https://www.youtube.com/results?search_query=needlepoint+for+beginners+continental+basketweave+stitch",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Goblen ve İşleme Sanatı",
        "url": "https://tr.wikipedia.org/wiki/Goblen",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İplik bittiğinde veya yeni başlarken arkaya büyük düğümler atıp eserin yüzeyinde tümsekler oluşturmak.",
      "İpi her dikişte aşırı sıkı çekip kanvasın elmas/baklava şekline bükülmesine neden olmak.",
      "Çok uzun iplik kesip dikişin sonuna doğru ipliğin incelip kopma noktasına gelmesini izlemek."
    ],
    "quit_reasons": [
      {
        "reason": "Büyük baskılı bir goblen tablosunun aylarca bitmeyecek gibi hissettirmesi",
        "solution": "İlk projende 50x70 cm dev bir tablo yerine 15x15 cm bardak altlığı, gözlük kılıfı veya küçük duvar panosu seç."
      },
      {
        "reason": "Klasik çiçekli goblen desenlerinin tarzına uymaması",
        "solution": "Boş mono kanvas alıp kendi sevdiğin modern geometrik desenleri, piksel sanatı veya soyut renk bloklarını işle."
      },
      {
        "reason": "İş bittikten sonra kenarların yamuk kalması",
        "solution": "Her iki üç satırda bir ellerinle köşeleri hafifçe ger ve bitimde mutlaka nemli germe (blocking) işlemi uygula."
      }
    ]
  },
  "stone-pebble-painting": {
    "shortDescription": "Sahilden veya parktan topladığın pürüzsüz deniz taşlarının üzerine noktalama tekniğiyle simetrik mandalalar veya minik doğa illüstrasyonları boyarsın. Tek bir taşın yüzeyine nokta nokta odaklanmak zihni anında sakinleştirir ve sıfır maliyetle hediye edilebilir objeler yaratır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.75,
      "creativity": 0.9,
      "physical_movement": 0.15,
      "discovery_curation": 0.45,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 50,
      "starter_kit": [
        {
          "item": "Yassı ve pürüzsüz doğal taşlar (sahil/dere)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Doğadan ücretsiz toplanabilir"
        },
        {
          "item": "Akrilik boya seti (6 temel renk)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Taş üzerinde kalıcı kapatıcılık için"
        },
        {
          "item": "Noktalama için kürdan/kalem arkası",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Evdeki eşyalar yeterli"
        },
        {
          "item": "Su bazlı koruyucu mat/parlak vernik ve noktalama çubukları",
          "is_mandatory": false,
          "approx_cost": 160,
          "note": "Dış mekanda dayanıklılık ve hassas desenler için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bir taşın merkezine 3 halkalı simetrik nokta mandala başlangıcı yap",
      "duration_minutes": 15,
      "materials_needed": "Yıkanmış kuru bir yassı taş, evdeki akrilik boya veya eski ojeler/guaj, kürdan ve arkası düz bir kurşun kalem (veya kulak çubuğu)",
      "home_alternative": "Özel mandala dotting seti almadan önce kalem arkasındaki silgi ucu, kürdan ve saç tokası topuzu kullanarak farklı boyutta kusursuz noktalar basabilirsin.",
      "steps": [
        "Taşı sabunlu suyla yıkayıp tamamen kurut; varsa boya olarak koyu bir zemin rengi sür veya taşın kendi doğal gri/siyah tonunu bırak.",
        "Kurşun kalemle taşın tam ortasına hafifçe bir artı (+) ve çarpı (x) çizerek 8 eş merkez rehberi oluştur.",
        "Kalem arkasını (veya kalın ucu) boyaya batırıp taşın tam merkezine büyük bir odak noktası koy.",
        "Kürdanı diğer renge batırıp 8 rehber çizginin üzerine eşit aralıklarla ilk 8 noktayı kondur; her noktada ucu yeniden boyaya batır."
      ],
      "success_criterion": "Noktaların boyutlarının dağılmadan yuvarlak kalması ve merkez etrafında eşit aralıkla hizalanması.",
      "expected_outcome": "İlk 3 halkalık simetrik mandala çekirdeğin ve noktalama el kontrolün.",
      "safety_note": "Korunan doğal milli park ve plajlardan aşırı miktarda taş toplama; sadece hobi için birkaç küçük çakıl taşı seç."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Taş Avı, Yıkama ve Astarlama",
        "goal": "Gözeneksiz, yassı yüzeyli doğru taşları seçip boyaya hazırlamak",
        "duration_minutes": 20,
        "activity": "3-4 pürüzsüz taş bul, fırçayla tozunu yıka ve tam kuruduktan sonra ikisinin üstüne koyu mat bir zemin katı sür."
      },
      {
        "day": 2,
        "title": "Nokta Boyutu ve Boya Kıvamı Testi",
        "goal": "Boya akmadan kubbe formunda net noktalar bırakacak kıvamı bulmak",
        "duration_minutes": 15,
        "activity": "Bir kağıt üzerinde kürdan, kulak çubuğu ve kalem ucuyla 10'ar nokta dene; 'walk-the-dots' (batırmadan küçülen nokta sırası) pratiği yap."
      },
      {
        "day": 3,
        "title": "İlk Tam Mandala Halkaları",
        "goal": "8'li veya 12'li rehber ızgarasıyla merkezden kenara büyüyen simetri kurmak",
        "duration_minutes": 25,
        "activity": "Dün astarladığın taşın üzerine kalemle merkez ızgarası çizip 4 renk kullanarak 5 halka mandala noktala."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Rehber Çizgileri Silme",
        "goal": "Boya tam kuruduktan sonra temiz yüzey elde etmek",
        "duration_minutes": 10,
        "activity": "Kuru boyalı taş üzerindeki kurşun kalem izlerini yumuşak silgiyle veya nemli pamukla nazikçe temizle."
      },
      {
        "day": 5,
        "title": "İkinci Teknik: Serbest İllüstrasyon Taşı",
        "goal": "Taşın doğal şeklinden ilham alan bir figür (uyuyan kedi, kaktüs veya böcek) boyamak",
        "duration_minutes": 25,
        "activity": "Oval veya üçgen bir taşın formuna uygun sade bir kaktüs veya uğur böceği çizip ince fırçayla detaylandır."
      },
      {
        "day": 6,
        "title": "Süsleme ve Mikro Noktalar (Top Dots)",
        "goal": "Büyük noktaların üstüne zıt renkli minik noktalar ekleyerek derinlik katmak",
        "duration_minutes": 15,
        "activity": "3. günde yaptığın mandalanın kuru büyük noktalarının tam ortasına kürdan ucuyla parlak açık renk mikro noktalar ekle."
      },
      {
        "day": 7,
        "title": "Vernikleme ve Taş Sergisi",
        "goal": "Renkleri canlı tutup taşı suya ve çizilmeye karşı korumak",
        "duration_minutes": 15,
        "activity": "Kuruyan taşlarına ince bir kat vernik (veya şeffaf cila) uygula, birini masana kağıt ağırlığı olarak koy."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: taş boyama mandala noktalama sanatı başlangıç",
        "url": "https://www.youtube.com/results?search_query=ta%C5%9F+boyama+mandala+noktalama+sanat%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: dot mandala rock painting for beginners tools",
        "url": "https://www.youtube.com/results?search_query=dot+mandala+rock+painting+for+beginners+tools",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Mandala Geometrisi ve Sanatı",
        "url": "https://tr.wikipedia.org/wiki/Mandala",
        "language": "TR",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek seferde arka arkaya 4-5 nokta koymaya çalışıp noktaların giderek küçülmesine ve bozulmasına yol açmak.",
      "Taşı yıkamadan doğrudan boyayıp altındaki deniz tuzu veya toz yüzünden boyanın kabuk gibi soyulması.",
      "Çok sulandırılmış boyayla nokta koyup boyanın taşın yüzeyinde yayılıp ovalleşmesi."
    ],
    "quit_reasons": [
      {
        "reason": "Mandala halkalarının bir yerde kayıp simetriyi bozması",
        "solution": "Halkanın önce saat 12-3-6-9 yönlerine 4 ana nokta koy, sonra aralarını böl; böylece asla sıra kaymaz."
      },
      {
        "reason": "Çok gözenekli taşlarda boyanın düzgün durmaması",
        "solution": "Delikli kireç taşı yerine sert, pürüzsüz nehir veya deniz çakılı seç; gerekirse önce iki kat gesso/astar geç."
      },
      {
        "reason": "Boyanan taşların evde birikip yer kaplaması",
        "solution": "Onları bahçe saksılarına yerleştir, kitap ayracı/kağıt ağırlığı yap ya da 'gezgin taş' olarak parklara başkalarının bulması için bırak."
      }
    ]
  },
  "driftwood-sculpture": {
    "shortDescription": "Deniz dalgalarının ve güneşin yıllarca zımparalayıp beyazlattığı odun parçalarını (driftwood) toplayıp doğal kıvrımlarını hiç zorlamadan özgün heykelciklere ve duvar düzenlemelerine dönüştürürsün. Doğanın şekillendirdiği ham ahşapla senin hayal gücün arasında sessiz bir işbirliği kurarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.7,
      "creativity": 0.95,
      "physical_movement": 0.4,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "El matkabı / mini döner alet veya ahşap törpü-zımpara seti",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Ahşapları pim/kavela ile gizlice birleştirmek ve temizlemek için"
        },
        {
          "item": "Ahşap kavela çubukları, hızlı kuruyan ahşap tutkalı ve tel fırça",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Tuz ve kumdan arındırma + görünmez birleştirme için"
        },
        {
          "item": "Keten tohumu yağı veya doğal balmumu",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "İstersen doğal mat koruma sağlamak için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Bulduğun 3 kuru dal/odun parçasını yapıştırmadan önce denge oyunuyla yerleştir",
      "duration_minutes": 15,
      "materials_needed": "Sahilden veya parktan toplanmış 3-5 adet kuru dal/odun parçası, yumuşak eski bir diş fırçası, kağıt havlu",
      "home_alternative": "Matkap ve özel ahşap tutkalı almadan önce yürüyüşte bulduğun kurumuş dalları temizleyip düz bir taban üzerinde denge ve silüet kompozisyonu kurarak başlayabilirsin.",
      "steps": [
        "Odun parçalarının üzerindeki kum, çamur ve gevşek kabukları eski bir diş fırçasıyla kuru olarak fırçala.",
        "Parçaları masaya yay ve birkaç dakika boyunca her açıdan çevirerek 'neye benziyor?' (kuş kanadı, yelken, insan silüeti, soyut kıvrım) oyunu oyna.",
        "En kalın ve düz duran parçayı kaide seçip diğer iki parçayı onun üstüne yapıştırmadan dengeleyecek temas noktalarını kalemle işaretle.",
        "Kompozisyonun fotoğrafını 3 farklı açıdan çekerek ışık-gölge etkisini gör."
      ],
      "success_criterion": "Parçaların doğal kıvrımlarını kesip bozmadan, yalnızca yerleşim ve açıyla anlamlı bir form veya hareket hissi yakalamak.",
      "expected_outcome": "Birleştirmeye hazır ilk heykelcik taslağın ve doğadaki formları okuma gözün.",
      "safety_note": "Deniz odunlarının içinde deniz kurdu/böcek veya küf sporları olabilir; temizledikten sonra mutlaka 1-2 hafta güneşte tam kurut, zımpara yaparken toz maskesi kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Malzeme Toplama ve Tuzdan Arındırma",
        "goal": "Çürük olmayan sert dokulu dalga ağaçlarını ayıklayıp sterilize etmek",
        "duration_minutes": 30,
        "activity": "Sahil veya dere kenarından farklı eğimlerde 6-8 parça odun topla; tel/sert fırçayla temizleyip güneşli balkon veya açık havada kurumaya bırak."
      },
      {
        "day": 2,
        "title": "Silüet ve Denge Çalışması",
        "goal": "İki veya üç parçanın birbirini nasıl tamamladığını bulmak",
        "duration_minutes": 25,
        "activity": "Kuruyan parçalarla 3 farklı soyut veya figüratif (ör. yelkenli ya da kuş) düzenleme kur ve en güçlü olanı seç."
      },
      {
        "day": 3,
        "title": "Temas Yüzeylerini Hazırlama",
        "goal": "Yapıştırma alanlarının boşluksuz oturmasını sağlamak",
        "duration_minutes": 25,
        "activity": "Seçtiğin birleşme noktalarını törpü ve zımparayla hafifçe düzleştir; odunun doğal gri dış yüzeyine dokunmamaya özen göster."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Kaide Planlama",
        "goal": "Heykelin devrilmeden duracağı ağırlık merkezini tasarlamak",
        "duration_minutes": 15,
        "activity": "Taban için düz bir taş mı yoksa kesilmiş ahşap blok mu kullanacağına karar ver ve dikey dengeyi kontrol et."
      },
      {
        "day": 5,
        "title": "Kavela (Pim) ve Tutkal ile Birleştirme",
        "goal": "Sadece yapıştırıcıya güvenmeden mekanik olarak sağlam bağlantı kurmak",
        "duration_minutes": 35,
        "activity": "Ana gövde ile taban arasına ince bir delik açıp ahşap kavela/çubuk ve tutkalla birleştir; kururken destekle."
      },
      {
        "day": 6,
        "title": "Detay Ekleme ve Doku Koruması",
        "goal": "Heykeli boğmadan ince katmanlar eklemek",
        "duration_minutes": 25,
        "activity": "Gerekiyorsa küçük yan dalları ekle, taşan tutkalı nemli bezle anında sil ve yüzeyin son kontrolünü yap."
      },
      {
        "day": 7,
        "title": "Doğal Yağlama veya Mat Bitiş",
        "goal": "Dalga ağacının gümüşi dokusunu koruyarak sergilemeye hazır hale getirmek",
        "duration_minutes": 20,
        "activity": "Koyu kontrast istiyorsan ince keten yağı sür veya doğal tuzlu beyaz rengini korumak için ham bırakıp kitaplığına yerleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: driftwood heykel tasarım dalga ağacı sanat",
        "url": "https://www.youtube.com/results?search_query=driftwood+heykel+tasar%C4%B1m+dalga+a%C4%9Fac%C4%B1+sanat",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: driftwood sculpture beginner cleaning joining",
        "url": "https://www.youtube.com/results?search_query=driftwood+sculpture+beginner+cleaning+joining",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Driftwood (Dalga Ağacı) ve Kullanımı",
        "url": "https://en.wikipedia.org/wiki/Driftwood",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İçi hala deniz suyuyla ıslak odunu hemen tutkalla yapıştırıp kururken çatlayıp ayrılmasına neden olmak.",
      "Heykelin görünen dış yüzeyini tamamen zımparalayarak o eşsiz yaşlı dalga dokusunu yok etmek.",
      "Sadece sıcak silikon kullanmak (zamanla ahşap hareket ettikçe silikon pıt diye atar)."
    ],
    "quit_reasons": [
      {
        "reason": "Evde doğru parçaları bir araya getirip figür uyduramamak",
        "solution": "Gerçekçi hayvan/insan yapmaya çalışma; sadece yükselen iki kıvrımlı dalı bir kaideye oturtmak bile güçlü bir soyut heykeldir."
      },
      {
        "reason": "Deniz kenarında yaşamıyor olmak",
        "solution": "Dere kenarları, orman yürüyüş yolları ve fırtına sonrası kurumuş kök dalları da aynı organik malzemeyi sunar."
      },
      {
        "reason": "Böcek veya koku endişesi",
        "solution": "Küçük parçaları seyreltilmiş sirkeli suda fırçalayıp güneşte iyice kurutarak tamamen temizleyebilirsin."
      }
    ]
  },
  "copper-coppersmithing": {
    "shortDescription": "İnce bakır levhaların arkasına ve önüne ahşap/metal kalemlerle ve küçük çekiçlerle vurarak metali kabartma (rölyef) formuna getirirsin. Altın-kızıl bakırın elinin altında yumuşayıp ışık-gölge oyunu yaratan bir kabartma tabloya dönüşmesi son derece tatmin edicidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.85,
      "physical_movement": 0.45,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "0.15-0.25 mm kalınlığında yumuşak bakır rölyef folyosu (1 rulo)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "İlk başlangıçta çekiçsiz/az baskıyla bile şekil alır"
        },
        {
          "item": "Ahşap/teflon kalem seti (repousse kalemleri), çalışma keçesi ve küçük çekiç",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Hat çizme ve arka yüzden kabartma şişirme için"
        },
        {
          "item": "Esnek patine sıvısı (kükürt ciğeri / eskitme boyası) ve çelik yünü",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Kabartma derinliğini koyulaştırıp ortaya çıkarmak için"
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Alüminyum yemek kabı veya kalın folyo üzerinde ahşap kalemle kabartma yaprak dene",
      "duration_minutes": 15,
      "materials_needed": "Evdeki kalın tek kullanımlık alüminyum fırın kabı tabanı (veya kalın alüminyum folyo katmanı), tükenmez kalem/örgü şişi, altına koymak için katlanmış mutfak bezi veya eski dergi",
      "home_alternative": "Gerçek bakır levha almadan önce temiz ve düz bir alüminyum fırın tepsisi tabanını makasla 10x10 cm kesip katlanmış havlu üzerinde tükenmez kalemle bastırarak bakır rölyefin (repousse) ön-arka itme mantığını ücretsiz deneyimleyebilirsin.",
      "steps": [
        "Masaya kalın bir dergi veya 4 kat mutfak bezi ser ki metal bastırdığında esneyip çökebilsin.",
        "Kestiğin metal parçanın ön yüzüne kağıt üstünden basit bir yaprak deseni koyup kurşun kalemle üzerinden geçerek hafif iz çıkar.",
        "Şimdi metali TERS çevir; küt uçlu kalemle yaprağın iç kısmını dairesel hareketlerle nazikçe bastırarak dışarı doğru şişir (kabart).",
        "Tekrar ÖN yüze dön ve yaprak damarlarını dış çizgilerden aşağı bastırarak kabartmayı netleştir."
      ],
      "success_criterion": "Metali yırtmadan ön yüzde pürüzsüz, parmakla dokunulduğunda belirgin 2-3 mm yükseltili bir yaprak kabartması elde etmek.",
      "expected_outcome": "Rölyef sanatının temel kuralı olan 'arkadan şişir, önden netleştir' döngüsünü kavradığın ilk kabartma plaka.",
      "safety_note": "Kesilen bakır ve metal kenarlar jilet gibi keskin olabilir; kenarları mutlaka kağıt bantla kapat, çekiçleme sırasında koruyucu gözlük tak ve zift/eskitme kimyasallarını havadar ortamda kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Metal Hafızası ve Çizgi Transferi",
        "goal": "Bakır folyoyu yırtmadan deseni aktarmayı ve kenar güvenliğini öğrenmek",
        "duration_minutes": 30,
        "activity": "15x15 cm bakır folyonun dört kenarını bantla kapat, keçe altlık üzerinde sade bir botanik veya geometrik desen çizgisini küt kalemle aktar."
      },
      {
        "day": 2,
        "title": "İlk Arkadan Şişirme (Repousse)",
        "goal": "Kademeli baskı ile tek seferde delmeden kabartma yükseltmek",
        "duration_minutes": 35,
        "activity": "Metali ters çevirip yumuşak keçe üstünde yuvarlak uçlu kalemle desenin iç hacimlerini 3 kademeli basışla kabart."
      },
      {
        "day": 3,
        "title": "Önden Çerçeveleme (Chasing)",
        "goal": "Kabaran alanın etrafındaki zemin çizgilerini sert zemine bastırarak keskinleştirmek",
        "duration_minutes": 35,
        "activity": "Metali sert bir tahta veya cam yüzey üstüne al; ön yüzdeki dış konturların hemen dibinden geçerek kabartmayı öne fırlat."
      },
      {
        "day": 4,
        "title": "Dinlenme ve Sertleşen Bakırı (Work Hardening) Anlama",
        "goal": "Bakırın dövüldükçe nasıl sertleştiğini ve zemin dokusunun nasıl eklendiğini gözlemlemek",
        "duration_minutes": 20,
        "activity": "Çalıştığın plakadaki farklı sertlikleri elinle hisset ve boş zemin için noktalı veya çizgili doku (matting) planla."
      },
      {
        "day": 5,
        "title": "Zemin Dokulama ve Küçük Çekiçleme",
        "goal": "Boş alanlara hafif çekiç darbeleriyle ışık kıran dokular işlemek",
        "duration_minutes": 40,
        "activity": "Sert zeminde küçük zımba veya çivimsi küt uçla motifin etrafındaki zemini eşit aralıklarla noktalayıp motifi belirginleştir."
      },
      {
        "day": 6,
        "title": "Eskitme (Patina) ve Parlatma",
        "goal": "Çukurları koyulaştırıp yüksek kabartmaları parlatarak 3 boyutlu derinlik vermek",
        "duration_minutes": 35,
        "activity": "Arka boşlukları kağıt/macunla doldur ki ezilmesin; ön yüze eskitme sür, ardından yüksek yerleri ince çelik yünüyle parlat."
      },
      {
        "day": 7,
        "title": "Ahşap Panoya Sabitleme ve Koruma",
        "goal": "Bakırın oksitlenip kararmasını önleyip duvara asılabilir hale getirmek",
        "duration_minutes": 30,
        "activity": "Kenar bantlarını çıkarıp levhayı küçük ahşap bir plakaya yapıştır veya kıvır; üstüne ince şeffaf vernik/balmumu sürerek tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bakır rölyef kabartma sanatı nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=bak%C4%B1r+r%C3%B6lyef+kabartma+sanat%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: copper repousse embossing metal tooling beginners",
        "url": "https://www.youtube.com/results?search_query=copper+repousse+embossing+metal+tooling+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      },
      {
        "type": "reference",
        "title": "Vikipedi — Kakmacılık ve Rölyef (Repousse)",
        "url": "https://en.wikipedia.org/wiki/Repouss%C3%A9_and_chasing",
        "language": "EN",
        "is_search": false,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek bir noktaya ilk seferde çok sert bastırıp bakır folyoyu yırtmak.",
      "Arka çukurları doldurmadan (macun/kağıt hamuru koymadan) eseri çerçevelemeye çalışıp tüm kabartmayı yanlışlıkla ezmek.",
      "Komşulara gürültü yapacak kalın 1 mm bakırla ve büyük çekiçle apartman dairesinde başlamak (ev için 0.2 mm folyo sessiz ve idealdir)."
    ],
    "quit_reasons": [
      {
        "reason": "Çekiç sesinin apartmanda sorun yaratması",
        "solution": "İlk projelerde kalın levha ve çekiç yerine 0.15-0.20 mm bakır rölyef folyosu ve ahşap/teflon baskı kalemleriyle tamamen sessiz çalış."
      },
      {
        "reason": "Çizim yeteneğinin yetersiz olduğunu düşünmek",
        "solution": "Serbest çizmek zorunda değilsin; çıktı aldığın klasik çini veya yaprak desenlerinin üzerinden kopya geçirerek tekniğe odaklanabilirsin."
      },
      {
        "reason": "Ellerin kararması ve metal kesik korkusu",
        "solution": "İnce nitril eldiven giy ve levhayı kestiğin an kenarlarını kağıt bantla çevrele."
      }
    ]
  },
  "karakalem": {
    "shortDescription": "Sadece birkaç farklı sertlikte grafit kalem ve kâğıtla ışık, gölge ve hacim dünyasını keşfedebilirsin. Renk karmaşasına girmeden el-göz koordinasyonunu güçlendiren en yalın görsel ifade biçimidir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.15,
      "discovery_curation": 0.3,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "Dereceli grafit kalem seti (2H, HB, 2B, 4B, 6B)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Ton geçişlerini öğrenmek için en az üç farklı sertlikte kalem edin."
        },
        {
          "item": "A4 gramajlı resim defteri (120–160 gr)",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Hafif dokulu kâğıt grafiti daha iyi tutar."
        },
        {
          "item": "Hamur silgi",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "İz bırakmadan ışık açmak ve tonları yumuşatmak için birebir."
        },
        {
          "item": "Kağıt kalem (dağıtıcı tortillon)",
          "is_mandatory": false,
          "approx_cost": 55,
          "note": "Parmakla bulaştırmak yerine temiz gölge geçişleri sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Işık Altında Küre ve Gölge Çalışması",
      "duration_minutes": 20,
      "materials_needed": "HB ve 4B kalem, A4 kâğıt, hamur silgi, masa lambası",
      "home_alternative": "Evdeki herhangi bir okul kurşun kalemi, fotokopi kâğıdı ve bir portakal veya yumurta işini görür.",
      "steps": [
        "Masanın yanından tek bir ışık kaynağı aç ve önüne yuvarlak bir meyve veya top koy.",
        "HB kalemle kâğıda hafif bir daire ve masaya düşen gölgenin sınırını çiz.",
        "Karanlık kalan tarafı ve düşen gölgeyi paralel çapraz taramalarla doldur.",
        "4B kalemle en koyu çekirdek gölge şeridini belirginleştir.",
        "Hamur silgiyi sivrilterek en parlak ışık noktasını temizleyip hacmi ortaya çıkar."
      ],
      "success_criterion": "Dairenin düz bir şekil değil, üç boyutlu bir küre gibi görünmesi.",
      "expected_outcome": "Işık-gölge alanlarını (aydınlık, yarı ton, çekirdek gölge, yansıyan ışık) ayırt edebilen bir temel desen.",
      "safety_note": "Özel bir tehlikesi yok; sadece kalem tıraş bıçağı veya maket bıçağı kullanırsan parmaklarına dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kalem Tanıma ve Ton Skalası",
        "goal": "El basıncını ve kalem derecelerini kontrol etmek",
        "duration_minutes": 25,
        "activity": "En açıktan en koyuya 6 kutucuklu bir ton merdiveni doldur."
      },
      {
        "day": 2,
        "title": "Temel Geometrik Formlar",
        "goal": "Küp, silindir ve koniyi perspektife uygun kurmak",
        "duration_minutes": 25,
        "activity": "Üç basit formu çizip ortak bir ışık yönüne göre gölgele."
      },
      {
        "day": 3,
        "title": "Kontur ve Negatif Alan",
        "goal": "Nesnenin kendisi kadar etrafındaki boşluğu da görmek",
        "duration_minutes": 25,
        "activity": "Bir makas veya sandalyeyi dış boşluklarına odaklanarak çiz."
      },
      {
        "day": 4,
        "title": "Tek Nesne Etüdü",
        "goal": "Malzeme dokusunu yansıtmak",
        "duration_minutes": 30,
        "activity": "Seramik bir fincanın parlak yüzeyindeki yansımaları çalış."
      },
      {
        "day": 5,
        "title": "Kumaş Kıvrımları",
        "goal": "Yumuşak geçişli gölgeleri yönetmek",
        "duration_minutes": 30,
        "activity": "Sandalyeye asılı bir havlunun üç ana kıvrımını hamur silgiyle modelle."
      },
      {
        "day": 6,
        "title": "İkili Natürmort Kurulumu",
        "goal": "İki nesne arasındaki oran ilişkisini korumak",
        "duration_minutes": 30,
        "activity": "Bir şişe ile bir elmayı yan yana koyup oran ölçümüyle çiz."
      },
      {
        "day": 7,
        "title": "Haftalık Vitrin Çizimi",
        "goal": "Öğrenilen tüm teknikleri tek çalışmada birleştirmek",
        "duration_minutes": 35,
        "activity": "Sevdiğin bir köşeyi veya nesne grubunu 35 dakikalık tam gölgeli etütle tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Karakalem başlangıç rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=karakalem%20baslangic%20dersleri%20g%C3%B6lgeleme",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Charcoal and graphite shading basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=graphite%20drawing%20shading%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Gölge geçişlerini sadece parmakla ovalayıp kâğıdı kirli ve yağlı göstermek.",
      "İlk taslakta kaleme fazla bastırıp kâğıtta silinmeyen oluklar açmak.",
      "Nesneyi gördüğün gibi değil, zihnindeki ezber şablona göre çizmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk portre veya zorlu figür denemelerinde orantı tutturamayıp heves kaybetmek.",
        "solution": "İlk iki hafta yüz yerine basit günlük nesnelerle ölçü alma alışkanlığı kazan."
      },
      {
        "reason": "Çizimlerin profesyonel örnekler gibi pürüzsüz görünmemesi.",
        "solution": "Kusursuzluğu değil, her gün 15 dakika gözlem yapmayı hedefle ve eski eskizlerini sakla."
      },
      {
        "reason": "Kâğıdın çabuk yıpranması ve grafitin her yere bulaşması.",
        "solution": "Daha kalın dokulu defter kullan ve defter sayfaları arasına ince bir koruma kâğıdı koy."
      }
    ]
  },
  "suluboya": {
    "shortDescription": "Su ve pigmentin kâğıt üzerindeki öngörülemez dansını izleyerek saydam, ışıklı katmanlar yaratabilirsin. Kontrol ile akışa bırakma arasındaki dengeyi öğreten meditatif bir resim tekniğidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.75,
      "creativity": 0.9,
      "physical_movement": 0.15,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 180,
      "starter_kit": [
        {
          "item": "12'li öğrenci/orta seviye tablet suluboya seti",
          "is_mandatory": true,
          "approx_cost": 290,
          "note": "Yoğun pigmentli yarım tablet setler renk karıştırmayı kolaylaştırır."
        },
        {
          "item": "300 gr soğuk baskı suluboya kâğıdı bloğu (A5/A4)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Suluboyada en kritik malzeme kâğıttır; ince kâğıt dalgalanır ve yırtılır."
        },
        {
          "item": "Yuvarlak uçlu sentetik suluboya fırçası (No: 4 ve No: 8)",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Su tutma kapasitesi iyi, ucu sivrilen iki fırça başlangıç için yeterlidir."
        },
        {
          "item": "Kağıt maskeleme bandı",
          "is_mandatory": false,
          "approx_cost": 65,
          "note": "Kâğıdı masaya sabitleyip temiz beyaz çerçeve bırakmanı sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Islak Üzerine Islak Gün Batımı Kartpostalı",
      "duration_minutes": 20,
      "materials_needed": "300 gr suluboya kâğıdı, kalın fırça, sarı, turuncu ve mor/lacivert boya, iki su kabı",
      "home_alternative": "Kalın suluboya kâğıdın yoksa küçük bir resim kâğıdı parçasını kenarlarından bantlayıp az suyla deneyebilirsin.",
      "steps": [
        "Kâğıdın dört kenarını maskeleme bandıyla masaya düz şekilde sabitle.",
        "Temiz fırçayla kâğıdın üst üçte ikisini parlak görünene dek eşit şekilde ıslat.",
        "Islak alana önce seyreltilmiş sarı, altına turuncu ve en üste lacivert sürerek renklerin kaynaşmasını izle.",
        "Kâğıt tamamen kuruduktan sonra alt kısma koyu renkle basit bir dağ veya ağaç silueti ekle.",
        "Bantları 45 derecelik açıyla yavaşça sökerek temiz çerçeveyi ortaya çıkar."
      ],
      "success_criterion": "Renk geçişlerinin sert çizgiler olmadan yumuşakça birbirine karışması.",
      "expected_outcome": "Çerçeveli, duvarına asabileceğin A5 boyutunda bir gün batımı siluet kartı.",
      "safety_note": "Çalışma bitince boyalı suyu lavaboya döküp fırçaları dik kurut; asla su bardağını içeceğinle yan yana koyma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Su-Boya Dengesi Testi",
        "goal": "Pigment yoğunluğunu kontrol etmek",
        "duration_minutes": 20,
        "activity": "Tek renkle dört farklı saydamlıkta leke ve düz yıkama (wash) şeridi boya."
      },
      {
        "day": 2,
        "title": "Islak-Islak ve Islak-Kuru Farkı",
        "goal": "İki temel suluboya tekniğini ayırmak",
        "duration_minutes": 25,
        "activity": "Yan yana iki kare çiz; birinde ıslak zemine boya damlat, diğerinde kuru kâğıda keskin kenarlı şekiller yap."
      },
      {
        "day": 3,
        "title": "Üç Ana Renkten Palet",
        "goal": "Tüp/tablet karışımlarıyla temiz renkler üretmek",
        "duration_minutes": 25,
        "activity": "Sadece sarı, kırmızı ve mavi kullanarak 12'li bir renk çarkı oluştur."
      },
      {
        "day": 4,
        "title": "Saydam Katmanlama",
        "goal": "Alttaki rengi bozmadan üstüne katman çıkmak",
        "duration_minutes": 25,
        "activity": "Üst üste binen üç basit yaprak veya geometrik şekli kurutarak katmanla."
      },
      {
        "day": 5,
        "title": "Beyaz Alanı Koruma",
        "goal": "Işık yansımalarını boyasız bırakmak",
        "duration_minutes": 30,
        "activity": "Cam bir şişe veya parlak bir kirazı beyaz ışık noktalarını boş bırakarak boya."
      },
      {
        "day": 6,
        "title": "Mini Doğa Eskizi",
        "goal": "Gövde ve yaprak dokularını hızlıca yakalamak",
        "duration_minutes": 30,
        "activity": "Saksıdaki bir bitkiyi gevşek fırça darbeleriyle 2 katmanda tamamla."
      },
      {
        "day": 7,
        "title": "Haftalık Kartpostal Serisi",
        "goal": "Öğrenilen teknikleri küçük bir manzarada birleştirmek",
        "duration_minutes": 35,
        "activity": "Gökyüzü, uzak tepeler ve ön plan ağacı içeren küçük bir manzara kartpostalı yap."
      }
    ],
    "learning_resources": [
      {
        "title": "Suluboya başlangıç teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=suluboya%20baslangic%20teknikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Watercolor painting basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=watercolor%20painting%20for%20beginners%20techniques",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ucuz fotokopi veya ince defter kâğıdı kullanıp tekniğin çalışmadığını sanmak.",
      "Alt katman tam kurumadan yeni boya sürüp lekelenme (cauliflower) yaratmak.",
      "Kurumaya başlamış bir boya katmanını sürekli fırçayla düzeltmeye çalışıp kâğıdı yolmak."
    ],
    "quit_reasons": [
      {
        "reason": "Boyanın kontrolsüzce yayılıp istenmeyen izler bırakması.",
        "solution": "Kâğıt üzerindeki su parlaklığını gözlemle; parlaklık matlaşınca ikinci katmanı bekle."
      },
      {
        "reason": "Renklerin kuruduktan sonra beklenenden çok soluk görünmesi.",
        "solution": "Suluboya kururken yaklaşık yüzde 20 açılır; paletinde biraz daha yoğun pigment hazırla."
      },
      {
        "reason": "Her seferinde masa hazırlama ve kurutma bekleme zahmeti.",
        "solution": "A5 boyutunda küçük bloklarla çalış; 10 dakikada biten mini etütler motivasyonu canlı tutar."
      }
    ]
  },
  "karikatur": {
    "shortDescription": "Bir karakterin veya durumun en belirgin özelliğini abartarak tek karede güçlü bir mizah ya da duygu anlatabilirsin. Çizim becerisinden çok gözlem, fikir bulma ve sadeleştirme sanatına dayanır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.75,
      "mental_focus": 0.7,
      "creativity": 0.95,
      "physical_movement": 0.1,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 70,
      "starter_kit": [
        {
          "item": "Siyah fineliner çini kalemi (0.3 mm ve 0.5 mm)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Temiz ve net dış hatlar için iki farklı kalınlık yeterlidir."
        },
        {
          "item": "HB kurşun kalem ve yumuşak silgi",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Mürekkep öncesi hızlı eskizleri kurmak için gerekli."
        },
        {
          "item": "A4 düz çizgisiz eskiz defteri",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Pürüzsüz yüzey fineliner ucunu aşındırmaz."
        },
        {
          "item": "Gri tonlu fırça uçlu keçeli kalem (marker)",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Karakterlere hızlıca derinlik ve gölge katmanı ekler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Abartılı İfade ve Tek Karelik Günlük Esprisi",
      "duration_minutes": 15,
      "materials_needed": "Kurşun kalem, siyah fineliner, silgi, düz kâğıt",
      "home_alternative": "Tükenmez kalem ve herhangi bir not defteriyle hemen başlayabilirsin.",
      "steps": [
        "Kahve dökmek ya da alarmı ertelemek gibi komik bir sabah anı seç.",
        "Kurşun kalemle büyük kafalı, küçük gövdeli bir karakter taslağı çiz; gözleri normalden iki kat büyük yap.",
        "Karakterin eline abartılı boyutta bir kahve kupası veya çalar saat yerleştir.",
        "Taslağın üstünden siyah fineliner ile kesin ve kalın hatlar geç.",
        "Mürekkep kuruyunca kurşun kalem izlerini sil ve tek satırlık kısa bir konuşma balonu ekle."
      ],
      "success_criterion": "Çizime bakan birinin karakterin duygusunu ve espriyi ilk iki saniyede anlaması.",
      "expected_outcome": "Kendine özgü bir karakterin yer aldığı temiz hatlı tek kare karikatür.",
      "safety_note": "Herhangi bir fiziksel risk yok; fineliner kalemlerin kapağını açık bırakma ki uçları kurumasın."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duygu Yüzleri",
        "goal": "Kaş, göz ve ağız açısıyla duygu vermek",
        "duration_minutes": 15,
        "activity": "Basit daireler içine şaşkın, şüpheci, yorgun, coşkulu ve uykulu 6 yüz çiz."
      },
      {
        "day": 2,
        "title": "Aksiyon Çizgisiyle Vücut",
        "goal": "Karakterlere hareket ve ağırlık kazandırmak",
        "duration_minutes": 15,
        "activity": "Koşan, oturan, ağır kutu taşıyan ve kayan 5 çöp adam figürüne basit hacim giydir."
      },
      {
        "day": 3,
        "title": "Oran Abartısı",
        "goal": "Benzerlik ve mizah için öne çıkan özelliği büyütmek",
        "duration_minutes": 20,
        "activity": "Bir arkadaşını ya da ünlüyü en belirgin özelliğini (gözlük, saç, burun) abartarak çiz."
      },
      {
        "day": 4,
        "title": "Nesneleri Konuşturma",
        "goal": "Cansız varlıklar üzerinden görsel espri kurmak",
        "duration_minutes": 20,
        "activity": "Kendi aralarında dertleşen iki mutfak eşyası (örneğin çaydanlık ve kupa) tasarla."
      },
      {
        "day": 5,
        "title": "Sözsüz Karikatür",
        "goal": "Metin olmadan sadece görselle hikâye anlatmak",
        "duration_minutes": 20,
        "activity": "Yazısız, tek karede net bir sürpriz anlatan sahne çiz."
      },
      {
        "day": 6,
        "title": "Çinileme ve Kalın-İnce Çizgi",
        "goal": "Çizgi ağırlığıyla derinlik katmak",
        "duration_minutes": 15,
        "activity": "Ön plandaki figürü kalın, arka plan eşyalarını ince uçlu kalemle temizle."
      },
      {
        "day": 7,
        "title": "Üç Karelik Mini Şerit",
        "goal": "Giriş, gelişme ve vurucu son (punchline) kurmak",
        "duration_minutes": 20,
        "activity": "Hafta içi not aldığın bir fikri 3 panellik mini karikatür şeridine dönüştür."
      }
    ],
    "learning_resources": [
      {
        "title": "Karikatür çizimi başlangıç rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=karikat%C3%BCr%20%C3%A7izimi%20nas%C4%B1l%20yap%C4%B1l%C4%B1r%20baslangic",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Cartooning and character exaggeration basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=cartooning%20character%20design%20exaggeration%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Esprinin altını fazla uzun metinle boğup görselin gücünü zayıflatmak.",
      "Gerçekçi anatomi çizmeye çalışırken karikatürün sade ve akıcı ritmini kaybetmek.",
      "Sayfada nefes alacak boşluk bırakmadan her köşeyi gereksiz detayla doldurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Her çizimde mutlaka komik bir espri bulma baskısı hissetmek.",
        "solution": "Bazı günler sadece komik yüz ifadeleri veya garip hayvanlar çiz; fikir defteri ayrı yürüsün."
      },
      {
        "reason": "Kendi çizgi tarzının başka karikatüristlere benzememesinden çekinmek.",
        "solution": "Tarz zamanla tekrar ederek oluşur; başlangıçta sevdiğin çizerlerden kopya etüdü yapmaktan çekinme."
      },
      {
        "reason": "Çini kaleminin kurşun kalem kadar esnek gelmemesi.",
        "solution": "Önce kurşun kalemle kaba formu mutlaka kur, fineliner'ı sadece netleştirmek için kullan."
      }
    ]
  },
  "yagli-boya": {
    "shortDescription": "Yavaş kuruyan zengin pigmentlerle günlerce üzerinde çalışabileceğin derinlikli ve dokulu tablolar üretebilirsin. Sabır gerektiren ama fırça darbelerinin canlılığını yıllarca koruyan klasik bir resim disiplinidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.9,
      "physical_movement": 0.25,
      "discovery_curation": 0.3,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Temel 6–8 renk yağlı boya seti (37 ml veya 60 ml tüpler)",
          "is_mandatory": true,
          "approx_cost": 780,
          "note": "Titanyum beyazı mutlaka büyük tüp al; en hızlı biten renktir."
        },
        {
          "item": "Astarlı kasnaklı tuval (30x40 cm, 2 adet)",
          "is_mandatory": true,
          "approx_cost": 340,
          "note": "Başlangıçta küçük boyutlar bitirme motivasyonunu artırır."
        },
        {
          "item": "Domuz kılı ve sentetik karışık fırça seti + spatula",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Düz kesik ve kedi dili fırçalar yağlı boyada güçlü doku verir."
        },
        {
          "item": "Kokusuz terebentin / medyum ve kapaklı cam kavanoz",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Kokusuz inceltici ev ortamında baş ağrısını önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Oturumluk Monokrom (Grisaille) Elma Etüdü",
      "duration_minutes": 30,
      "materials_needed": "25x35 cm tuval bezi/tuval, yanık umber ve titanyum beyazı boya, iki fırça, kağıt havlu, kokusuz inceltici",
      "home_alternative": "Tuvalin yoksa gesso sürülmüş kalın mukavva veya yağlı boya kâğıdı defteriyle de çalışabilirsin.",
      "steps": [
        "Çalışma alanının penceresini arala ve masanın üzerine eski bir gazete veya muşamba ser.",
        "Az miktarda incelticiyle incelttiğin kahverengi boyayla tuvalin tamamına ince, sıcak bir zemin tonu geç.",
        "Fırça ucuyla elmanın sınırlarını ve düşen gölgesini belirle.",
        "Koyu gölge alanlarını saf kahverengiyle doldur, aydınlık kısımları temiz bezle silerek zemini aç.",
        "Titanyum beyazı katarak elde ettiğin açık tonları sadece en parlak yüzeylere kalın fırça darbesiyle bırak."
      ],
      "success_criterion": "Sadece iki renk kullanarak elmaya üç boyutlu ağırlık ve parlak bir ışık noktası kazandırmak.",
      "expected_outcome": "Klasik yağlı boya tekniğinin temelini oluşturan tek tonlu bir etüt çalışması.",
      "safety_note": "Çalıştığın odayı mutlaka havalandır ve solvent/keten yağı bulaşmış bezleri kapalı metal veya su dolu bir kapta bekletmeden çöpe at."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Atölye Köşesi ve Palet Düzeni",
        "goal": "Güvenli çalışma alanı ve renk dizilimi kurmak",
        "duration_minutes": 30,
        "activity": "Masanı koru, boyaları sıcaktan soğuğa sırayla palete diz ve temizlik düzenini test et."
      },
      {
        "day": 2,
        "title": "Monokrom Ton Merdiveni",
        "goal": "Sadece iki boyayla 5 değer elde etmek",
        "duration_minutes": 35,
        "activity": "Tuval kâğıdına en koyudan beyaza beş eşit ton basamağı boya."
      },
      {
        "day": 3,
        "title": "Spatula ile Renk Karışımı",
        "goal": "Fırçayı kirletmeden temiz renk tonları hazırlamak",
        "duration_minutes": 30,
        "activity": "Üç ana renkten spatulayla ara renkler ve gri tonlar karıştır."
      },
      {
        "day": 4,
        "title": "İnce İlk Katman (Imprimatura)",
        "goal": "Kaba renk bloklarını hızlıca yerleştirmek",
        "duration_minutes": 40,
        "activity": "Basit bir vazo ve meyve kompozisyonunun büyük renk lekelerini ince katmanla kur."
      },
      {
        "day": 5,
        "title": "Islak Üzerine Islak Dokular",
        "goal": "Kalın boya (impasto) ve yumuşak kenarları denemek",
        "duration_minutes": 40,
        "activity": "Kurumamış boya üzerinde geçişleri yumuşat, parlak noktalara kalın boya bırak."
      },
      {
        "day": 6,
        "title": "Fırça Bakımı ve Detay Dokunuşu",
        "goal": "İnce detayları ve kenar keskinliğini eklemek",
        "duration_minutes": 35,
        "activity": "Ön plandaki kenarları netleştir, ardından fırçaları sabunlu ılık suyla özenle temizle."
      },
      {
        "day": 7,
        "title": "Alla Prima Mini Peyzaj",
        "goal": "Tek oturumda küçük bir manzara bitirmek",
        "duration_minutes": 45,
        "activity": "20x20 cm küçük bir tuvale tek seferde gökyüzü, tepe ve su yansıması çalış."
      }
    ],
    "learning_resources": [
      {
        "title": "Yağlı boya başlangıç rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=ya%C4%9Fl%C4%B1%20boya%20baslangic%20teknikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Oil painting for beginners setup and tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=oil%20painting%20for%20beginners%20basics",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Fırça temizlemeden beyaz boyaya daldırıp tüm açık tonları kirletmek.",
      "Alt katmanı fazla yağlı yapıp üst katman kururken tablonun çatlamasına yol açmak.",
      "Fırçaları sadece solventte bırakıp sabunla yıkamadığın için kılların sertleşip bozulması."
    ],
    "quit_reasons": [
      {
        "reason": "Kuruma süresinin çok uzun olması ve evde ıslak tuvalleri saklayacak yer bulamamak.",
        "solution": "Hızlı kurutan alkid medyum kullan ve 20x30 cm gibi kompakt boyutlarla başla."
      },
      {
        "reason": "Resim sonrası fırça ve palet temizliğinin gözde büyümesi.",
        "solution": "Tek kullanımlık yağlı palet kâğıdı kullan ve fırça sayısını her seansta 2–3 taneyle sınırla."
      },
      {
        "reason": "Terebentin kokusunun evde rahatsızlık vermesi.",
        "solution": "Solvent kullanmadan sadece ceviz/keten yağı ve bebek yağıyla fırça temizleme yöntemine geç."
      }
    ]
  },
  "pastel-boya": {
    "shortDescription": "Fırça ya da suya ihtiyaç duymadan saf pigment çubuklarını doğrudan kâğıda sürerek kadifemsi ve canlı renk geçişleri elde edebilirsin. Çizim ile boyama arasında köprü kuran çok dokunsal bir tekniktir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.7,
      "creativity": 0.85,
      "physical_movement": 0.2,
      "discovery_curation": 0.3,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 140,
      "starter_kit": [
        {
          "item": "24'lü yumuşak toz pastel (soft pastel) veya yağlı pastel seti",
          "is_mandatory": true,
          "approx_cost": 310,
          "note": "Yumuşak toz pastel kolay kaynaşır; yağlı pastel ise toz çıkarmaz."
        },
        {
          "item": "Dokulu renkli pastel kâğıdı bloğu (160+ gr)",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Gri veya bej gibi orta tonlu dokulu kâğıt renkleri anında patlatır."
        },
        {
          "item": "Fiksatif (sabitleyici sprey)",
          "is_mandatory": false,
          "approx_cost": 160,
          "note": "Toz pastel çalışmalarının dağılmasını önlemek için balkonda sıkılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kadife Dokulu Gökyüzü ve Bulut Etüdü",
      "duration_minutes": 20,
      "materials_needed": "24'lü pastel seti, dokulu kâğıt, ıslak mendil (el temizliği için)",
      "home_alternative": "Evde eski bir kutu kuru pastel veya yağlı okul pasteli ve kalın kraft kese kâğıdı bile harika sonuç verir.",
      "steps": [
        "Pastel çubuğunu yan yatırarak kâğıdın üst kısmına mavi, orta kısmına pembe-turuncu sür.",
        "İki rengin birleşim yerini tek parmağınla yatay hareketlerle nazikçe kaynaştır.",
        "Kâğıt üzerindeki fazla tozu masanın yanındaki çöp kâğıdının üzerine hafifçe silkele.",
        "Beyaz ve açık sarı pasteli bastırarak kabarık bulut kenarlarını keskin şekilde ekle.",
        "Alt kısma koyu mor veya lacivertle sade bir tepe hattı çekip çalışmayı bitir."
      ],
      "success_criterion": "Gökyüzü geçişinin yumuşak, bulut ışıklarının ise canlı ve dokulu görünmesi.",
      "expected_outcome": "Renklerin doğrudan karışım gücünü gösteren canlı bir gökyüzü kartı.",
      "safety_note": "Toz pastel kullanıyorsan biriken pigment tozunu üfleme; solumamak için kağıdı eğerek silkele ve bitince ellerini yıka."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Doku ve Bastırma Basıncı",
        "goal": "Pastelin ucuyla ve yan yüzeyiyle farklı izler bırakmak",
        "duration_minutes": 15,
        "activity": "Yan sürüş, noktalama ve çapraz tarama ile bir doku sayfası oluştur."
      },
      {
        "day": 2,
        "title": "Optik Karışım",
        "goal": "Parmağa güvenmeden renkleri yan yana titreştirmek",
        "duration_minutes": 20,
        "activity": "Sarı ve mavi çizgileri ezmeden üst üste tarayarak canlı yeşil etkisi elde et."
      },
      {
        "day": 3,
        "title": "Renkli Kâğıt Avantajı",
        "goal": "Kâğıdın kendi rengini orta ton olarak kullanmak",
        "duration_minutes": 20,
        "activity": "Koyu veya bej kâğıda sadece siyah ve beyaz pastelle bir fincan çiz."
      },
      {
        "day": 4,
        "title": "Canlı Meyve Etüdü",
        "goal": "Gölgede soğuk, ışıkta sıcak renkler kullanmak",
        "duration_minutes": 20,
        "activity": "Bir mandalina veya elmayı siyah kullanmadan mor-mavi gölgelerle boya."
      },
      {
        "day": 5,
        "title": "Yağlı Pastel Kazıma Tekniği",
        "goal": "Alt katmanı ortaya çıkararak doku üretmek",
        "duration_minutes": 20,
        "activity": "Açık rengin üstünü koyuyla kapatıp kürdanla yaprak veya çim detayları kazı."
      },
      {
        "day": 6,
        "title": "Su Yansıması Çalışması",
        "goal": "Dikey ve yatay sürüşlerle su hareketi vermek",
        "duration_minutes": 20,
        "activity": "Gün batımı renklerini su yüzeyinde kırık yatay çizgilerle yansıt."
      },
      {
        "day": 7,
        "title": "Haftalık Manzara Posteri",
        "goal": "Katmanlama sırasını baştan sona uygulamak",
        "duration_minutes": 25,
        "activity": "Ön planda çiçekli bir çayır ve uzakta tepeler içeren sıcak bir manzara tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Toz pastel ve yağlı pastel başlangıç (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pastel%20boya%20teknikleri%20baslangic",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Soft pastel painting for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=soft%20pastel%20painting%20beginners%20tips",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her alanı parmakla aşırı ovalayıp pastelin doğal canlı dokusunu çamura çevirmek.",
      "Gölgelerde doğrudan saf siyah kullanıp renkleri matlaştırmak.",
      "Pürüzsüz resim kâğıdı kullanıp birkaç darbeden sonra kâğıdın boya tutmamasından şikâyet etmek."
    ],
    "quit_reasons": [
      {
        "reason": "Ellerin ve masanın sürekli renk tozuna bulanması.",
        "solution": "Toz yerine yağlı pastel (oil pastel) dene ya da yanında nemli bir bez bulundur."
      },
      {
        "reason": "İnce detayları küt pastel çubuğuyla çizmekte zorlanmak.",
        "solution": "Pastel çubuklarının köşesini kullan veya sadece keskin hatlar için 1-2 adet pastel kalem ekle."
      },
      {
        "reason": "Bitmiş resimlerin kolayca silinip bozulması.",
        "solution": "Çalışmaları camlı çerçeveye koy ya da aralarına pelür kâğıdı yerleştirip dosya içinde düz sakla."
      }
    ]
  },
  "cini-murekkebiyle-cizim": {
    "shortDescription": "Silinemeyen siyah mürekkebin keskin kararlılığıyla hem net taramalar hem de suyla açılan dramatik lavi tonları üretebilirsin. Her çizgiye niyet ve cesaret kazandıran etkileyici bir tekniktir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.9,
      "creativity": 0.85,
      "physical_movement": 0.1,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Siyah çini mürekkebi şişesi (30–50 ml, suya dayanıklı)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Sulandırma yapacaksan mürekkebin kurumadan dağılabilir olmasına dikkat et."
        },
        {
          "item": "Divit sapı ve tarama ucu + sentetik ince fırça",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Divit ucu basınca göre kalınlaşan dinamik çizgiler verir."
        },
        {
          "item": "Kalın pürüzsüz kâğıt veya bristol blok (200+ gr)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Mürekkebin kâğıtta tüy gibi dağılmasını (bleeding) engeller."
        },
        {
          "item": "Küçük porselen karıştırma tabağı (palet)",
          "is_mandatory": false,
          "approx_cost": 60,
          "note": "Mürekkebi suyla seyreltip gri tonlar hazırlamak için idealdir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Lavi ve Çizgi Birleşimiyle Eski Fener Çizimi",
      "duration_minutes": 20,
      "materials_needed": "Çini mürekkebi, ince fırça veya divit, su kabı, 200 gr kâğıt",
      "home_alternative": "Şişe mürekkebin yoksa siyah su bazlı keçeli kalem ve ıslak kulak çubuğu/fırça ile lavi etkisini deneyebilirsin.",
      "steps": [
        "Küçük bir tabakta 1 damla mürekkebi 5 damla suyla karıştırarak açık gri lavi hazırla.",
        "Kurşun kalem olmadan fırçayla silik gri tonu kullanarak eski bir sokak fenerinin temel gövdesini boya.",
        "Zemin kuruyunca koyu mürekkeple fenerin çerçevesini, zincirini ve keskin gölgelerini çiz.",
        "Kalan koyu gölgelere paralel tarama çizgileri ekleyerek kontrastı yükselt.",
        "Fırça ucunu kurulayarak en koyu siyah alanların yanındaki küçük beyaz boşlukları vurgula."
      ],
      "success_criterion": "Gri sulandırma lekeleri ile keskin siyah çizgilerin birbirini tamamlaması.",
      "expected_outcome": "Yüksek kontrastlı, illüstrasyon dergilerinden çıkmış gibi duran monokrom fener çalışması.",
      "safety_note": "Çini mürekkebi kıyafetten kolay çıkmaz; çalışma sırasında koyu renk veya önlük giymen iyi olur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Çizgi Kalınlığı ve Ritim",
        "goal": "Divit veya fırça basıncını kontrol etmek",
        "duration_minutes": 20,
        "activity": "Bir sayfaya inceden kalına doğru değişen paralel dalgalar ve düz çizgiler çek."
      },
      {
        "day": 2,
        "title": "Tarama ve Noktalama (Stippling)",
        "goal": "Sadece siyah çizgiyle gri ton yanılsaması yaratmak",
        "duration_minutes": 25,
        "activity": "Üç kutucuğu paralel tarama, çapraz tarama ve noktalama ile açıktan koyuya doldur."
      },
      {
        "day": 3,
        "title": "Mürekkep Lavisi (Ink Wash)",
        "goal": "Suyla farklı gri değerler üretmek",
        "duration_minutes": 25,
        "activity": "Üç farklı seyreltme oranıyla sisli dağ katmanları boya."
      },
      {
        "day": 4,
        "title": "Ağaç Gövdesi ve Kabuk Dokusu",
        "goal": "Doğal pürüzleri taramayla aktarmak",
        "duration_minutes": 25,
        "activity": "Yaşlı bir ağaç gövdesini kıvrımlı kontur taramalarıyla çiz."
      },
      {
        "day": 5,
        "title": "Yüksek Kontrastlı Nesne",
        "goal": "Işık ve gölgeyi sadece siyah-beyaza indirgemek (Notan)",
        "duration_minutes": 25,
        "activity": "Pencere önündeki bir bardağı sadece saf siyah ve beyaz alanlar kullanarak etüt et."
      },
      {
        "day": 6,
        "title": "Lavi Üzerine Divit",
        "goal": "Fırça lekeleriyle çizgiyi harmanlamak",
        "duration_minutes": 30,
        "activity": "Önce gri laviyle bir kedi silueti boya, kuruyunca tüyleri ve gözleri ince uçla işle."
      },
      {
        "day": 7,
        "title": "Haftalık Kitap Ayracı İllüstrasyonu",
        "goal": "Temiz, sergilenebilir bir eser tamamlamak",
        "duration_minutes": 30,
        "activity": "Dikey bir kart şeridine botanik veya mimari bir sahneyi lavi + tarama tekniğiyle bitir."
      }
    ],
    "learning_resources": [
      {
        "title": "Çini mürekkebi tarama ve lavi teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=%C3%A7ini%20m%C3%BCrekkebi%20%C3%A7izim%20teknikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Pen and ink drawing hatching and wash (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pen%20and%20ink%20drawing%20hatching%20wash%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Mürekkep tamamen kurumadan elini kâğıda sürüp çizimi dağıtmak.",
      "Divit ucunu kurutmadan veya yıkamadan bırakıp ucun paslanmasına ve tıkanmasına sebep olmak.",
      "Her alanı aynı yoğunlukta tarayıp odak noktasını kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Yanlış bir çizgiden sonra tüm emeğin çöpe gittiğini düşünüp gerilmek.",
        "solution": "İlk aşamada çok silik 2H kurşun kalem rehberi kullan, elin alıştıkça doğrudan mürekkebe geç."
      },
      {
        "reason": "Mürekkep şişesi ve fırça yıkama sürecinin dağınık gelmesi.",
        "solution": "Masa başında uğraşmak istemediğin günler su doldurulabilen fırça kalem (water brush) ve fineliner kullan."
      },
      {
        "reason": "Tarama çizgilerinin dağınık ve titrek görünmesi.",
        "solution": "Her seans öncesi 2 dakika boş sayfada paralel düz çizgi ısınması yap."
      }
    ]
  },
  "sehir-eskizciligi": {
    "shortDescription": "Küçük bir defterle sokağa çıkıp kafeleri, tarihi binaları ve yürüyen insanları yerinde, anlık olarak resmedebilirsin. Bulunduğun şehre turist gözüyle bakmanı sağlayan özgür bir görsel günlük tutma biçimidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.8,
      "mental_focus": 0.75,
      "creativity": 0.85,
      "physical_movement": 0.45,
      "discovery_curation": 0.8,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "A5 sert kapaklı dikişli suluboya/eskiz defteri (200 gr)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Elinde tutarken bükülmemesi için sert kapak sokakta çok işe yarar."
        },
        {
          "item": "Suya dayanıklı siyah fineliner (0.3 mm)",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Üstüne suluboya geçerken mürekkebin dağılmaması için waterproof olmalı."
        },
        {
          "item": "Cep tipi mini suluboya seti ve su hazneli fırça (water brush)",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Ayrı su kabı taşımadan parkta ya da kafede kolayca renklendirme sağlar."
        },
        {
          "item": "Kağıt kıskacı (binder clip)",
          "is_mandatory": false,
          "approx_cost": 30,
          "note": "Rüzgârlı havada defter sayfalarının kapanmasını engeller."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kafe Masasından Sokak Köşesi Hızlı Eskizi",
      "duration_minutes": 20,
      "materials_needed": "A5 defter, suya dayanıklı kalem, mini suluboya veya renkli kalem",
      "home_alternative": "Dışarı çıkamıyorsan balkonundan veya camından görünen sokak lambası ve komşu çatıyı çizebilirsin.",
      "steps": [
        "Defterinin sayfasına göz hizanı temsil eden çok hafif yatay bir çizgi düşün.",
        "Karşındaki dükkân tabelası veya bina köşesinin ana dikey hatlarını suya dayanıklı kalemle çiz.",
        "Tüm tuğlaları ve camları saymak yerine sadece birkaç pencere ritmini ve tenteyi işaretle.",
        "Sokaktan geçen bir yayanın gölgesini ön plana ekleyerek ölçek duygusu yarat.",
        "Su hazneli fırçayla sadece tenteye, gölge alanlara ve gökyüzüne hızlıca iki renk dokundur."
      ],
      "success_criterion": "Yer ve zaman hissini veren, bitmiş hissi uyandıran 20 dakikalık canlı bir sayfa.",
      "expected_outcome": "Tarih ve semt adı not düşülmüş ilk şehir günlüğü sayfan.",
      "safety_note": "Açık havada çizerken yaya/bisiklet yolunu kapatmadığından emin ol ve güneş altında şapka/su bulundur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Pencereden Görülen Çatılar",
        "goal": "Ev konforunda dış mekân oranlarını yakalamak",
        "duration_minutes": 20,
        "activity": "Camdan görünen binaların sadece siluetlerini ve baca detaylarını çiz."
      },
      {
        "day": 2,
        "title": "Kafede Masaüstü Eskizi",
        "goal": "Kalabalık içinde rahat çizim yapmaya alışmak",
        "duration_minutes": 25,
        "activity": "Bir kafede kahve fincanını ve arka plandaki bar tezgâhını hızlıca resmet."
      },
      {
        "day": 3,
        "title": "Tek Bina Cephesi",
        "goal": "Mimari ritmi detayda boğulmadan özetlemek",
        "duration_minutes": 30,
        "activity": "Sevdiğin bir apartman girişini veya tarihi kapıyı çizip gölge düşür."
      },
      {
        "day": 4,
        "title": "Hızlı İnsan Siluetleri",
        "goal": "Hareketli figürleri 30 saniyede yakalamak",
        "duration_minutes": 20,
        "activity": "Bir bankta oturup yürüyen ya da bekleyen 10 kişinin küçük eskizlerini tek sayfaya topla."
      },
      {
        "day": 5,
        "title": "Ulaşım ve Araçlar",
        "goal": "Tramvay, vapur veya park etmiş bisikletleri çizmek",
        "duration_minutes": 25,
        "activity": "Durakta beklerken veya bir kaldırım kenarından park halindeki bir aracı/bisikleti çalış."
      },
      {
        "day": 6,
        "title": "Sokak Köşesi ve Perspektif",
        "goal": "İki sokağın kesiştiği derinliği kurmak",
        "duration_minutes": 30,
        "activity": "Sokak lambası ve kaldırım çizgilerini kaçış noktasına yönlendirerek küçük bir köşe çiz."
      },
      {
        "day": 7,
        "title": "Renkli Hafta Sonu Turu",
        "goal": "Yazı, renk ve çizgiyi tam bir günlük sayfasında birleştirmek",
        "duration_minutes": 35,
        "activity": "Bir pazar yerini ya da meydanı çiz; kenarına mekanın adını ve o an duyduğun sesleri not et."
      }
    ],
    "learning_resources": [
      {
        "title": "Şehir eskizciliği ve urban sketching rehberi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=urban%20sketching%20t%C3%BCrk%C3%A7e%20%C5%9Fehir%20eskiz",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Urban sketching for beginners tips (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=urban%20sketching%20for%20beginners%20perspective%20watercolor",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Mimari çizimdeki her bir tuğlayı veya pencere pervazını kusursuz cetvelle çizmeye çalışıp anı kaçırmak.",
      "Defter çantasını fazla büyük ve ağır kurup dışarıda hiç çıkarmamak.",
      "Önce detaylardan başlayıp ana bina kütlesinin sayfadan taşmasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Binaların yamuk görünmesinden dolayı çizimleri beğenmemek.",
        "solution": "Şehir eskizciliğinde hafif yamukluk karaktere dahildir; yine de dikey çizgileri defterin yan kenarına paralel tutmaya çalış."
      },
      {
        "reason": "Yalnız dışarı çıkıp oturacak motivasyonu bulamamak.",
        "solution": "Şehrindeki yerel Urban Sketchers buluşmalarını takip edip ayda bir grupla çiz."
      },
      {
        "reason": "Hava şartları veya zaman darlığı yüzünden yarım kalmak.",
        "solution": "Sadece 10 dakikalık siyah-beyaz tükenmez kalem eskizleri de tam sayfa sayılır; kural koyma."
      }
    ]
  },
  "cizgi-roman-cizerligi": {
    "shortDescription": "Paneller, kamera açıları ve diyalog balonlarını bir araya getirerek kendi kafandaki hikâyeleri görsel bir sinemaya dönüştürebilirsin. Yazarlık, yönetmenlik ve çizimi tek masada buluşturan kapsamlı bir anlatım sanatıdır.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.9,
      "creativity": 0.95,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0.15,
      "relaxation": 0.55,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "200 gr A4 bristol veya çizgi roman kâğıdı bloğu",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Pürüzsüz yüzey hem fineliner hem tarama uçlarıyla temiz çizgi verir."
        },
        {
          "item": "Mavi eskiz kalemi (non-photo blue) + 0.5 uçlu kalem",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Mavi kalemle kaba taslak çizip üstünü siyahla geçmek temizliği artırır."
        },
        {
          "item": "Siyah fineliner seti (0.1, 0.3, 0.8 mm) ve fırça kalem",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Farklı kalınlıklar panel çerçevesi ile karakter konturunu ayırır."
        },
        {
          "item": "30 cm şeffaf cetvel",
          "is_mandatory": false,
          "approx_cost": 45,
          "note": "Panel kutularını ve perspektif çizgilerini eşit aralıklarla bölmek için yararlı."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 Panellik Sessiz Gerilim veya Komedi Sahnesi",
      "duration_minutes": 25,
      "materials_needed": "A4 kâğıt, kurşun kalem, siyah kalem, silgi, cetvel",
      "home_alternative": "Kareli defter sayfasına tükenmez kalemle 4 eşit kutu çizerek storyboard provası yapabilirsin.",
      "steps": [
        "Sayfayı cetvelle 4 eşit dikdörtgen panele böl ve aralarında yarım santim beyaz boşluk bırak.",
        "1. panelde geniş açıyla odayı ve karakteri göster (kuruluş planı).",
        "2. panelde yakın çekimle elindeki gizemli nesneyi veya kapı kolunu çiz.",
        "3. panelde karakterin yüzündeki ani tepkiyi (şaşkınlık veya korku) odakla.",
        "4. panelde tepeden veya ters açıdan sürpriz sonucu gösterip siyah kalemle netleştir."
      ],
      "success_criterion": "Tek bir kelime diyalog bile olmadan olay akışının 4 karede net anlaşılması.",
      "expected_outcome": "Sinematografik kamera açıları değişen tek sayfalık mini çizgi roman.",
      "safety_note": "Uzun çizim seanslarında 30 dakikada bir bileğini ve boynunu esnet."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tek Cümlelik Senaryo ve Karakter",
        "goal": "Kısa hikâye fikrini ve ana karakter siluetini belirlemek",
        "duration_minutes": 35,
        "activity": "Başlangıcı ve sonu belli 1 sayfalık bir öykü yaz, başrolün 3 farklı ifadesini çiz."
      },
      {
        "day": 2,
        "title": "Thumbnail (Küçük Eskiz) Sayfa Planı",
        "goal": "Büyük sayfaya geçmeden akışı ve kamera açılarını test etmek",
        "duration_minutes": 35,
        "activity": "Avuç içi kadar küçük kutularda sayfanın 3 farklı panel düzeni alternatifini dene."
      },
      {
        "day": 3,
        "title": "Konuşma Balonu ve Metin Yerleşimi",
        "goal": "Yazının okunaklı ve nefes alan şekilde yerleşmesini sağlamak",
        "duration_minutes": 35,
        "activity": "Kaba kurşun kalem sayfasına önce diyalogları yazıp balon sınırlarını belirle."
      },
      {
        "day": 4,
        "title": "Karakter ve Mekân Kurşun Kalemi",
        "goal": "Panellerde tutarlı karakter ve perspektif kurmak",
        "duration_minutes": 50,
        "activity": "Seçtiğin thumbnail düzenini tam A4 boyutuna kurşun kalemle detaylı çiz."
      },
      {
        "day": 5,
        "title": "Çinileme (Inking)",
        "goal": "Ön planı arka plandan çizgi kalınlığıyla ayırmak",
        "duration_minutes": 50,
        "activity": "Karakterleri 0.5 mm, arka planları 0.1 mm kalemle çinile; koyu gölge alanlarını fırça kalemle doldur."
      },
      {
        "day": 6,
        "title": "Efekt Yazıları ve Gölgelendirme",
        "goal": "Ses efektleriyle (SFX) sahneye enerji katmak",
        "duration_minutes": 40,
        "activity": "Bir kapı gıcırtısı ya da ayak sesi için sahneyle bütünleşen elle çizilmiş ses efekti ve gri tarama ekle."
      },
      {
        "day": 7,
        "title": "Son Kontrol ve Okuma Testi",
        "goal": "Sayfayı ilk kez gören biri gibi okumak",
        "duration_minutes": 40,
        "activity": "Kurşun kalem izlerini sil, sayfayı bir arkadaşına okut ve akışta takıldığı yeri not et."
      }
    ],
    "learning_resources": [
      {
        "title": "Çizgi roman yapımı ve panel anlatımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=%C3%A7izgi%20roman%20nas%C4%B1l%20yap%C4%B1l%C4%B1r%20panel",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Comic book paneling and storytelling basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=comic%20book%20making%20storytelling%20panel%20layout",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her paneli aynı orta boy kamera açısıyla (göğüs plan) çizip sayfayı tekdüze hale getirmek.",
      "Arka planı tamamen boş bırakıp karakterlerin beyaz boşlukta yüzüyormuş gibi durmasına sebep olmak.",
      "Balonların içine sığmayan uzun paragraflar yazıp karakterin yüzünü kapatmak."
    ],
    "quit_reasons": [
      {
        "reason": "Bir sayfanın saatler sürmesi ve hikâyenin ilerlemediğini hissetmek.",
        "solution": "4 panellik tek sayfalık bağımsız mini çizgi öyküler (zine) üreterek bitirme hazzını sıklaştır."
      },
      {
        "reason": "Mekân ve araba/bina gibi karmaşık arka planları çizmekten korkmak.",
        "solution": "Sadece ilk panelde geniş mekân çiz; diğer panellerde karakter odağını korumak için sade gölge hatları yeterli."
      },
      {
        "reason": "Senaryo ile çizimin aynı anda ağır gelmesi.",
        "solution": "Başlangıçta bilinen kısa bir masalı veya bir fıkrayı çizgi romana uyarlayarak sadece görsel anlatıma odaklan."
      }
    ]
  },
  "botanik-illustrasyon": {
    "shortDescription": "Bitkilerin yaprak damarlarını, taç yaprak kıvrımlarını ve renk geçişlerini bilimsel bir gözle inceleyip kâğıda aktarabilirsin. Doğaya yavaşlayarak bakmayı öğreten son derece incelikli bir çalışma alanıdır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.15,
      "discovery_curation": 0.75,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 140,
      "starter_kit": [
        {
          "item": "24'lü kaliteli kuru boya kalemi seti veya mini suluboya",
          "is_mandatory": true,
          "approx_cost": 360,
          "note": "Katmanlanabilen yumuşak uçlu kuru boyalar ince damarlarda büyük kontrol sağlar."
        },
        {
          "item": "Sıcak baskı (pürüzsüz) 300 gr suluboya/illüstrasyon kâğıdı",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Pürüzsüz yüzey botanik detayların net kalmasını sağlar."
        },
        {
          "item": "HB/2H kurşun kalem ve ince kalemtıraş",
          "is_mandatory": true,
          "approx_cost": 55,
          "note": "İnce eskiz hatları ve kalem ucunu sürekli sivri tutmak için şart."
        },
        {
          "item": "İnce su geçirmez kalem (0.1 mm sepia veya siyah)",
          "is_mandatory": false,
          "approx_cost": 75,
          "note": "Bitki anatomisi notları eklemek ve keskin gölgeleri desteklemek için ideal."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Yaprak Damar ve Renk Geçiş Etüdü",
      "duration_minutes": 25,
      "materials_needed": "Gerçek bir yaprak, pürüzsüz kalın kâğıt, 2H kalem, yeşil/sarı/lacivert/kahverengi kuru boya",
      "home_alternative": "Dışarıda yaprak bulamazsan buzdolabındaki bir ıspanak, fesleğen veya maydanoz yaprağını model alabilirsin.",
      "steps": [
        "Yaprağı beyaz bir kâğıdın üstüne koyup ana omurgasını ve dış sınırını gerçek boyutunda çiz.",
        "Damarların simetrik değil, hafif kaymalı çıktığını gözlemleyip ince çizgilerle yerleştir.",
        "Tüm yaprağa çok hafif baskıyla limon sarısı bir alt katman uygula.",
        "Orta damarın bir yanını ve yaprak kenarlarını yeşil ve az miktarda lacivertle gölgele.",
        "Damar çizgilerinin yanını ince sivri kalemle derinleştirip yaprağa düşen hafif masa gölgesini ekle."
      ],
      "success_criterion": "Yaprağın plastik gibi düz değil, damar çıkıntıları ve renk derinliği olan canlı bir örnek gibi durması.",
      "expected_outcome": "Gözlem gücünü keskinleştiren, doğa defterine yakışan detaylı bir yaprak illüstrasyonu.",
      "safety_note": "Parktan topladığın bilinmeyen bitki ve meyvelerin öz suyuna dokunduktan sonra ellerini yıka, ağzına götürme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Damar Mimarisi Gözlemi",
        "goal": "Bitki geometrisini ve büyüme açısını kavramak",
        "duration_minutes": 20,
        "activity": "Üç farklı yaprak türünün sadece konturunu ve damar akışını 2H kalemle çiz."
      },
      {
        "day": 2,
        "title": "Doğal Yeşil Paleti",
        "goal": "Sıcak ve soğuk yeşil tonlar üretmek",
        "duration_minutes": 25,
        "activity": "Sarı, mavi ve kahverengi karışımlarıyla zeytin, çam ve taze filiz yeşili kartelası hazırla."
      },
      {
        "day": 3,
        "title": "Kıvrımlı Yaprak Hacmi",
        "goal": "Yaprağın ön ve arka yüzünü ton farkıyla göstermek",
        "duration_minutes": 25,
        "activity": "Kenarı bükülmüş bir yaprağı ön yüzü parlak, alt yüzü daha soğuk ve mat tonla boya."
      },
      {
        "day": 4,
        "title": "Tohum, Kozalak veya Soğan",
        "goal": "Tekrarlayan doku ve kabuk desenlerini sabırla işlemek",
        "duration_minutes": 30,
        "activity": "Bir meşe palamudu veya kuru sarımsağı ince tarama ve renk katmanlarıyla çalış."
      },
      {
        "day": 5,
        "title": "Taç Yaprak Şeffaflığı",
        "goal": "İnce çiçek yapraklarındaki narin katmanları göstermek",
        "duration_minutes": 30,
        "activity": "Basit bir papatya veya lale yaprağını bastırmadan katmanlayarak boya."
      },
      {
        "day": 6,
        "title": "Meyve Kesiti Çalışması",
        "goal": "Bitkinin iç yapısını ve parlak dokusunu resmetmek",
        "duration_minutes": 30,
        "activity": "Ortadan ikiye kesilmiş bir limonu veya inciri çekirdek detaylarıyla çiz."
      },
      {
        "day": 7,
        "title": "Mini Herbaryum Sayfası",
        "goal": "Bilimsel illüstrasyon düzeni kurmak",
        "duration_minutes": 35,
        "activity": "Tek bir bitkinin dalını, ayrı bir yaprağını ve yakınlaştırılmış tohum detayını aynı sayfaya yerleştir."
      }
    ],
    "learning_resources": [
      {
        "title": "Botanik illüstrasyon çizim ve boyama (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=botanik%20ill%C3%BCstrasyon%20%C3%A7izim",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Botanical illustration watercolor and colored pencil (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=botanical%20illustration%20beginners%20step%20by%20step",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bitkiye gerçekte bakmak yerine zihindeki 'standart yaprak/çiçek' sembolünü çizmek.",
      "Kuru boya ile en baştan sert bastırıp kâğıdın dişini ezmek ve yeni katmana yer bırakmamak.",
      "Damarları koyu siyah çizgilerle çizip doğal renk geçişini bozmak."
    ],
    "quit_reasons": [
      {
        "reason": "Her detayı çizmeye çalışırken tek bir resmin çok yavaş ilerlemesinden sıkılmak.",
        "solution": "Büyük bir buket yerine tek bir yaprak ya da tek bir zeytin dalı gibi mikro hedefler seç."
      },
      {
        "reason": "Sürekli taze bitki modeli bulamamak.",
        "solution": "Sebze-meyveler, kuru dallar, baharat kabukları ve saksı bitkileri dört mevsim elinin altındadır."
      },
      {
        "reason": "Renk tonunu gerçeğe birebir uyduramama kaygısı.",
        "solution": "Önce ana renk tonu yerine ışık-gölge (ton değeri) doğruluğuna odaklan; değer doğruysa resim inandırıcı olur."
      }
    ]
  },
  "moda-illustrasyonu": {
    "shortDescription": "Uzun ve zarif siluetler üzerinde kumaş dökümlerini, desenleri ve stil fikirlerini akıcı çizgilerle hayata geçirebilirsin. Dikiş bilmene gerek kalmadan kendi koleksiyon hayallerini ve renk kombinasyonlarını tasarlamanı sağlar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.8,
      "mental_focus": 0.7,
      "creativity": 0.95,
      "physical_movement": 0.1,
      "discovery_curation": 0.55,
      "digital_making": 0.1,
      "relaxation": 0.75,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "12'li alkol bazlı veya su bazlı fırça uçlu marker seti",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Fırça uçlu markerlar kumaş akışını ve hızlı taramaları tek darbede gösterir."
        },
        {
          "item": "Marker uyumlu A4 defter (bleedproof veya 160 gr)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Marker mürekkebinin arka sayfaya geçmesini ve dağılmasını engeller."
        },
        {
          "item": "HB kalem ve siyah fineliner (0.2 mm)",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Croquis (temel vücut şablonu) ve dikiş/yaka detayları için gerekli."
        },
        {
          "item": "Beyaz jel kalem",
          "is_mandatory": false,
          "approx_cost": 55,
          "note": "Düğme parıltısı, dantel ve saten ışıltısı eklemekte çok etkilidir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "9 Başlık Stilize Siluet ve Trençkot Kombini",
      "duration_minutes": 20,
      "materials_needed": "Kurşun kalem, siyah kalem, bej/siyah/kırmızı marker veya kuru boya, A4 kâğıt",
      "home_alternative": "Marker yoksa kuru boya kalemleri ve siyah pilot kalemle de aynı şablonu harika renklendirebilirsin.",
      "steps": [
        "Kâğıdın ortasına dikey bir denge çizgisi çek ve 9 eşit aralığa böl (moda figürü standardı).",
        "Omuz eğimi ile kalça eğimini birbirine zıt açılarda (kontrapost) yerleştirip ince silueti kur.",
        "Figürün üzerine geniş yakalı, kuşaklı akıcı bir trençkot ve geniş paça pantolon çiz.",
        "Kumaşın rüzgârda açılan eteğini ve kemer büzgülerini kalın-ince çizgilerle fineliner kullanarak belirginleştir.",
        "Markerla sadece paltonun gölge kıvrımlarına ve kemer detayına renk sürüp siluetin bazı yerlerini beyaz bırak."
      ],
      "success_criterion": "Figürün dengede durması ve kıyafetin vücut üzerinde akıcı bir kumaş hissi vermesi.",
      "expected_outcome": "Dergi eskizi havasında ilk stilize moda figürün.",
      "safety_note": "Alkol bazlı marker kullanıyorsan kapağını sıkıca kapat ve odanı hafifçe havalandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "9 Başlık Croquis Şablonu",
        "goal": "Dengeli ve zarif moda figürü oranı kurmak",
        "duration_minutes": 25,
        "activity": "Düz duran ve bir ayağı önde yürüyen iki temel moda figürü şablonu hazırla."
      },
      {
        "day": 2,
        "title": "El, Ayak ve Baş Özeti",
        "goal": "Detaylarda kaybolmadan şık uçlar çizmek",
        "duration_minutes": 20,
        "activity": "Sadeleştirilmiş el, topuklu/spor ayakkabı ve yüzsüz/minimal saç stilleri çalış."
      },
      {
        "day": 3,
        "title": "Kumaş Kıvrımı ve Döküm",
        "goal": "Ağır kot ile hafif ipek arasındaki farkı göstermek",
        "duration_minutes": 25,
        "activity": "İki etek çiz: biri sert A kesim kumaş, diğeri bol pilili akışkan şifon."
      },
      {
        "day": 4,
        "title": "Dokular: Triko, Ekose ve Deri",
        "goal": "Malzeme hissini az çizgiyle anlatmak",
        "duration_minutes": 25,
        "activity": "Üç kare kutuya örgü kazak dokusu, ekose deseni ve parlak siyah deri yüzeyi çiz."
      },
      {
        "day": 5,
        "title": "Dolaptan Kombin Çizimi",
        "goal": "Gerçek kıyafetleri illüstrasyona çevirmek",
        "duration_minutes": 25,
        "activity": "Kendi dolabından sevdiğin bir kombini şablon figürünün üzerine giydir."
      },
      {
        "day": 6,
        "title": "Yüz İfadesi ve Aksesuar",
        "goal": "Gözlük, çanta ve şapka ile stili tamamlamak",
        "duration_minutes": 25,
        "activity": "Omuz portresi çizip güneş gözlüğü, büyük küpe ve fular desenini vurgula."
      },
      {
        "day": 7,
        "title": "3 Parçalı Mini Koleksiyon",
        "goal": "Birbiriyle uyumlu bir seri üretmek",
        "duration_minutes": 35,
        "activity": "Aynı renk paletini paylaşan üç farklı kombini tek bir sunum sayfasında yan yana tasarla."
      }
    ],
    "learning_resources": [
      {
        "title": "Moda illüstrasyonu ve croquis çizimi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=moda%20ill%C3%BCstrasyonu%20%C3%A7izimi%20nas%C4%B1l%20yap%C4%B1l%C4%B1r",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Fashion illustration croquis and fabric rendering (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=fashion%20illustration%20beginners%20croquis%20markers",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Vücudun ağırlık merkezini (baş çukurundan yere inen dikey çizgiyi) kaçırıp figürü devriliyormuş gibi çizmek.",
      "Elbisedeki her dikişi çizip tüm yüzeyi tıka basa boyayarak ışık nefesini yok etmek.",
      "Kumaş kıvrımlarını rastgele yerleştirip eklem yerlerindeki (dirsek, diz, bel) gerginliği unutmak."
    ],
    "quit_reasons": [
      {
        "reason": "El ve yüz çizimlerinin güzel olmaması yüzünden tüm tasarımı yarım bırakmak.",
        "solution": "Moda illüstrasyonunda yüzü sadece dudak ve güneş gözlüğüyle ya da tamamen boş bırakarak stilize etmek çok yaygındır."
      },
      {
        "reason": "Pahalı profesyonel marker setlerine bütçe ayıramamak.",
        "solution": "Başlangıç için sadece 1 ten rengi, 1 gri ve 2 sevdiğin vurgu rengiyle çok şık çizimler yapabilirsin."
      },
      {
        "reason": "Özgün tasarım fikri üretememek.",
        "solution": "Doğadaki bir kuşun, eski bir seramiğin veya bir filmin renk paletinden ilham panosu oluştur."
      }
    ]
  },
  "perspektif-ve-mimari-cizim": {
    "shortDescription": "Ufuk çizgisi ve kaçış noktalarının mantığını çözerek düz bir kâğıt üzerinde derinliği hissedilen binalar ve iç mekânlar kurabilirsin. Uzamsal algını keskinleştiren hem teknik hem de estetik bir disiplindir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.95,
      "creativity": 0.75,
      "physical_movement": 0.1,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 90,
      "starter_kit": [
        {
          "item": "0.5 mm mekanik uçlu kalem (2H veya HB uç) + silgi",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "İnşa çizgilerini ince ve eşit kalınlıkta çekmek için mekanik kalem idealdir."
        },
        {
          "item": "30 cm şeffaf cetvel ve küçük gönye",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Dikey duvar hatlarının gerçekten 90 derece olmasını sağlar."
        },
        {
          "item": "A4 kalın resim/eskiz defteri (120–160 gr)",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Geniş kaçış noktaları için yatay kullanıma uygun A4 boyut rahattır."
        },
        {
          "item": "Siyah fineliner (0.2 mm ve 0.4 mm)",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Rehber çizgileri sildikten sonra ana mimari yapıyı netleştirmek için kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Kaçış Noktalı Okuma Odası",
      "duration_minutes": 25,
      "materials_needed": "A4 kâğıt, mekanik kalem, cetvel, silgi, ince siyah kalem",
      "home_alternative": "Cetvel yerine düz bir kitap sırtı ve herhangi bir kurşun kalemle başlayabilirsin.",
      "steps": [
        "Sayfanın ortasına yatay bir ufuk çizgisi çek ve ortasına bir kaçış noktası (KN) işaretle.",
        "KN etrafında karşı duvarı temsil eden büyük bir dikdörtgen çiz.",
        "KN'den dikdörtgenin dört köşesinden geçip kâğıt kenarına uzanan yan duvar, tavan ve zemin çizgilerini çek.",
        "Sol duvara KN'ye uzanan çizgilerle bir kitaplık ve pencere, sağ duvara kapı yerleştir.",
        "Ana eşya kenarlarını siyah kalemle netleştirip yardımcı kalem çizgilerini sil."
      ],
      "success_criterion": "Odadaki tüm yatay mobilya ve pencere kenarlarının aynı kaçış noktasına hizalanıp gerçek derinlik vermesi.",
      "expected_outcome": "İçine girilebilecek gibi duran düzenli bir iç mekân perspektif çizimi.",
      "safety_note": "Özel bir tehlikesi yok; sert cetvel kullanırken kâğıdın kenarını kesmemeye dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tek Kaçış Noktalı Kutular",
        "goal": "Ufuk üstü ve ufuk altı görünüm farkını kavramak",
        "duration_minutes": 20,
        "activity": "Ufuk çizgisinin üstüne, üstüne tam denk ve altına 6 farklı şeffaf küp çiz."
      },
      {
        "day": 2,
        "title": "Eşit Aralık ve Kemer Bölme",
        "goal": "Perspektifte eşit tekrarlayan sütun ve pencere kurmak",
        "duration_minutes": 25,
        "activity": "Köşegen (X) yöntemiyle derinliğe doğru uzaklaşan 5 eşit kemerli bir koridor çiz."
      },
      {
        "day": 3,
        "title": "İki Kaçış Noktalı Bina Köşesi",
        "goal": "Binaları köşeden görerek hacim vermek",
        "duration_minutes": 25,
        "activity": "Ön kenarı ortada duran ve iki yan sokağa açılan basit bir köşe bina tasarla."
      },
      {
        "day": 4,
        "title": "Kendi Odanı Çizmek",
        "goal": "Gerçek mekânı ölçerek perspektife aktarmak",
        "duration_minutes": 30,
        "activity": "Yatağını veya masanı temel prizma bloklara indirgeyerek odanın bir köşesini çiz."
      },
      {
        "day": 5,
        "title": "Çatılar, Merdivenler ve Eğim",
        "goal": "Eğimli yüzeylerin yardımcı kaçış noktalarını bulmak",
        "duration_minutes": 30,
        "activity": "Üçgen çatılı bir kulübe ve önüne 4 basamaklı bir taş merdiven ekle."
      },
      {
        "day": 6,
        "title": "Ölçek İçin İnsan ve Ağaç",
        "goal": "Ufuk çizgisine göre figür yüksekliğini sabitlemek",
        "duration_minutes": 20,
        "activity": "Yakın ve uzak mesafedeki insanların kafalarını aynı ufuk çizgisine hizalayarak ölçek ekle."
      },
      {
        "day": 7,
        "title": "Tarihi Ev Cephesi Sunumu",
        "goal": "Cetvel ve serbest çizimi zarifçe harmanlamak",
        "duration_minutes": 35,
        "activity": "Cumbalı klasik bir sokak evini iki kaçış noktasıyla kurup taramalarla gölgele."
      }
    ],
    "learning_resources": [
      {
        "title": "Perspektif ve mimari çizim dersleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=perspektif%20mimari%20%C3%A7izim%20dersleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Architectural perspective drawing basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=architectural%20perspective%20drawing%20for%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek kaçış noktalı çizimde nesnelerin dikey hatlarını yana yatık çizip binayı yamultmak.",
      "Kaçış noktalarını birbirine çok yakın koyup balık gözü gibi bozulmuş köşeler elde etmek.",
      "Önce detay pencereleri çizip ana prizma hacmini kurmayı atlamak."
    ],
    "quit_reasons": [
      {
        "reason": "Her çizgiyi cetvelle çekmenin teknik ve mekanik gelip sıkıcılaşması.",
        "solution": "Ana yapıyı noktalı hafif cetvelle kurduktan sonra detayları ve gölgeleri elinle serbest çizerek sıcaklık kat."
      },
      {
        "reason": "Üç kaçış noktalı veya kavisli yüzeylerde formülleri karıştırmak.",
        "solution": "Günlük mimari çizimlerin yüzde 90'ı tek veya iki kaçış noktasıyla çözülür; önce bu ikisinde ustalaş."
      },
      {
        "reason": "Kâğıt üzerinde çok fazla yardımcı çizgi birikip kafa karıştırması.",
        "solution": "Yardımcı ışınları ayrı renkte (örneğin mavi kalemle) veya çok bastırmadan çek."
      }
    ]
  },
  "optik-sanat": {
    "shortDescription": "Tekrarlayan geometrik çizgiler ve yüksek siyah-beyaz kontrastlar kullanarak düz bir kâğıt üzerinde hareket, dalga ve derinlik yanılsamaları yaratabilirsin. Matematiksel düzen ile görsel sürprizi buluşturan hipnotik bir çizim tarzıdır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.8,
      "mental_focus": 0.9,
      "creativity": 0.85,
      "physical_movement": 0.1,
      "discovery_curation": 0.35,
      "digital_making": 0.05,
      "relaxation": 0.8,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "Siyah fineliner ve geniş uçlu siyah marker (kalın doldurma için)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Kareleri doldururken zaman kazanmak için kalın uçlu siyah kalem çok işe yarar."
        },
        {
          "item": "Cetvel, pergel ve HB kurşun kalem",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Simetrik ızgaralar kurmak için temiz ölçüm şart."
        },
        {
          "item": "Pürüzsüz A4 çizim bloğu (160 gr)",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Yoğun siyah mürekkebin arka sayfaya geçmemesi için kalın kâğıt seç."
        },
        {
          "item": "Renkli fineliner veya fırça kalem (3–4 renk)",
          "is_mandatory": false,
          "approx_cost": 100,
          "note": "Siyah-beyaz dışında tamamlayıcı renk titreşimleri denemek istersen ekle."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 Boyutlu Kabaran Küre İllüzyonu",
      "duration_minutes": 20,
      "materials_needed": "Kâğıt, pergel veya kupa, cetvel, kurşun kalem, siyah marker",
      "home_alternative": "Kareli defter sayfasının ortasına bir bardak ağzıyla daire çizip siyah tükenmez kalemle hemen deneyebilirsin.",
      "steps": [
        "Kâğıdın ortasına kupa ya da pergelle büyük bir daire çiz ve dışındaki alanı eşit kareli ızgaraya böl.",
        "Dairenin içindeki dikey ve yatay çizgileri dışarı doğru kavisli (parantez şeklinde) bükecek şekilde birleştir.",
        "Dama tahtası düzeniyle bir kareyi siyah boya, birini boş bırak; başlamadan kurşun kalemle 'x' işareti koy.",
        "Küre kenarına yakın kavisli karelerde hiç boşluk bırakmadan siyahları temizce doldur.",
        "Kürenin bir kenarına kurşun kalem veya gri tonla hafif düşen gölge ekleyerek kâğıttan fırlama etkisini artır."
      ],
      "success_criterion": "Dairenin düz zemin üzerinde dışarı doğru şişmiş bir küre gibi algılanması.",
      "expected_outcome": "İlk bakışta hareket ediyormuş hissi veren klasik bir Op-Art tablosu.",
      "safety_note": "Yüksek kontrastlı desenlere uzun süre yakından bakmak göz yorgunluğu yapabilir; iyi aydınlatmada çalış."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dönen Çizgi Tüneli",
        "goal": "Açı kaymasıyla derinlik yanılsaması kurmak",
        "duration_minutes": 15,
        "activity": "İç içe her kareyi 5 derece döndürerek spiral bir merdiven/tünel çiz."
      },
      {
        "day": 2,
        "title": "Dalgalı Şeritler",
        "goal": "Çizgi kalınlığını değiştirerek kabarıklık vermek",
        "duration_minutes": 20,
        "activity": "Paralel çizgileri ortada kalınlaştırıp kenarlarda incelterek dalgalanan bir perde etkisi yarat."
      },
      {
        "day": 3,
        "title": "İmkânsız Üçgen (Penrose)",
        "goal": "Mekânsal paradoks kurmayı öğrenmek",
        "duration_minutes": 20,
        "activity": "İzometrik noktalı veya cetvelli rehberle imkânsız üçgen ve sonsuz merdiven çiz."
      },
      {
        "day": 4,
        "title": "El Üzerinde 3B Kontur",
        "goal": "Tanıdık bir şekli çizgi bükülmesiyle yükseltmek",
        "duration_minutes": 20,
        "activity": "Kendi elinin dış hattını çiz; el dışında düz, el içinde kavisli paralel çizgiler çek."
      },
      {
        "day": 5,
        "title": "Siyah-Beyaz Dama Dalgaları",
        "goal": "Karmaşık kıvrımlarda dama düzenini korumak",
        "duration_minutes": 20,
        "activity": "Bir merkezden çıkan ışınları iç içe dalgalı halkalarla kesip dama tahtası gibi doldur."
      },
      {
        "day": 6,
        "title": "Renk Titreşimi Deneyi",
        "goal": "Zıt renklerin optik parıltısını keşfetmek",
        "duration_minutes": 15,
        "activity": "Aynı parlaklıktaki kırmızı-turkuaz veya mor-sarı şeritleri yan yana getirip optik titreşim yarat."
      },
      {
        "day": 7,
        "title": "Haftalık Op-Art Posteri",
        "goal": "İki illüzyon tekniğini tek kompozisyonda birleştirmek",
        "duration_minutes": 25,
        "activity": "Kareli büyük bir yüzeyde hem çöküntü hem de kabarma etkisi veren bir duvar resmi taslağı bitir."
      }
    ],
    "learning_resources": [
      {
        "title": "Optik sanat ve 3D illüzyon çizimleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=optik%20sanat%203d%20ill%C3%BCzyon%20%C3%A7izim",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Op art drawing tutorial step by step (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=op%20art%20drawing%20tutorial%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Renklendirmeye başlamadan önce kurşun kalemle işaret koymayıp dama deseninde kayma yapmak.",
      "Kurşun kalem izlerini mürekkep kurumadan silip tüm sayfaya siyah leke yaymak.",
      "Kavisli çizgilerde eğim yönünü tutarlı tutmamak ve illüzyon etkisini kırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Büyük siyah alanları ince uçlu kalemle doldururken sıkılmak.",
        "solution": "Küçük A5 kartlar üzerinde çalış ve büyük alanlar için mutlaka kalın kesik uçlu marker kullan."
      },
      {
        "reason": "Izgara kurmanın çok matematiksel ve soğuk gelmesi.",
        "solution": "Cetveli bırakıp tamamen serbest elle çizilen akışkan çizgi illüzyonlarına (Zentangle-OpArt karışımı) yönel."
      },
      {
        "reason": "Tek bir hatalı kare yüzünden tüm resmi bozulmuş sanmak.",
        "solution": "Hatalı beyaz bir kareyi kalınlaştırıp deseni simetrik olarak değiştir veya üzerine küçük bir opak beyaz jel kalem dokunuşu at."
      }
    ]
  },
  "karalama-desenleri-zentangle": {
    "shortDescription": "Önceden ne çıkacağını planlamadan, küçük bir kare içinde tekrarlayan basit motifler çizerek zihnini tamamen dinlendirebilirsin. Yanlış çizgi diye bir kavramın olmadığı, stresi azaltan akış odaklı bir çizim pratiğidir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.75,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.05,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.95,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 50,
      "starter_kit": [
        {
          "item": "Siyah fineliner kalem (0.1 mm ve 0.3 mm)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Akıcı mürekkepli ince uçlar detay motifleri yorulmadan çizdirir."
        },
        {
          "item": "Küçük kare veya A5 kalın eskiz kartları/defteri",
          "is_mandatory": true,
          "approx_cost": 85,
          "note": "9x9 cm küçük kare formatlar 15 dakikada bir eseri bitirmeni sağlar."
        },
        {
          "item": "HB kurşun kalem ve kâğıt dağıtıcı (veya kulak çubuğu)",
          "is_mandatory": true,
          "approx_cost": 30,
          "note": "Desenlerin üst üste bindiği yerlere derinlik gölgesi vermek için kullanılır."
        },
        {
          "item": "Beyaz jel kalem",
          "is_mandatory": false,
          "approx_cost": 55,
          "note": "Siyah veya kraft kâğıt üzerinde desen yapmak istersen harika görünür."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İlk 9x9 cm Zentangle Karo Kartı",
      "duration_minutes": 15,
      "materials_needed": "Kalın kâğıttan 9x9 cm kesilmiş kare, kurşun kalem, 0.3 mm siyah fineliner, kulak çubuğu",
      "home_alternative": "Kareli veya çizgisiz bir not kâğıdı ile herhangi bir siyah pilot kalemle hemen uygulayabilirsin.",
      "steps": [
        "Kurşun kalemle dört köşeye küçük noktalar koy ve serbest elle hafif eğimli bir çerçeve birleştir.",
        "Çerçevenin içini rastgele kıvrımlı bir çizgiyle (string) 3 veya 4 bölmeye ayır.",
        "İlk bölmeyi bitişik taş/baloncuk dairelerle (Tipple), ikincisini paralel kıvrımlı çizgilerle (Crescent Moon) doldur.",
        "Üçüncü bölmeye içi taralı yaprak zincirleri ekle; acele etmeden her çizgide nefes al.",
        "Kurşun kalemle bölmelerin birleşim hatlarına hafif grafit sür ve kulak çubuğuyla yumuşatarak 3B kabartma hissi ver."
      ],
      "success_criterion": "Düşünmeden akışa girdiğini hissetmen ve gölge eklenince desenin derinlik kazanması.",
      "expected_outcome": "Çerçeveli, gölgelendirilmiş ve altına baş harfini imzalayabileceğin ilk meditatif desen kartın.",
      "safety_note": "Özel bir riski yok; çizim sırasında omuzlarını sıkmamaya ve kalemi gevşek tutmaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört Temel Motif Pratiği",
        "goal": "Nokta, çizgi, C eğrisi ve daire birleşimlerini tanımak",
        "duration_minutes": 15,
        "activity": "Bir sayfayı 4'e bölüp her kutuda tek bir basit deseni (örgü, yaprak, daire, şerit) tekrarla."
      },
      {
        "day": 2,
        "title": "İlk Kare Kart",
        "goal": "Tamamlanmış bir karo bitirmek",
        "duration_minutes": 20,
        "activity": "9x9 cm alanda 3 farklı deseni kurşun kalem gölgesiyle birleştir."
      },
      {
        "day": 3,
        "title": "Aura ve Kontrast",
        "goal": "Desenlerin etrafını çevre çizgisiyle öne çıkarmak",
        "duration_minutes": 15,
        "activity": "Motiflerin kenarına 1 mm boşlukla paralel çizgi (aura) dönüp bazı boşlukları tamamen siyaha boya."
      },
      {
        "day": 4,
        "title": "Gölgeyle Derinlik",
        "goal": "Düz deseni kabartmalı hale getirmek",
        "duration_minutes": 20,
        "activity": "Üst üste binmiş şerit desenleri çizip alt şeridin kesişim noktalarını grafit ile gölgele."
      },
      {
        "day": 5,
        "title": "Renkli Dokunuş (Zendala)",
        "goal": "Dairesel mandala formatında serbest desen kurmak",
        "duration_minutes": 20,
        "activity": "Bir bardak yardımıyla daire çiz ve merkezden dışa açılan motiflere bir renk vurgusu ekle."
      },
      {
        "day": 6,
        "title": "Harf veya Nesne İçi Doldurma",
        "goal": "Desenleri tanıdık bir formun içinde toplamak",
        "duration_minutes": 20,
        "activity": "İsminin baş harfini veya bir kahve fincanı siluetini çizip içini sevdiğin motiflerle doldur."
      },
      {
        "day": 7,
        "title": "Haftalık Mozaik",
        "goal": "Tüm kartları yan yana getirip bütünlüğü görmek",
        "duration_minutes": 20,
        "activity": "Son bir kare kart tamamla ve hafta boyunca yaptığın tüm kartları masada yan yana dizip incele."
      }
    ],
    "learning_resources": [
      {
        "title": "Zentangle desen çizimi başlangıç (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=zentangle%20desen%20%C3%A7izimi%20nas%C4%B1l%20yap%C4%B1l%C4%B1r",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Zentangle patterns for beginners relaxing drawing (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=zentangle%20patterns%20for%20beginners%20step%20by%20step",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hızlı bitirmeye çalışıp çizgileri aceleyle ve özensiz atmak.",
      "Tüm alanları aynı sıklıkta doldurup beyaz nefes boşluğu ve koyu kontrast bırakmamak.",
      "Yanlış çizilen bir çizgi yüzünden silgi aramak veya sayfayı çöpe atmak (Zentangle'da silgi kullanılmaz)."
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli aynı 2-3 deseni tekrarlayıp sıkılmaya başlamak.",
        "solution": "Haftada bir yeni 'tangle' (motif) adı öğrenip sadece onu temel alan bir kart çiz."
      },
      {
        "reason": "Ellerin titrediği için çizgilerin düz olmaması.",
        "solution": "Zentangle serbest ve organik bir çizimdir; hafif titrek çizgiler el emeği sıcaklığı katar, kâğıdı çevirerek çiz."
      },
      {
        "reason": "Büyük resim defterlerinde sayfanın dolmasının günler sürmesi.",
        "solution": "A4 yerine 9x9 cm karo kartlar veya kitap ayracı boyutunda şeritler kullan."
      }
    ]
  },
  "canli-modelden-desen": {
    "shortDescription": "Süre tutulan kısa pozlar sırasında insan bedeninin dengesini, enerjisini ve anatomik akışını doğrudan gözlemleyerek yakalayabilirsin. Gözünü ve elini en hızlı keskinleştiren klasik atölye disiplinidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.8,
      "mental_focus": 0.95,
      "creativity": 0.75,
      "physical_movement": 0.25,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.45,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "A3 büyük boy eskiz defteri veya gazete/kraft kâğıt bloğu",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Büyük kâğıt sadece bilekle değil, tüm kolla serbest hareket etmeni sağlar."
        },
        {
          "item": "Füzen (söğüt kömür) veya 4B–6B kalın grafit/pitt kalem",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Hızlı pozlarda saniyeler içinde büyük gölge ve akış çizgileri verir."
        },
        {
          "item": "Hamur silgi",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Yanlış çizgiden ziyade ışık açmak için kullanılır."
        },
        {
          "item": "Karton şövale altı (duralit) ve büyük maşa kıskaç",
          "is_mandatory": false,
          "approx_cost": 140,
          "note": "Atölye taburesinde kâğıdı dik ve sabit tutar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Süreli Jest (Gesture) ve Ağırlık Merkezi Çalışması",
      "duration_minutes": 20,
      "materials_needed": "Büyük eskiz kâğıdı, yumuşak 4B kalem veya füzen, kronometre",
      "home_alternative": "Evde tam boy ayna karşısında durup kendi duruşunu 2 dakikalık setlerle etüt edebilirsin.",
      "steps": [
        "Telefonunda 2 dakikalık 4 adet zamanlayıcı hazırla ve modelinin (veya ayna görüntünün) karşısına geç.",
        "İlk 2 dakikada detaya hiç girmeden sadece baş, göğüs kafesi, leğen kemiği eğimini ve uzuv akışını tek kalemde çiz.",
        "İkinci pozda ağırlığın hangi bacağa bindiğini ve omzun hangi yöne düştüğünü görerek büyük kütleleri oluştur.",
        "Üçüncü ve dördüncü pozlarda füzenin yan yüzüyle tek hamlede gölgede kalan yarıyı tara.",
        "Son 5 dakikada çizimlerini yan yana koyup hangisinin en canlı hareket hissini verdiğini incele."
      ],
      "success_criterion": "Figürlerin anatomik detayı az olsa bile ayakta sağlam durması ve pozun enerjisini yansıtması.",
      "expected_outcome": "Hareket ve denge hissini yakalayan bir sayfa dolusu dinamik hızlı figür eskizi.",
      "safety_note": "Füzen kullanırken tozunu üfleme; atölye ortamında model mahremiyetine ve sessizliğe özen göster."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "30 Saniyelik Aksiyon Çizgileri",
        "goal": "Gözün hızla bütünü taramasını sağlamak",
        "duration_minutes": 20,
        "activity": "Mekânını ve vaktini ayarlayıp 10 adet çok hızlı (30–60 sn) poz eskizi çıkar."
      },
      {
        "day": 2,
        "title": "Gövde Kutuları (Fasulye Formu)",
        "goal": "Göğüs kafesi ve kalça yönünü kavramak",
        "duration_minutes": 25,
        "activity": "Pozlardaki gövde bükülmesini birbirine bağlanan iki basit hacim kutusuyla kur."
      },
      {
        "day": 3,
        "title": "Ağırlık ve Denge Çizgisi",
        "goal": "Figürün yere basma hissini güçlendirmek",
        "duration_minutes": 25,
        "activity": "Ayakta duran pozlarda boyun çukurundan yere dik bir çekül çizgisi indirerek dengeyi ölç."
      },
      {
        "day": 4,
        "title": "2 Dakikalık Gölge Kütleleri",
        "goal": "Işık ve gölge sınırını (terminator) hızlıca ayırmak",
        "duration_minutes": 25,
        "activity": "Füzenin yanıyla sadece gölgede kalan tüm vücut yarısını tek büyük leke olarak boya."
      },
      {
        "day": 5,
        "title": "El ve Ayak Bağlantıları",
        "goal": "Bilek ve ayakların yönünü eldiven/üçgen bloklarla yakalamak",
        "duration_minutes": 25,
        "activity": "Parmakları tek tek saymadan elleri ve ayakları sade geometrik bloklar olarak etüt et."
      },
      {
        "day": 6,
        "title": "10 Dakikalık Uzun Poz",
        "goal": "Ölçü ve kontur kalitesini artırmak",
        "duration_minutes": 30,
        "activity": "Tek bir oturma veya yaslanma pozunu 10 dakikada oran ölçerek ve gölgeleyerek çalış."
      },
      {
        "day": 7,
        "title": "Atölye Seansı veya Karma Set",
        "goal": "Gerçek seans temposunu deneyimlemek",
        "duration_minutes": 35,
        "activity": "Yerel bir açık desen atölyesine katıl veya 1, 2, 5 ve 15 dakikalık karma bir poz serisini tamamla."
      }
    ],
    "learning_resources": [
      {
        "title": "Canlı modelden desen ve jest çizimi (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=canl%C4%B1%20model%20desen%20jest%20%C3%A7izimi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Figure drawing gesture and proportions (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=figure%20drawing%20gesture%20live%20model%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Baştan başlayıp tüm detayları çizdikten sonra kâğıdın altında bacaklara yer kalmaması.",
      "Modelin dış konturunu kopyalamaya odaklanıp içerideki iskelet ve kas akışını unutmak.",
      "Silgiyi çok sık kullanıp hızlı pozun akış zamanını kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "İlk çizimlerin orantısız ve biçimsiz görünüp cesareti kırması.",
        "solution": "Figür çizimi en zor sanat disiplinlerinden biridir; ilk 50 hızlı çizimi sadece ısınma kâğıdı olarak gör."
      },
      {
        "reason": "Atölye katılım ücretleri veya saat uyumsuzluğu.",
        "solution": "Kültür merkezleri, belediye sanat atölyeleri ve üniversite topluluklarının uygun fiyatlı açık desen günlerini araştır."
      },
      {
        "reason": "Süre baskısı altında paniğe kapılmak.",
        "solution": "Her pozda sadece tek bir şey (örneğin sadece omuz açısı) yakalamayı hedefle, tüm vücudu bitirmeye çalışma."
      }
    ]
  },
  "duvar-resmi": {
    "shortDescription": "Küçük eskiz kâğıtlarının sınırlarını aşıp yaşam alanındaki bir duvarı kendi el emeğinle büyük ölçekli bir sanat eserine dönüştürebilirsin. Fırçayı tüm kolunla savurmayı ve mekâna karakter katmayı sağlayan çok tatmin edici bir üretimdir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.65,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Su bazlı mat akrilik duvar boyaları (ana renkler + beyaz)",
          "is_mandatory": true,
          "approx_cost": 920,
          "note": "Küçük tüp yerine su bazlı iç cephe test/renk tüpleri ve saten beyaz çok ekonomik olur."
        },
        {
          "item": "Geniş kestirme fırça, ince detay fırçaları ve mini rulo",
          "is_mandatory": true,
          "approx_cost": 360,
          "note": "Büyük alanları ruloyla kapatıp konturları kesik uçlu kestirme fırçayla dön."
        },
        {
          "item": "Maskeleme bandı ve yer koruma naylonu (hışır örtü)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Süpürgelikleri ve zemini korumak sonradan saatlerce temizlik yapmanı önler."
        },
        {
          "item": "Renkli tebeşir veya suluboya kalemi",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Duvara taslak çizerken kurşun kalem izi bırakmamak için nemli bezle silinen tebeşir kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Geometrik Kemer ve Botanik Siluet Duvar Köşesi",
      "duration_minutes": 30,
      "materials_needed": "Maskeleme bandı, tebeşir, akrilik boya, rulo, küçük fırça, koruma örtüsü",
      "home_alternative": "Ev duvarına başlamadan önce büyük bir koli kartonunu veya eski bir dolap kapağını bantlayarak ilk büyük ölçek provanı yapabilirsin.",
      "steps": [
        "Çalışma alanının zeminine naylon örtü ser ve süpürgelik ile yan duvar sınırını maskeleme bandıyla kapat.",
        "Duvara 1 metrelik basit bir kemer veya yarım daire formunu ip ve tebeşir yardımıyla çiz.",
        "Çizginin dışını maskeleme bandıyla dön ve ruloyla seçtiğin sıcak ana rengi iki ince kat olarak sür.",
        "Boya henüz tamamen kurumadan dış maskeleme bandını 45 derece açıyla sökerek keskin kenar elde et.",
        "Kemerin bir yanına ince fırçayla kontrast renkte sade iki yaprak dalı çizip işi tamamla."
      ],
      "success_criterion": "Boya akıntısı olmadan keskin kenarlı, odaya anında odak noktası katan temiz bir duvar deseni.",
      "expected_outcome": "İlk büyük ölçekli, yaşam alanına uyumlu sade ve modern duvar resmi.",
      "safety_note": "Merdiven kullanacaksan ayaklarının düz zemine sağlam bastığından emin ol, odayı havalandır ve boya sıçramalarına karşı eski kıyafet giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Duvar Ölçümü ve Renk Paleti",
        "goal": "Odanın ışığına ve mobilyalarına uyan tasarım seçmek",
        "duration_minutes": 35,
        "activity": "Duvarın en-boyunu ölç, ölçekli kâğıda 3 renkli sade bir konsept eskiz çiz."
      },
      {
        "day": 2,
        "title": "Yüzey Hazırlığı ve Koruma",
        "goal": "Boya tutuşunu ve temizliği garantiye almak",
        "duration_minutes": 40,
        "activity": "Duvar tozunu al, priz ve süpürgelikleri maskeleme bandıyla kapatıp yer örtüsünü ser."
      },
      {
        "day": 3,
        "title": "Ölçek Büyütme ve Tebeşir Taslağı",
        "goal": "Tasarımı bozulmadan büyük duvara aktarmak",
        "duration_minutes": 45,
        "activity": "Tebeşirle büyük oran noktalarını ve ana şekilleri duvara çizip birkaç adım geri çekilerek kontrol et."
      },
      {
        "day": 4,
        "title": "Büyük Renk Blokları (1. Kat)",
        "goal": "Arka planı ve geniş alanları hızlıca doldurmak",
        "duration_minutes": 50,
        "activity": "Rulo ve geniş fırçayla en açık ve büyük zemin renklerini ince ilk kat olarak uygula."
      },
      {
        "day": 5,
        "title": "İkinci Kat ve Keskin Kenarlar",
        "goal": "Kapatıcılığı sağlamak ve ana şekilleri netleştirmek",
        "duration_minutes": 50,
        "activity": "İkinci katı sür, ardından orta boy şekilleri kesik uçlu fırçayla temiz kenarlarla doldur."
      },
      {
        "day": 6,
        "title": "Detaylar ve Gölge Vurguları",
        "goal": "Duvar resmine derinlik ve karakter katmak",
        "duration_minutes": 45,
        "activity": "İnce fırçayla yaprak, çizgi veya geometrik kontrast detayları ekle."
      },
      {
        "day": 7,
        "title": "Rötuş, Bant Sökümü ve Temizlik",
        "goal": "Kusursuz teslim ve atölye temizliği",
        "duration_minutes": 40,
        "activity": "Hatalı taşmaları zemin rengiyle rötuşla, bantları dikkatle sök, fırçaları yıka ve uzaktan keyfini çıkar."
      }
    ],
    "learning_resources": [
      {
        "title": "Duvar resmi (mural) yapımı ve teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=duvar%20resmi%20nas%C4%B1l%20yap%C4%B1l%C4%B1r%20mural",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to paint a wall mural for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20paint%20a%20wall%20mural%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Maskeleme bandını boya tamamen sertleştikten sonra çekip duvar boyasını kabuk gibi kaldırmak.",
      "Sadece küçük fırça kullanıp büyük duvarı kapatmaya çalışırken boyada fırça izi ve dalgalanma bırakmak.",
      "Duvara çok yakından çalışıp sık sık geri adım atarak genel oranları kontrol etmeyi unutmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tüm duvarı boyamanın gözde büyüyüp günlerce başlamamak.",
        "solution": "Tüm odayı değil; sadece çalışma masası arkası veya koridor sonu gibi 1.5 metrelik bir alanı hedefle."
      },
      {
        "reason": "Kiracı olunduğu için kalıcı boya yapmaktan çekinmek.",
        "solution": "Büyük bir MDF plakayı veya kanvas kumaşı duvar boyutunda boyayıp asarak taşınabilir duvar resmi yap."
      },
      {
        "reason": "Boyaların hemen kuruması yüzünden renk geçişi yapamamak.",
        "solution": "Su bazlı boyalara az miktarda akrilik geciktirici (retarder) ekleyerek çalışma süresini uzat."
      }
    ]
  },
  "ebru": {
    "shortDescription": "Kitreli suyun yüzeyine damlattığın toprak boyalara bizle şekil verip tek seferde kâğıda geçirirsin. Aynı desenin ikinci bir eşi asla çıkmaz.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "35x50 cm Ebru teknesi ve emici ebru kâğıdı paketi",
          "is_mandatory": true,
          "approx_cost": 500,
          "note": "İlk denemeler için sığ plastik veya galvaniz A4-A3 tekne işini görür."
        },
        {
          "item": "Hazır kitre (veya deniz kadayıfı) ve ödlü ebru boya seti",
          "is_mandatory": true,
          "approx_cost": 600,
          "note": "Ödü önceden ayarlanmış hazır şişe boyalar başlangıçta büyük kolaylık sağlar."
        },
        {
          "item": "At kılı fırça ve ince-kalın biz seti",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "İki fırça ve iki farklı kalınlıkta biz başlangıç için yeterlidir."
        },
        {
          "item": "Metal ebru tarağı",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Gelgit ve taraklı ebru desenlerine geçerken alabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tekneye ilk battal ve gelgit ebrusu çalışması",
      "duration_minutes": 20,
      "materials_needed": "Dinlenmiş kitreli tekne, iki renk ödlü ebru boyası, at kılı fırça, biz, emici kâğıt ve gazete şeritleri.",
      "home_alternative": "Malzeme almadan önce bir su kabında süt, gıda boyası ve bulaşık deterjanı damlasıyla renk yayılma mantığını görebilirsin.",
      "steps": [
        "Tekne yüzeyindeki hava kabarcıklarını gazete şeridiyle sıyırıp temizle.",
        "Fırçanın ucunu ilk renge batırıp kavanoz kenarında süz ve tekneye hafifçe silkele.",
        "İkinci rengi daha az miktarda serperek zemin üzerinde kontrast oluştur.",
        "Biz ucunu su yüzeyine dik tutup baştan sona paralel çizgilerle gelgit deseni çek.",
        "Kâğıdı iki çapraz köşesinden tutup ortadan kenarlara hava bırakmadan suya yatır, 10 saniye bekleyip tekne kenarından sıyırarak çıkar."
      ],
      "success_criterion": "Kâğıt sudan çıktığında renkler akmadan keskin sınırlarla yüzeyde kalmışsa ilk ebrun başarılıdır.",
      "expected_outcome": "Kuruduktan sonra çerçevelenebilecek veya defter kapağı yapılabilecek özgün bir gelgit ebru kâğıdı.",
      "safety_note": "Sığır ödü içeren boyalarla çalışırken ellerini yıka ve çalışma alanını iyi havalandır; boyaları gıda kaplarına koyma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Tekneyi tanı",
        "goal": "Su yüzeyi ve öd dengesini gör.",
        "duration_minutes": 25,
        "activity": "Kitreyi süzüp kabarcıkları al ve tek renkle battal zemin atıp öd ayarını test et."
      },
      {
        "day": 2,
        "title": "Üç renkli battal",
        "goal": "Fırça silkeleme şiddetini kontrol et.",
        "duration_minutes": 25,
        "activity": "Üç farklı renkle damlaları üst üste bindirmeden dengeli bir battal ebru al."
      },
      {
        "day": 3,
        "title": "Gelgit çizgileri",
        "goal": "Biz ucunu sabit derinlikte yürüt.",
        "duration_minutes": 30,
        "activity": "Zemin attıktan sonra bizle önce enine, sonra boyuna eşit aralıklı gelgitler çek."
      },
      {
        "day": 4,
        "title": "Şal ve bülbül yuvası",
        "goal": "Dairesel biz hareketlerini dene.",
        "duration_minutes": 30,
        "activity": "Gelgit üzerine S harfi çizerek şal deseni oluştur, ardından spiral hareketle bülbül yuvası yap."
      },
      {
        "day": 5,
        "title": "Tek çiçek denemesi",
        "goal": "Damladan lale formu çıkar.",
        "duration_minutes": 35,
        "activity": "Yeşil ve kırmızı damlaları bizle üst üste koyup yukarı doğru çekerek ilk lale motifini şekillendir."
      },
      {
        "day": 6,
        "title": "Kâğıt sıyırma pratiği",
        "goal": "Teknede hava kabarcığı bırakma.",
        "duration_minutes": 20,
        "activity": "Farklı gramajlarda iki kâğıdı ardışık yatırıp sıyırma açısını iyileştir."
      },
      {
        "day": 7,
        "title": "Haftalık seçki",
        "goal": "Sevdiğin tekniği temiz bir kâğıda al.",
        "duration_minutes": 30,
        "activity": "Hafta boyunca en iyi tutan renk düzeniyle iki temiz ebru alıp düz bir yüzeyde kurumaya bırak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için ebru sanatı",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+ebru+sanat%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: turkish paper marbling ebru tutorial",
        "url": "https://www.youtube.com/results?search_query=turkish+paper+marbling+ebru+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tekneyi dinlendirmeden köpüklü kitreye boya serpmek.",
      "Fırçadaki fazla boyayı kavanozda süzmeden suya büyük damlalar düşürmek.",
      "Kâğıdı ortadan değil tek bir kenardan hızlıca bırakıp araya hava hapsetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Boyalarım sürekli dibe çöküyor.",
        "solution": "Boyalara birer damla öd ekleyip karıştır, teknenin ısısının oda sıcaklığında olduğundan emin ol."
      },
      {
        "reason": "Kitre hazırlamak çok vakit alıyor.",
        "solution": "Toz kitreyi akşamdan suya basıp sabah süz veya başlangıçta hazır şişe sıvı kitre kullan."
      },
      {
        "reason": "Evde kurutacak yer bulamıyorum.",
        "solution": "Duvara iki mandallı ip gerip ebruları çamaşır gibi as ya da büyük gazete sayfalarının üzerine ser."
      }
    ]
  },
  "tezhip": {
    "shortDescription": "Kıl kadar ince fırçalarla rumi ve hatai motiflerini simetrik bir düzende boyayıp altın dokunuşlarla aydınlatırsın. Her vuruş zihni tamamen tek noktaya toplar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 1,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "000 ve 0 numara ince tezhip fırçaları (2 adet)",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Ucu sivrilen ince uçlu sentetik veya samur fırça tahrir çizgisi için şarttır."
        },
        {
          "item": "Pürüzsüz sıcak pres kâğıt ve aydınger kopya kâğıdı",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Başlangıçta aharlı kâğıt yerine 250-300 gr pürüzsüz suluboya kâğıdı kullanabilirsin."
        },
        {
          "item": "Guaj boya temel seti ve mika altın boya",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Gerçek ezme altına geçmeden önce mika altınla aynı tekniği ucuza çalışabilirsin."
        },
        {
          "item": "Akik mühre taşı ve porselen gode",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Gerçek altın varak parlatmaya geçtiğinde gerekir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Simetrik tek hatai çiçeği tasarımı ve tahrir",
      "duration_minutes": 25,
      "materials_needed": "Aydınger kâğıdı, HB kalem, 250 gr pürüzsüz karton, ince fırça, guaj veya mika altın boya.",
      "home_alternative": "Özel kâğıt ve fırçan gelene kadar kareli defterde 0.3 mm kalemle yaprak ve helezon çizimi çalış.",
      "steps": [
        "Aydınger kâğıdını dikey eksenden ikiye katla ve kat izinin tek tarafına yarım bir hatai çiçeği çiz.",
        "Kâğıdı katlı haliyle ters yüz edip arkadan kalemle tarayarak motifi simetrik olarak tamamla.",
        "Kâğıdı kartonun üzerine koy ve kalemle üzerinden geçip deseni silik biçimde aktar.",
        "Altın veya temel renk boyayı palette akışkan ama örtücü kıvama getirip yaprak içlerini doldur.",
        "Koyu renk boyayı çok ince fırçaya alıp çiçek kenarlarına kesintisiz ince tahrir çizgisi çek."
      ],
      "success_criterion": "Çiçeğin sağ ve sol kanatları simetrik görünüyorsa ve tahrir çizgisi iç dolguyu taşırmıyorsa ilk çalışman tamamdır.",
      "expected_outcome": "Küçük bir kitap ayracına dönüştürülebilecek, altın dokunuşlu tek çiçek motifi.",
      "safety_note": "İnce fırçaları boya içinde bekletme ve ucu kıvrılmasın diye yıkadıktan sonra yatay kurut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Helezon ve el ısıtma",
        "goal": "Kesintisiz spiral çizgiler çek.",
        "duration_minutes": 30,
        "activity": "Kurşun kalemle bir sayfayı saat yönünde ve tersine eşit aralıklı helezonlarla doldur."
      },
      {
        "day": 2,
        "title": "Yaprak ve penç formu",
        "goal": "Temel klasik yaprak oranlarını öğren.",
        "duration_minutes": 35,
        "activity": "Basit beş yapraklı penç ve tek yaprak formlarını aydınger üzerinde simetri katlamasıyla çalış."
      },
      {
        "day": 3,
        "title": "Fırça kıvamı ve tahrir",
        "goal": "İnce çizgi kontrolü kazan.",
        "duration_minutes": 35,
        "activity": "Karton üzerine çizdiğin düz ve kıvrımlı çizgilerin üzerinden 000 fırçayla tek nefeste geç."
      },
      {
        "day": 4,
        "title": "Koltuk altı dolgu",
        "goal": "Fırça izi bırakmadan zemin boya.",
        "duration_minutes": 35,
        "activity": "Küçük bir kare içine lacivert veya bordo guaj boyayla pürüzsüz zemin boyaması yap."
      },
      {
        "day": 5,
        "title": "Küçük bordür şeması",
        "goal": "İki motifi helezonla bağla.",
        "duration_minutes": 40,
        "activity": "Üç cm eninde ince bir şerit içine iki penç ve bir yaprağı akıcı helezon dalıyla yerleştir."
      },
      {
        "day": 6,
        "title": "Renk ve altın uygulaması",
        "goal": "Kontrast ve katman sırasını uygula.",
        "duration_minutes": 40,
        "activity": "Dün aktardığın bordür motifini mika altın ve iki uyumlu renkle boya."
      },
      {
        "day": 7,
        "title": "Son tahrir ve temizlik",
        "goal": "İlk tamamlanmış ayracı bitir.",
        "duration_minutes": 35,
        "activity": "Tüm motiflerin çevresini ince tahrirle netleştir, kurşun kalem izlerini yumuşak silgiyle temizle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tezhip dersi başlangıç tahrir",
        "url": "https://www.youtube.com/results?search_query=tezhip+dersi+ba%C5%9Flang%C4%B1%C3%A7+tahrir",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: islamic illumination tezhip tutorial",
        "url": "https://www.youtube.com/results?search_query=islamic+illumination+tezhip+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tahrir çekmeden önce boyayı fazla sulandırıp kâğıtta dağılmasına yol açmak.",
      "Helezon dallarını keskin köşelerle kırıp akışı bozmak.",
      "Büyük ve karmaşık bir levha ile başlayıp yarım bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Gözlerim ve boynum çok çabuk yoruluyor.",
        "solution": "Masana eğilmek yerine eğimli bir çizim altlığı kullan ve 25 dakikada bir uzak noktaya bak."
      },
      {
        "reason": "İnce çizgilerim bir türlü düzgün gitmiyor.",
        "solution": "Çizim yaparken nefesini tutup elini kasmak yerine bileğini masaya yaslayıp kolunla kaydır."
      },
      {
        "reason": "Bir eser haftalarca bitmiyor.",
        "solution": "Dev levhalar yerine 5x15 cm kitap ayraçları veya küçük kartlarla sık tamamlanan projeler seç."
      }
    ]
  },
  "geleneksel-minyatur": {
    "shortDescription": "Perspektif kurallarını bir kenara bırakıp kuş bakışı bir sahnede hikâyeleri katman katman resmedersin. Sabırlı fırça darbeleriyle ufacık detaylarda koca bir dünya kurarsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.9,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "000 ve 0 numara ince minyatür fırçası",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Kumaş kıvrımı ve ağaç yaprağı noktalaması için sivri uçlu fırça gerekir."
        },
        {
          "item": "Sıcak pres 300 gr pamuklu kâğıt ve eskiz defteri",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Pürüzsüz doku, çok katlı boyamanın topaklanmasını önler."
        },
        {
          "item": "Guaj veya opak suluboya seti ve 0.3 mm kalem",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Gölgesiz, düz ve canlı renk blokları için guaj idealdir."
        },
        {
          "item": "Büyüteçli masa lambası",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "İnce detayları gözünü yormadan görmek için yardımcı olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Servi ağacı ve kaya grubu mini kompozisyonu",
      "duration_minutes": 25,
      "materials_needed": "Pürüzsüz resim kartonu, HB kalem, 0 numara fırça, 3-4 renk guaj boya.",
      "home_alternative": "Fırça almadan önce kurşun kalem ve renkli keçeli kalemlerle üst üste yığılmış ağaç ve bulut silüetleri çalış.",
      "steps": [
        "Kartonun ortasına 8x12 cm boyutunda ince bir çerçeve çiz.",
        "Alt kısma üst üste binen yuvarlak hatlı üç kaya formu, arkasına ise ince uzun bir servi ağacı yerleştir.",
        "Kaya ve ağacı gölge vermeden düz, mat guaj renkleriyle doldurup kurumaya bırak.",
        "İnce fırçanın ucuyla servi üzerine küçük yaprak dokuları, kayalara da ince kıvrımlı çizgiler ekle.",
        "Tüm figürlerin etrafını koyu kahve veya siyah ince konturla çevreleyip çerçeve çizgisini tamamla."
      ],
      "success_criterion": "Gölge ve üç boyut olmadan düz renk alanları net konturlarla ayrılıyorsa minyatür dilini yakalamışsın demektir.",
      "expected_outcome": "Geleneksel üslupta tamamlanmış, kartpostal boyutunda küçük bir doğa sahnesi.",
      "safety_note": "Çalışırken bilek altını korumak için çizimin üzerine temiz bir ara kâğıt koyarak el terinin boyayı bozmasını önle."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Klasik doğa öğeleri",
        "goal": "Kaya, bulut ve servi formunu çöz.",
        "duration_minutes": 30,
        "activity": "Tarihi minyatür örneklerine bakarak eskiz defterine 5 farklı kaya ve bulut çiz."
      },
      {
        "day": 2,
        "title": "İstifli yerleşim",
        "goal": "Ufuk çizgisi olmadan derinlik kur.",
        "duration_minutes": 35,
        "activity": "Önde bir dere, ortada köşk, arkada tepe olacak şekilde 10x14 cm taslak kur."
      },
      {
        "day": 3,
        "title": "Tahrir ve temiz aktarım",
        "goal": "Taslağı lekesiz biçimde kartona geçir.",
        "duration_minutes": 30,
        "activity": "Çizimini kopya kâğıdıyla pürüzsüz kartona aktar ve çerçeve cetvelini çek."
      },
      {
        "day": 4,
        "title": "Düz renk blokları",
        "goal": "Fırça izi bırakmadan zemin boya.",
        "duration_minutes": 40,
        "activity": "Zemin, gökyüzü ve büyük yüzeyleri süt kıvamında guajla iki ince katta boya."
      },
      {
        "day": 5,
        "title": "Detay ve doku",
        "goal": "Kumaş, taş veya yaprak deseni ekle.",
        "duration_minutes": 40,
        "activity": "Ana renklerin üzerine daha açık veya koyu tonla küçük tekrar eden desenler işle."
      },
      {
        "day": 6,
        "title": "Tarama ve ince çizgi",
        "goal": "Bütün öğeleri konturla birleştir.",
        "duration_minutes": 35,
        "activity": "000 fırçayla tüm yapı ve doğa öğelerinin etrafına keskin dış çizgi çek."
      },
      {
        "day": 7,
        "title": "Cetvel ve sunum",
        "goal": "Sayfa kenarını çerçevele.",
        "duration_minutes": 30,
        "activity": "Kompozisyon çerçevesini altın veya siyah çizgiyle belirginleştirip eseri imzala."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: geleneksel minyatür sanatı yapımı",
        "url": "https://www.youtube.com/results?search_query=geleneksel+minyat%C3%BCr+sanat%C4%B1+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: turkish miniature painting tutorial",
        "url": "https://www.youtube.com/results?search_query=turkish+miniature+painting+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Batı resmindeki gibi gerçekçi ışık-gölge vererek minyatürün düz dokusunu bozmak.",
      "İlk denemede kalabalık bir savaş veya şölen sahnesine girişmek.",
      "Guajı çok kalın sürüp kuruduktan sonra çatlamasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Klasik figürleri çizmekte zorlanıyorum.",
        "solution": "Günlük yaşamından kendi seçtiğin bir nesneyi veya evcil hayvanı minyatür kurallarıyla yorumlayarak başla."
      },
      {
        "reason": "Boyama sırasında alttaki katman kalkıyor.",
        "solution": "Fırçayı bastırıp sürmek yerine boya damlasını yüzeye hafifçe bırakarak yay."
      },
      {
        "reason": "Çok yavaş ilerliyor, sıkılıyorum.",
        "solution": "Her gün sadece tek bir öğeyi (örneğin yalnızca bir ağaç veya bir bina) bitirmeye odaklan."
      }
    ]
  },
  "cini-bezeme": {
    "shortDescription": "Bisküvi pişirimli karoların üzerine kömür tozuyla desen aktarıp kobalt ve turkuaz sıraltı boyalarla geleneksel motifleri boyarsın. Fırından çıkınca cam gibi parlayan renkler seni karşılar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Bisküvi pişirimli ham çini karo (15x15 cm, 2 adet)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Düz karo üzerinde başlamak, kavisli tabak boyamaktan çok daha kolaydır."
        },
        {
          "item": "Çini tahrir-dolgu fırçası ve parşömen/kömür tozu seti",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Kömür tozu deseni bisküviye çizmeden aktarmayı sağlar ve fırında tamamen yanıp kaybolur."
        },
        {
          "item": "Sıraltı çini boyası başlangıç seti (kobalt, turkuaz, kırmızı, siyah)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Hazır sıvı sıraltı boyalar suyla kolayca incelir."
        },
        {
          "item": "Yerel çini/seramik atölyesinde sırlama ve fırınlama ücreti",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Boyama bittikten sonra parçanı sırlatıp 900-950 derecede pişirtmek için ödenir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kömür tozuyla karo üzerine tek karanfil motifi aktarımı",
      "duration_minutes": 25,
      "materials_needed": "15x15 cm bisküvi karo, delinmiş desen kâğıdı, kömür tozu, siyah tahrir boyası, turkuaz ve kobalt boya, fırça.",
      "home_alternative": "Bisküvi karo almadan önce düz bir kâğıda lale veya karanfil deseni çizip suluboyayla gölgesiz dolgu tekniğini dene.",
      "steps": [
        "Bisküvi karonun tozunu kuru bezle al ve deseni üzerine maskeleme bandıyla tek kenardan sabitle.",
        "Kömür tozu kesesini delikli çizgilerin üzerine hafifçe vurarak deseni karoya aktar.",
        "Siyah tahrir boyasını karıştırıp ince fırçayla kömür noktalarını tek seferde birleştir.",
        "Tahrir kuruduktan sonra daha kalın dolgu fırçasıyla yaprak içlerini kobalt ve turkuazla doldur.",
        "Kenarları kontrol edip boyanmamış boşlukları düzelttikten sonra karoyu kutulayarak fırınlamaya hazırla."
      ],
      "success_criterion": "Kömür tozunun belirlediği hatlar taşırmadan siyah tahrirle çevrelenip içi canlı renkle dolmuşsa ilk karo tamamdır.",
      "expected_outcome": "Sırlanıp fırınlanmaya hazır, klasik motifli 15x15 cm nihale veya duvar karosu.",
      "safety_note": "Kömür tozu ve oksit boya tozlarını soluma; kurşunsuz ve gıdaya uygun sıraltı boyaları tercih et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Desen delme ve eskiz",
        "goal": "Klasik lale-karanfil şablonu hazırla.",
        "duration_minutes": 25,
        "activity": "Aydıngere basit bir karanfil veya nar motifi çiz ve kalın bir iğneyle 1-2 mm aralıklarla çizgiyi del."
      },
      {
        "day": 2,
        "title": "Kömürleme ve tahrir",
        "goal": "Bisküvi yüzeyinde fırça kontrolü kur.",
        "duration_minutes": 30,
        "activity": "İlk karonun üstüne deseni kömürle aktar ve tamamının tahrir çizgisini çek."
      },
      {
        "day": 3,
        "title": "Boyama ve su dengesi",
        "goal": "Leke bırakmadan düz dolgu yap.",
        "duration_minutes": 30,
        "activity": "Fırçaya bol boya alıp damlatma tekniğiyle büyük yaprak alanlarını eşit kalınlıkta doldur."
      },
      {
        "day": 4,
        "title": "Klasik renk geçişi",
        "goal": "Açık-koyu tonlamayı dene.",
        "duration_minutes": 25,
        "activity": "Yaprak diplerine koyu kobalt, uçlara doğru suyla açılmış açık mavi geçişi ver."
      },
      {
        "day": 5,
        "title": "İkinci karo tasarımı",
        "goal": "Tekrar eden geometrik bordür çalış.",
        "duration_minutes": 30,
        "activity": "İkinci karoya köşeli bir geometrik yıldız veya rumi çerçeve deseni aktarıp tahrirle."
      },
      {
        "day": 6,
        "title": "Detay ve rötuş",
        "goal": "Boya taşmalarını temizle.",
        "duration_minutes": 25,
        "activity": "Taşan boya noktalarını kuruduktan sonra keskin maket bıçağı ucuyla nazikçe kazıyıp temizle."
      },
      {
        "day": 7,
        "title": "Fırına hazırlık",
        "goal": "İki karoyu koruyucu paketle.",
        "duration_minutes": 20,
        "activity": "Çalışmaların altını imzala, tozunu üfleyip atölyede sırlama-pişirim sırasına teslim etmek üzere sar."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: evde çini boyama tahrir tekniği",
        "url": "https://www.youtube.com/results?search_query=evde+%C3%A7ini+boyama+tahrir+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: iznik tile painting technique",
        "url": "https://www.youtube.com/results?search_query=iznik+tile+painting+technique",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Fırçayı fazla kuru tutup boyayı sürerek çekmeye çalışmak ve fırça izi bırakmak.",
      "Siyah tahrir boyasını çok kalın sürüp pişirim sonrası kabarmasına yol açmak.",
      "Boya kabını iyice karıştırmadan üstteki sulu kısımla boyamak."
    ],
    "quit_reasons": [
      {
        "reason": "Fırından çıkınca renkler beklediğim gibi olmadı.",
        "solution": "Boyaların pişmeden önceki mat rengiyle piştikten sonraki parlak tonunu gösteren küçük bir test karosu hazırla."
      },
      {
        "reason": "Boya yaptığım sırada parmaklarım deseni dağıtıyor.",
        "solution": "Karoyu döndürülebilir bir tepsi üzerine koy ve elini daima boyanmamış tarafa veya bilek destek tahtasına yasla."
      },
      {
        "reason": "Fırınlama süreci çok bekletiyor.",
        "solution": "Tek parça yerine her seferinde 4-5 küçük karo veya bardak altlığı boyayıp toplu fırına ver."
      }
    ]
  },
  "kati-sanati": {
    "shortDescription": "İnce bir neşterle ebrulu veya renkli kâğıtları dantel gibi oyup başka bir zemine katmanlı biçimde yapıştırırsın. Bıçağın her kıvrımında kâğıt üç boyutlu bir kabartmaya dönüşür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "İnce uçlu neşter / kretuar bıçağı ve 10'lu yedek uç",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kâğıt liflerini yırtmamak için uç köreldikçe hemen değiştirmelisin."
        },
        {
          "item": "A3 kendini iyileştiren kesim matı",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Bıçak ucunun kırılmasını önler ve masanı korur."
        },
        {
          "item": "Boyalı/ebrulu ince katı’ kâğıtları ve nişasta-PVA yapıştırıcı",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "İnce ve uzun lifli kâğıtlar kesim sırasında dağılmaz."
        },
        {
          "item": "İnce uçlu cımbız ve kemik perdahlama çubuğu",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Mikro parçaları el değmeden tutup zemine oturtmayı kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Erkek ve dişi kesimli basit yaprak kartı",
      "duration_minutes": 20,
      "materials_needed": "İki zıt renkte ince kâğıt, koyu fon kartonu, kretuar bıçağı, kesim matı, yapıştırıcı.",
      "home_alternative": "Kretuar bıçağın yoksa küçük nakış makasıyla aynı katı’ oyma fikrini kalın dergi sayfalarında dene.",
      "steps": [
        "Açık renk kâğıdın arka yüzüne 6x6 cm bir kare içine basit beş yapraklı bir çiçek çiz.",
        "Önce en küçük iç boşlukları bıçakla kesip çıkar, böylece kâğıdın dış tutuş direnci kaybolmaz.",
        "Dış çerçeveyi düzgünce keserek hem içi oyulmuş dişi kalıbı hem de çıkan çiçek parçalarını (erkek) ayır.",
        "Dişi kalıbı koyu renk bir fon kartonunun üstüne hizalayıp arkadan çok ince tutkal noktalarıyla yapıştır.",
        "Çıkan çiçek yapraklarını farklı renkten kestiğin parçalarla veya yanına ikiz bir kompozisyon kurarak tamamla."
      ],
      "success_criterion": "Kâğıt lifleri saçaklanmadan temiz kenarlarla oyulmuş ve yapıştırıcı izi kalmadan zemine oturmuşsa hazırsın.",
      "expected_outcome": "Hem pozitif (erkek) hem negatif (dişi) kâğıt oyma mantığını gösteren şık bir tebrik kartı.",
      "safety_note": "Kesim yaparken boşta kalan elini daima bıçağın kesme yönünün arkasında tut ve kullanmadığında bıçağın kapağını kapat."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bıçak değil kâğıt döner",
        "goal": "Kavisli hatları yırtmadan kes.",
        "duration_minutes": 25,
        "activity": "Bir kâğıda dalgalı çizgiler ve daireler çizip kesim matı üzerinde kâğıdı çevirerek temiz kesim çalış."
      },
      {
        "day": 2,
        "title": "İçten dışa oyma",
        "goal": "Oyma sırasını öğren.",
        "duration_minutes": 25,
        "activity": "Basit bir yaprak motifinin önce iç damar boşluklarını, sonra dış sınırını oy."
      },
      {
        "day": 3,
        "title": "Erkek ve dişi uyumu",
        "goal": "İki parçayı da değerlendir.",
        "duration_minutes": 30,
        "activity": "Tek bir kesimden çıkan oyulmuş kâğıdı koyu zemine, içinden çıkan parçaları açık zemine yapıştır."
      },
      {
        "day": 4,
        "title": "Katmanlı çiçek",
        "goal": "Renkleri üst üste bindir.",
        "duration_minutes": 30,
        "activity": "Üç farklı tonda kâğıttan küçülen taç yaprakları kesip katmanlı bir çiçek kur."
      },
      {
        "day": 5,
        "title": "İnce dal geçişi",
        "goal": "Dar köprüleri sağlam tut.",
        "duration_minutes": 25,
        "activity": "Bir servi ve küçük çiçek dalını 2 mm sap genişliğiyle koparmadan oy."
      },
      {
        "day": 6,
        "title": "Temiz yapıştırma",
        "goal": "Kâğıdı dalgalandırmadan sabitle.",
        "duration_minutes": 25,
        "activity": "Dün oyduğun parçayı noktasal tutkal ile arka zemine yerleştirip kitap arasında düzleştir."
      },
      {
        "day": 7,
        "title": "Küçük pano finali",
        "goal": "İlk mini katı’ tablosunu bitir.",
        "duration_minutes": 30,
        "activity": "Sevdiğin bir köşe motifini temiz kartona oturtup kenarlarını paspartu gibi çerçevele."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: katı sanatı nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=kat%C4%B1+sanat%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: paper cutting art papercutting beginner",
        "url": "https://www.youtube.com/results?search_query=paper+cutting+art+papercutting+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kâğıdın ön yüzüne çizim yapıp kurşun kalem izi bırakmak (çizimi daima arkaya yapmalısın).",
      "Körleşmiş bıçak ucuyla bastırıp kâğıdı ezmek ve yırtmak.",
      "Dış çerçeveyi iç detaylardan önce kesip parçayı desteksiz bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "İnce yerler keserken elimden kayıp kopuyor.",
        "solution": "Kesim sırasında bıçağı fazla bastırmak yerine aynı çizgi üzerinden iki hafif geçiş yap."
      },
      {
        "reason": "Kâğıt yapıştırdıktan sonra buruşuyor.",
        "solution": "Çok sulu yapıştırıcılar yerine koyu kıvamlı beyaz PVA veya asitsiz nişasta tutkalını ince noktalar halinde uygula."
      },
      {
        "reason": "Desen çizmek bana zor geliyor.",
        "solution": "Hazır klasik motif şablonlarını kâğıdın arkasına kopyalayarak yalnızca oyma ve renk uyumuna odaklan."
      }
    ]
  },
  "ahsap-kalipla-yazma-baski": {
    "shortDescription": "El oyması ahşap kalıpları doğal boyaya batırıp pamuklu kumaşa bastırarak kendi masa örtünü, fularını veya bez çantanı tasarlarsın. Kalıp her dokunuşta ritmik bir desen üretir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 0.8,
      "physical_movement": 0.3,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "El oyması küçük ıhlamur ağacı baskı kalıbı (2 motif)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Başlangıç için kenar bordürü ve orta çiçek kalıbı harika uyum sağlar."
        },
        {
          "item": "Su bazlı kumaş baskı boyası seti ve sünger boya tamponu",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Boya tepsisine ince bir sünger sermek kalıba fazla boya dolmasını önler."
        },
        {
          "item": "Ham pamuklu bez / tülbent ve kalın keçe baskı altlığı",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Altına keçe veya katlanmış havlu sermek ahşabın kumaşa tam oturmasını sağlar."
        },
        {
          "item": "Ihlamur blok ve küçük ahşap oyma bıçağı",
          "is_mandatory": false,
          "approx_cost": 480,
          "note": "Hazır kalıplara alıştıktan sonra kendi desenini oymak istersen edinebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ham bez çanta veya peçeteye tekrarlı kalıp baskısı",
      "duration_minutes": 20,
      "materials_needed": "Ahşap baskı kalıbı, kumaş boyası, düz tabak, ince sünger, keçe altlık, ham bez parça, ütü.",
      "home_alternative": "Ahşap kalıp gelmeden önce ortadan ikiye kestiğin bir patatese basit bir üçgen oyup mutfak havlusuna baskı mantığını dene.",
      "steps": [
        "Masaya kalın keçe veya katlı havluyu ser, üzerine yıkanıp ütülenmiş bez parçasını düzleştir.",
        "Tabağın içindeki süngere az miktarda kumaş boyası yayıp homojen hale getir.",
        "Kalıbı boyalı süngere iki kez hafifçe dokundur ve fazla boyayı kenarından kontrol et.",
        "Kalıbı kumaşa dik indir, üzerine avuç içinle eşit baskı uygula ve kaydırmadan yukarı çek.",
        "Boya tamamen kuruyunca ters yüzünden veya araya yağlı kâğıt koyarak 3 dakika ütüyle sabitle."
      ],
      "success_criterion": "Motifin çizgileri dağılmadan net basılmış ve ütü sonrası eline boya bulaşmıyorsa baskın hazırdır.",
      "expected_outcome": "Yıkanabilir ve günlük kullanılabilir özgün baskılı bez peçete veya çanta.",
      "safety_note": "Sıcak ütüyle sabitleme yaparken buhar ayarını kapat; boyaları kumaştan çıkarmak zordur, önlük giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Boya ve sünger ayarı",
        "goal": "İlk temiz baskıyı al.",
        "duration_minutes": 25,
        "activity": "Küçük bir deneme bezinde az ve çok boyalı baskıları karşılaştırıp doğru sünger nemini bul."
      },
      {
        "day": 2,
        "title": "Ritim ve hizalama",
        "goal": "Düz bir sıra bordür bas.",
        "duration_minutes": 25,
        "activity": "Maskeleme bandı kılavuzu boyunca kalıbı yan yana boşluk bırakmadan 6 kez tekrar et."
      },
      {
        "day": 3,
        "title": "İki renkli katman",
        "goal": "Renkleri üst üste oturt.",
        "duration_minutes": 30,
        "activity": "Önce açık renkle yaprak zeminini bas, 15 dakika bekleyip ikinci kalıpla üst motifi ekle."
      },
      {
        "day": 4,
        "title": "Kumaş çeşitleri",
        "goal": "Tülbent ve kalın keteni kıyasla.",
        "duration_minutes": 25,
        "activity": "İnce tülbent ve kalın ham beze aynı baskıyı yapıp boya emilim farkını gör."
      },
      {
        "day": 5,
        "title": "Küçük ürün projesi",
        "goal": "İki adet Amerikan servis veya çanta bas.",
        "duration_minutes": 35,
        "activity": "Seçtiğin renk paletiyle iki günlük tekstil parçasının tüm yüzeyini tasarla ve bas."
      },
      {
        "day": 6,
        "title": "Sabitleme ve kenar",
        "goal": "Ürünleri yıkanabilir hale getir.",
        "duration_minutes": 20,
        "activity": "Kuruyan baskıları buharsız ütüyle fikse et ve kalıplarını nemli fırçayla hemen temizle."
      },
      {
        "day": 7,
        "title": "Yeni desen eskizi",
        "goal": "Kendi kalıp motifini planla.",
        "duration_minutes": 20,
        "activity": "İleride kullanmak üzere kareli kâğıda 4x4 cm boyutunda iki geometrik baskı motifi çiz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ahşap kalıpla yazma baskı nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=ah%C5%9Fap+kal%C4%B1pla+yazma+bask%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: woodblock printing fabric tutorial",
        "url": "https://www.youtube.com/results?search_query=woodblock+printing+fabric+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kalıbı kumaşın üzerinde sağa sola sallayarak baskı hatlarını bulanıklaştırmak.",
      "İş bittikten sonra ahşap kalıbı su dolu kapta bekletip çatlatmak (hemen silip dik kurutmalısın).",
      "Sentetik kumaş seçip boyanın kaymasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Baskılarım yıkayınca soluyor.",
        "solution": "Kumaşı önceden yıkayıp apreden arındır ve baskı kuruduktan sonra mutlaka 3-5 dakika ütüle."
      },
      {
        "reason": "Boya kalıbın boşluklarını tıkıyor.",
        "solution": "Boyayı süngere az sür ve her 3 baskıda bir kalıp yüzeyini nemli bezle hafifçe al."
      },
      {
        "reason": "Hazır kalıplar pahalı görünüyor.",
        "solution": "Tek bir çok yönlü motif kalıbını 90 derece çevirerek onlarca farklı bordür kombinasyonu üretebilirsin."
      }
    ]
  },
  "geleneksel-golge-tasviri-yapimi": {
    "shortDescription": "Şeffaf hale getirilmiş deri veya parşömenden Karagöz ve Hacivat gibi eklemli tasvirler kesip kök boyalarla renklendirirsin. Arkasından ışık vurduğunda rengârenk karakterler perdede canlanır.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Şeffaf işlenmiş küçük deve/dana derisi veya başlangıç parşömen kartı",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "İlk egzersiz için sert parşömen veya kalın asetatla eklem ve kesim pratiği yapabilirsin."
        },
        {
          "item": "Şeffaf deri/vitray boyaları ve ince fırça seti",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Işığı geçiren yarı saydam boyalar perdede vitray etkisi yaratır."
        },
        {
          "item": "Oyma bıçağı, kesim matı, zımba ve düğümlü eklem ipi/perçin",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Kol ve gövde hareketini sağlayan oynar mafsallar için ince mumlu ip kullanılır."
        },
        {
          "item": "Ahşap oynatma çubukları ve masaüstü beyaz perde düzeneği",
          "is_mandatory": false,
          "approx_cost": 380,
          "note": "Kendi yaptığın tasvirleri evde oynatmak istersen basit bir mukavva sahne kurabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek eklemli ışıklı kuş veya figür tasviri",
      "duration_minutes": 25,
      "materials_needed": "Şeffaf sert asetat/parşömen veya ince deri, kalem, makas/oyma bıçağı, şeffaf boya, iğne ve sağlam iplik.",
      "home_alternative": "Malzeme gelene kadar siyah kartondan hareketli kollu silüet figürü kesip masa lambası önünde perde testi yap.",
      "steps": [
        "Gövde ve hareketli kanat/kol parçasını birbirinin üzerine binecek şekilde şeffaf yüzeye çiz.",
        "Parçaları dikkatlice kesip eklem noktalarını iğne veya ince zımba ile del.",
        "Renkli alanları şeffaf boyayla boya, ince dantel desenlerini ise koyu konturla belirginleştir.",
        "Parçaları üst üste getirip iki taraflı küçük kâğıt pul eşliğinde iplikle bağla ve uçları düğümle.",
        "Arkasında bir el feneri veya telefon ışığı yakıp figürü duvara veya ince beyaz tülbente yaklaştır."
      ],
      "success_criterion": "Işık arkasından vurduğunda renkler parlak görünüyor ve eklemli parça takılmadan dönebiliyorsa ilk tasvirin tamamdır.",
      "expected_outcome": "Hareketli ekleme sahip, perde veya pencere süsü olarak kullanılabilecek renkli bir gölge tasviri.",
      "safety_note": "Sert deri oyarken bıçak kayabilir; kesim matı kullan ve parmaklarını kesim hattından uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Silüet ve eklem mantığı",
        "goal": "Karakter oranlarını çıkar.",
        "duration_minutes": 30,
        "activity": "Kâğıda tek parçadan bir Karagöz veya özgün hayvan figürü çizip eklem yerlerini işaretle."
      },
      {
        "day": 2,
        "title": "Şeffaf kesim alıştırması",
        "goal": "Dış hatları temizce kes.",
        "duration_minutes": 35,
        "activity": "Çizdiğin gövde ve hareketli kol parçasını şeffaf malzeme üzerine aktarıp düzgünce kes."
      },
      {
        "day": 3,
        "title": "İç oyma ve dantel",
        "goal": "Işığın geçeceği boşlukları aç.",
        "duration_minutes": 40,
        "activity": "Kaftan veya şapka üzerine ışığın süzüleceği küçük geometrik delikler ve çizgiler oy."
      },
      {
        "day": 4,
        "title": "Işıklı boyama",
        "goal": "Vitray parlaklığı yakala.",
        "duration_minutes": 35,
        "activity": "Figürü şeffaf boyalarla renklendirip renklerin ışık altında nasıl göründüğünü kontrol et."
      },
      {
        "day": 5,
        "title": "Siyah kontur ve tahrir",
        "goal": "Renkleri birbirinden ayır.",
        "duration_minutes": 30,
        "activity": "Kuruyan boyaların sınırlarına ince siyah çizgiler çekerek perdedeki netliği artır."
      },
      {
        "day": 6,
        "title": "Mafsal ve çubuk bağlantısı",
        "goal": "Figürü hareketli hale getir.",
        "duration_minutes": 35,
        "activity": "Eklemleri mumlu iple düğümle ve sırt kısmına eğimli tutma çubuğu yuvası (nevrekan) aç."
      },
      {
        "day": 7,
        "title": "İlk perde gösterisi",
        "goal": "Gölgeyi ışıkla test et.",
        "duration_minutes": 35,
        "activity": "Bir sandalyeye beyaz tülbent ger, masa lambasını arkaya koyup tasvirini oynatarak aksayan noktaları düzelt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: karagöz tasviri yapımı deri oyma",
        "url": "https://www.youtube.com/results?search_query=karag%C3%B6z+tasviri+yap%C4%B1m%C4%B1+deri+oyma",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: traditional shadow puppet making",
        "url": "https://www.youtube.com/results?search_query=traditional+shadow+puppet+making",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Oynatma çubuğu deliğini ağırlık merkezinden uzak açıp figürün baş aşağı dönmesine neden olmak.",
      "Deriyi boyadıktan hemen sonra ıslak yüzeyi katlayıp lekelenmeye yol açmak.",
      "İç oyma deliklerini çok büyük açıp karakterin iskeletini zayıflatmak."
    ],
    "quit_reasons": [
      {
        "reason": "Gerçek deri oyarken bıçağım körleniyor ve elim ağrıyor.",
        "solution": "Deriyi kesim öncesi hafifçe nemlendirip yumuşat veya ilk figürlerinde kalın şeffaf parşömen/asetat kullan."
      },
      {
        "reason": "Perdede renkler soluk görünüyor.",
        "solution": "Işık kaynağını perdeye çok uzak koyma; tasviri perdeye sıfır yapıştırıp ışığı 40-50 cm geriden ver."
      },
      {
        "reason": "Tek başına oynatması sıkıcı geliyor.",
        "solution": "Yaptığın tasvirleri bir çerçeve içine ışık kutusuyla (shadow box) yerleştirip dekoratif gece lambasına dönüştür."
      }
    ]
  },
  "kagit-yapimi": {
    "shortDescription": "Evdeki atık kâğıtları suyla hamura dönüştürüp ahşap elekten süzerek dokulu, doğal kenarlı yeni kâğıtlar üretirsin. İstersen içine kuru çiçek yaprakları bile katabilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.6,
      "creativity": 0.8,
      "physical_movement": 0.4,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 50,
      "starter_kit": [
        {
          "item": "A5 Ahşap elek ve çerçeve seti (mould & deckle)",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Eski bir fotoğraf çerçevesine sineklik teli zımbalayarak kendi eleğini de yapabilirsin."
        },
        {
          "item": "Geniş dikdörtgen leğen, sünger ve pamuklu bezler (keçe)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Yeni süzdüğün yaş kâğıtları bezlerin arasına devirip kurutacaksın."
        },
        {
          "item": "Pamuk linter veya doğal bitkisel lif/kurutulmuş çiçek paketi",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Evdeki atık kâğıt, yumurta kartonu ve eski notlarla karıştırınca sağlam dokular verir."
        },
        {
          "item": "Ahşap pres tahtası ve işkence mandalı",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Kâğıt yüzeyini daha düz ve pürüzsüz yapmak istediğinde gerekir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Atık kâğıttan dokulu ilk A5 sayfa üretimi",
      "duration_minutes": 25,
      "materials_needed": "2-3 adet eski dosya kâğıdı, su, blender (veya kavanozda çalkalama), geniş leğen, A5 elek çerçevesi, sünger, 2 pamuklu bez.",
      "home_alternative": "Ahşap eleğin yoksa bir tencere kapağının veya tel süzgecin üzerine ince tülbent gerip küçük yuvarlak kâğıt madalyonlar dökebilirsin.",
      "steps": [
        "Eski kâğıtları posta pulu boyutunda yırtıp ılık su dolu kapta 15 dakika yumuşat.",
        "Yumuşayan kâğıdı bol suyla blenderdan geçirip pürüzsüz bir selüloz hamuru elde et.",
        "Hamuru yarıya kadar su dolu geniş leğene dök ve elinle karıştırarak lifleri dağıt.",
        "Çiftli elek-çerçeve setini dikçe leğene daldır, yatay konuma getirip lifleri yakalayarak düzce yukarı kaldır ve süzülmesini bekle.",
        "Üst çerçeveyi çıkar, eleği nemli pamuklu bezin üzerine ters yatırıp süngerle arkadan suyunu çekerek kâğıdı beze aktar."
      ],
      "success_criterion": "Eleği kaldırdığında yırtılmadan bütün bir tabaka halinde bezin üzerinde kalmışsa ilk kâğıdın başarılıdır.",
      "expected_outcome": "Kuruduğunda davetiye, kartpostal veya not defteri kapağı olabilecek doğal pürüzlü kenarlı A5 kâğıt.",
      "safety_note": "Kâğıt hamuru için kullandığın mutfak blenderını işlem sonrası mutlaka bol suyla yıka; zımba veya plastik bantlı kâğıtları hamura katma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk hamur ve süzme",
        "goal": "Su-lif oranını kavra.",
        "duration_minutes": 30,
        "activity": "Sadece beyaz atık kâğıt kullanarak 3 adet sade A5 kâğıt süz ve kurumaya bırak."
      },
      {
        "day": 2,
        "title": "Renkli kağıt karışımı",
        "goal": "Doğal renklendirme yap.",
        "duration_minutes": 25,
        "activity": "Hamura az miktarda renkli peçete veya zerdeçal/kahve telvesi ekleyerek pastel tonlar elde et."
      },
      {
        "day": 3,
        "title": "Botanik eklentiler",
        "goal": "Kuru çiçek ve ot göm.",
        "duration_minutes": 30,
        "activity": "Süzdüğün yaş kâğıtların yüzeyine lavanta, kuru gül yaprağı veya ince ot parçaları serpiştir."
      },
      {
        "day": 4,
        "title": "Tohumlu kâğıt",
        "goal": "Ekilebilir davetiye kâğıdı yap.",
        "duration_minutes": 25,
        "activity": "Hamur yüzeyine küçük fesleğen veya kır çiçeği tohumları yerleştirip ince ikinci bir hamur katıyla ört."
      },
      {
        "day": 5,
        "title": "Kalınlık kontrolü",
        "goal": "İnce yazı kâğıdı ile kalın kartı ayır.",
        "duration_minutes": 25,
        "activity": "Leğene önce az, sonra daha yoğun hamur ekleyip iki farklı kalınlıkta kâğıt üret."
      },
      {
        "day": 6,
        "title": "Pres ve yüzey düzeltme",
        "goal": "Düzgün kuruma sağla.",
        "duration_minutes": 20,
        "activity": "Bezler arasına üst üste dizdiğin kâğıtları ağırlık veya mandalla sıkıştırıp pürüzsüzleştir."
      },
      {
        "day": 7,
        "title": "İlk kartlar ve defter",
        "goal": "Ürettiğin kâğıtları kullan.",
        "duration_minutes": 25,
        "activity": "Kuruyan kâğıtların kıvrılanlarını ılık ütüyle düzleştirip üzerine birkaç satır yazarak mürekkep testini yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: evde kağıt yapımı geri dönüşüm",
        "url": "https://www.youtube.com/results?search_query=evde+ka%C4%9F%C4%B1t+yap%C4%B1m%C4%B1+geri+d%C3%B6n%C3%BC%C5%9F%C3%BCm",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to make handmade paper from recycled paper",
        "url": "https://www.youtube.com/results?search_query=how+to+make+handmade+paper+from+recycled+paper",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kâğıdı kururken bezden erken çekip yırtmak.",
      "Kurumuş pürüzlü kâğıtta dolma kalem mürekkebinin dağılmasını önlemek için nişasta veya jelatin haşılı eklemeyi unutmak.",
      "Hamur içindeki tel zımba ve plastik etiketleri ayıklamadan blendera atmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kâğıtlarım kuruyunca dalga dalga bükülüyor.",
        "solution": "Kâğıdı havada serbest değil, bez arasında üzerine ağır kitaplar koyarak kurut veya cam yüzeye yapıştırıp kurumasını bekle."
      },
      {
        "reason": "Ortalık çok ıslanıyor ve toplanması zor.",
        "solution": "Leğeni banyo zeminine ya da geniş bir mutfak tepsisi içine koyup tek seferde 5-6 yaprak üret."
      },
      {
        "reason": "Üzerine yazdığım mürekkep dağılıyor.",
        "solution": "Hamur suyuna bir tatlı kaşığı mısır nişastası veya beyaz tutkal damlatarak mürekkep emilimini azalt."
      }
    ]
  },
  "pop-up-kart-muhendisligi": {
    "shortDescription": "Sadece kesim ve katlama açılarıyla iki boyutlu kartonu açıldığı anda yükselen üç boyutlu mekanizmalara dönüştürürsün. Kartı her açışta küçük bir kâğıt mimarisi hareketlenir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 80,
      "starter_kit": [
        {
          "item": "250-300 gr renkli karton seti (A4, 20 yaprak)",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Normal yazıcı kâğıdı mekanizmayı taşımaz; 250 gr karton dik duruş sağlar."
        },
        {
          "item": "Maket bıçağı, metal cetvel ve A4 kesim matı",
          "is_mandatory": true,
          "approx_cost": 290,
          "note": "Plastik cetvel bıçakla kesilebilir, mutlaka metal cetvel kullan."
        },
        {
          "item": "Kırım kalemi (kemik katlayıcı) ve beyaz tutkal / çift taraflı bant",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Katlama yerlerinden önce boş tükenmez kalem veya kırım kalemiyle iz geçmek çatlamayı önler."
        },
        {
          "item": "Fineliner kalem seti ve pergel",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "İç mekân çizimlerini renklendirip açılı çizimler yapmak istersen ekleyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Paralel katlı V-kıvrımlı 3D kutu ve ağaç kartı",
      "duration_minutes": 20,
      "materials_needed": "2 adet A5 karton, cetvel, kurşun kalem, makas veya maket bıçağı, yapıştırıcı.",
      "home_alternative": "Kalın kartonun yoksa eski bir ayakkabı kutusunun ince kapağı veya dosya kartonuyla aynı paralel kesim mekanizmasını test edebilirsin.",
      "steps": [
        "İlk kartonu ortadan ikiye katlayıp kat izini cetvelle keskinleştir.",
        "Kat çizgisi üzerine ortalanmış, birbirine 3 cm aralıklı ve 4 cm derinliğinde iki paralel kesik at.",
        "Kesik şeridi kartonun içine doğru ters katlayıp kartı açtığında öne fırlayan bir basamak oluştur.",
        "Ön yüzüne çizdiğin küçük bir ev veya pasta figürünü bu basamağın sadece dikey ön yüzüne yapıştır.",
        "Dışarıdan kesik görünmemesi için aynı boyutta ikinci bir kartonu kapak olarak arkasına yapıştır."
      ],
      "success_criterion": "Kart kapandığında iç figür dümdüz ezilip tamamen saklanıyor, açıldığında ise dik duruyorsa mekanizma doğru çalışıyordur.",
      "expected_outcome": "Açıldığında figürün öne fırladığı, dışı temiz kapaklı bir 3D tebrik kartı.",
      "safety_note": "Metal cetvelin parmaklarını kesim hattına yaklaştırmamaya dikkat et ve bıçağı tek seferde bastırmak yerine iki hafif çekişte kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Paralel kutu basamağı",
        "goal": "Temel 90 derecelik yükseltiyi öğren.",
        "duration_minutes": 20,
        "activity": "Bir kartonda farklı derinliklerde üç paralel kesik atıp merdiven basamağı görünümü kur."
      },
      {
        "day": 2,
        "title": "V-kıvrım mekanizması",
        "goal": "Açılı fırlayan parça üret.",
        "duration_minutes": 20,
        "activity": "Ayrı kesilen üçgen katlı bir V-şeridini merkez çizgisine 45 derece açıyla yapıştırıp hareketini test et."
      },
      {
        "day": 3,
        "title": "Konuşan gaga tekniği",
        "goal": "Ağız veya yaprak gibi açılan kat kur.",
        "duration_minutes": 20,
        "activity": "Tek kesiğe çapraz iki üçgen kat izi vererek kart açılınca açılan bir kuş gagası yap."
      },
      {
        "day": 4,
        "title": "Katmanlı sahne",
        "goal": "Birden çok basamağı hizala.",
        "duration_minutes": 25,
        "activity": "Önde çit, ortada ağaç, arkada dağ olacak şekilde 3 katmanlı küçük bir doğa kartı kur."
      },
      {
        "day": 5,
        "title": "Çekme şeridi (Pull-tab)",
        "goal": "Dışarıdan çekince hareket eden parça ekle.",
        "duration_minutes": 25,
        "activity": "Kenardan çekilen bir şerit yardımıyla kayan veya dönen tek bir mekanik detay yap."
      },
      {
        "day": 6,
        "title": "Kapak ve ölçü kontrolü",
        "goal": "Taşmayan temiz dış kapak bitir.",
        "duration_minutes": 15,
        "activity": "Önceki projelerden birine dış kapak giydirip kenar taşmalarını maket bıçağıyla düzle."
      },
      {
        "day": 7,
        "title": "Özgün hediye kartı",
        "goal": "İki mekanizmayı tek kartta birleştir.",
        "duration_minutes": 25,
        "activity": "Sevdiğin birine vermek üzere bir V-kıvrım ve bir paralel basamak içeren eksiksiz bir kart bitir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: pop up kart yapımı mekanizmaları",
        "url": "https://www.youtube.com/results?search_query=pop+up+kart+yap%C4%B1m%C4%B1+mekanizmalar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: pop up card engineering basic mechanisms",
        "url": "https://www.youtube.com/results?search_query=pop+up+card+engineering+basic+mechanisms",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kartonun lif yönünü dikkate almayıp kıvrım yerlerinin pütürlü yırtılmasına yol açmak.",
      "Figürün tabanını kat çizgisine göre simetrik hizalamadan yapıştırıp kartın kapanmasını engellemek.",
      "Çok ince (80 gr) fotokopi kâğıdı kullanıp mekanizmanın sarkmasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kartı kapatınca içindeki parça buruşuyor.",
        "solution": "Katlanacak mekanizmaları önce ince bir müsvedde kâğıtla deneme kesimi yapıp sonra asıl kartona aktar."
      },
      {
        "reason": "Açı hesapları kafamı karıştırıyor.",
        "solution": "Karmaşık geometriler yerine ilk 3 projende yalnızca paralel basamak ve V-kıvrım ikilisini kullan."
      },
      {
        "reason": "Dışarıdan kesik izleri görünüyor.",
        "solution": "İç mekanizmayı her zaman daha kalın veya farklı renkte bir dış kapak kartonuyla kaplayarak gizle."
      }
    ]
  },
  "kagit-maketcilik": {
    "shortDescription": "Düz kâğıt şablonlarını kesip katlayarak binalar, araçlar veya geometrik hayvan heykelleri inşa edersin. Tek bir makas ve tutkal ile masaüstünde üç boyutlu modeller yükselir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.6,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "A3 kesim matı, metal cetvel ve maket bıçağı",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Düz hatları cetvelle kesmek parçaların birbirine kusursuz oturmasını sağlar."
        },
        {
          "item": "180-220 gr mat maket kartonu (25 yaprak)",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Ev yazıcısının sıkışmadan basabileceği en ideal kalınlık 180-200 gramdır."
        },
        {
          "item": "İnce uçlu PVA beyaz tutkal ve düz uçlu cımbız",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Cımbız, kapanan son kulakçıkları içeriden bastırıp tutturmak için çok işe yarar."
        },
        {
          "item": "Kenar rötuşu için renkli keçeli kalem seti",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Kesilen beyaz kâğıt kenarlarını aynı renge boyayarak birleşim izlerini gizleyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "10 kulakçıklı mini ev veya low-poly elmas modeli",
      "duration_minutes": 25,
      "materials_needed": "180-200 gr karton, şablon çıktısı veya elle çizilmiş açılım, cetvel, kırım kalemi, makas/bıçak, beyaz tutkal.",
      "home_alternative": "Yazıcın yoksa milimetrik veya kareli kâğıda 4x4 cm yüzlü bir küp ve piramit çatısı çizip ince kartona aktarabilirsin.",
      "steps": [
        "Şablondaki tüm düz kat çizgilerini cetvel ve bitmiş tükenmez kalemle bastırarak izle.",
        "Dış kesim hatlarını ve yapıştırma kulakçıklarını düzgünce kesip çıkar.",
        "Kulakçıkların sivri köşelerini hafifçe çapraz kes ki birleşim köşelerinde üst üste binip şişlik yapmasın.",
        "Katları dağ (dışa) ve vadi (içe) yönüne göre önceden kırıp provasını yap.",
        "Kulakçıklara ince şerit halinde tutkal sürüp karşılık gelen kenarı 15 saniye tutarak parçayı kapat."
      ],
      "success_criterion": "Birleşim yerlerinde açık boşluk kalmamışsa ve model masada devrilmeden duruyorsa ilk hacmin tamamdır.",
      "expected_outcome": "Masaüstünde sergilenebilecek düzgün köşeli küçük bir kâğıt mimari veya geometrik obje.",
      "safety_note": "Süper yapıştırıcı (japon) yerine yavaş kuruyan PVA tutkal kullan ki hizalama hatasında birkaç saniye düzeltme payın olsun."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk geometrik küp",
        "goal": "İz açma ve kulakçık birleştirmeyi çöz.",
        "duration_minutes": 25,
        "activity": "Sadece 6 yüzlü basit bir küp açılımını kes, kıvır ve sıfır boşlukla birleştir."
      },
      {
        "day": 2,
        "title": "Eğimli çatı ve prizma",
        "goal": "Açılı yüzeyleri birleştir.",
        "duration_minutes": 30,
        "activity": "Üçgen veya çokgen prizmalı basit bir minyatür kulübe maketi çıkar."
      },
      {
        "day": 3,
        "title": "Kenar renklendirme",
        "goal": "Birleşim çizgilerini görünmez yap.",
        "duration_minutes": 30,
        "activity": "Renkli bir baskı şablonunun kenarlarını pastel veya keçeli kalemle boyayıp küçük bir aksesuar yap."
      },
      {
        "day": 4,
        "title": "Silindir ve kavis",
        "goal": "Yuvarlak kâğıt formu oluştur.",
        "duration_minutes": 35,
        "activity": "Kâğıdı masa kenarından çekip kıvırarak fener, baca veya roket gövdesi gibi silindirik bir parça yap."
      },
      {
        "day": 5,
        "title": "Low-poly hayvan başlangıcı",
        "goal": "Numaralı kulakçık takibi yap.",
        "duration_minutes": 40,
        "activity": "20-30 parçalı basit bir low-poly tilki veya kedi şablonunu kesip numaralarına göre grupla."
      },
      {
        "day": 6,
        "title": "Gövde montajı",
        "goal": "Üçgen yüzeyleri sabırla bağla.",
        "duration_minutes": 45,
        "activity": "Low-poly modelin ana parçalarını baştan kuyruğa doğru sırayla yapıştır."
      },
      {
        "day": 7,
        "title": "Son kapama ve sergileme",
        "goal": "İlk büyük maketini bitir.",
        "duration_minutes": 35,
        "activity": "Son taban parçasını kapat, taşan tutkal izlerini temizle ve modeli bir altlığa oturt."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: papercraft kağıt maket yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=papercraft+ka%C4%9F%C4%B1t+maket+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: papercraft low poly tips for beginners",
        "url": "https://www.youtube.com/results?search_query=papercraft+low+poly+tips+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bütün şablon parçalarını en baştan kesip karıştırmak (parçaları numarasına göre gruplayarak veya sırayla kesmelisin).",
      "Katlama izi açmadan kıvırıp kenarları zikzaklı bükmek.",
      "Kulakçığa gereğinden fazla tutkal sürüp ek yerinden dışarı taşırmak."
    ],
    "quit_reasons": [
      {
        "reason": "100 parçalık maket çok uzun sürüyor, bitmiyor.",
        "solution": "Başlangıç için 1-3 sayfalık basit low-poly figürler veya mini binalar seç; küçük başarılar motivasyonunu yüksek tutar."
      },
      {
        "reason": "Tutkal elimde kuruyup kâğıdı kirletiyor.",
        "solution": "Tutkalı ince bir kürdan ucuyla sürüp yanında nemli bir bez bulundur."
      },
      {
        "reason": "Parçalar birbirine denk gelmiyor.",
        "solution": "Çıktı alırken yazıcı ayarında 'sayfaya sığdır' yerine mutlaka '%100 ölçek' seçeneğini işaretle."
      }
    ]
  },
  "kagit-kolaj": {
    "shortDescription": "Eski dergiler, gazete parçaları ve dokulu kâğıtları kesip yırtarak bambaşka, sürreal ya da grafik kompozisyonlar kurarsın. Çizim yeteneği gerektirmeden görsel hikâyeler anlatmanın en özgür yoludur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.7,
      "creativity": 1,
      "physical_movement": 0.1,
      "discovery_curation": 0.8,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 40,
      "starter_kit": [
        {
          "item": "Eski dergi/broşür arşivi ve renkli dokulu kâğıt paketi",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Sahaflardan alınan eski dergiler harika renk ve retro doku kaynağıdır."
        },
        {
          "item": "Küçük detay makası, maket bıçağı ve kesim altlığı",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "İç boşlukları oymak için sivri uçlu küçük bir nakış makası veya bıçak çok rahatlatır."
        },
        {
          "item": "Asitsiz stick yapıştırıcı ve kalın sayfalı resim defteri",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Kaliteli stick yapıştırıcı ince dergi sayfalarını ıslatıp buruşturmaz."
        },
        {
          "item": "Düz uçlu cımbız ve kâğıt rulosu",
          "is_mandatory": false,
          "approx_cost": 140,
          "note": "Yapıştırılan parçaların altındaki hava kabarcıklarını düzeltmek için kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Yalnızca 3 parçalı sürreal A5 kolaj kartı",
      "duration_minutes": 20,
      "materials_needed": "2-3 eski dergi veya broşür, makas, stick yapıştırıcı, A5 karton veya kalın defter sayfası.",
      "home_alternative": "Dergin yoksa evdeki ambalaj kutuları, eski faturalar, biletler ve gazete kupürleriyle hemen başlayabilirsin.",
      "steps": [
        "Dergiden zemin olacak bir gökyüzü, oda veya duvar dokusu seçip A5 karton boyutuna kes.",
        "Ölçeği tamamen farklı iki nesne veya figür bulup kenarlarından temizce kes.",
        "Yapıştırıcıyı açmadan önce bu üç parçayı karton üzerinde en az 4 farklı yerleşimde dene.",
        "Seçtiğin yerleşimin fotoğrafını çekip önce zemin, sonra ön parçaları stick yapıştırıcıyla sabitle.",
        "Parçaların üzerine temiz bir müsvedde kâğıt koyup parmaklarınla bastırarak kenarları düzleştir."
      ],
      "success_criterion": "Parçalar arasında boşluk veya kalkık köşe kalmadan beklenmedik bir hikâye hissi oluştuysa ilk kolajın tamamdır.",
      "expected_outcome": "Çerçevelenebilir veya günlük kapağı yapılabilecek özgün bir A5 kolaj çalışması.",
      "safety_note": "Sahaftan gelen eski dergileri kullanmadan önce tozunu hafifçe sil; maket bıçağı kullanırken altında koruyucu mat bulundur."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Av ve arşiv",
        "goal": "Malzeme havuzu oluştur.",
        "duration_minutes": 20,
        "activity": "Eski dergi ve gazeteleri tarayıp hoşuna giden renk bloklarını, nesneleri ve tipografileri kesip ayır."
      },
      {
        "day": 2,
        "title": "Yalnızca üç parça",
        "goal": "Az öğeyle güçlü etki kur.",
        "duration_minutes": 15,
        "activity": "Sadece 3 kesilmiş parça kullanarak boşluk bırakmayı öğreten minimalist bir kolaj yap."
      },
      {
        "day": 3,
        "title": "El yırtması dokular",
        "goal": "Makassız organik kenarlar dene.",
        "duration_minutes": 15,
        "activity": "Kâğıtları elinle yırtarak dağ, dalga veya bulut katmanları oluşturan bir manzara kur."
      },
      {
        "day": 4,
        "title": "Tek renk (Monokrom)",
        "goal": "Renk uyumu çalış.",
        "duration_minutes": 20,
        "activity": "Yalnızca mavi veya yeşil tonlardaki kâğıt ve fotoğraf kırpıntılarından doku ağırlıklı bir sayfa hazırla."
      },
      {
        "day": 5,
        "title": "Geometrik kesimler",
        "goal": "Cetvel ve dairelerle oyna.",
        "duration_minutes": 20,
        "activity": "Bir manzara fotoğrafını ince şeritlere veya dairelere bölüp kaydırarak soyutlaştır."
      },
      {
        "day": 6,
        "title": "Tipografi ve kelime",
        "goal": "Metinle görseli konuştur.",
        "duration_minutes": 15,
        "activity": "Başlıklardan seçtiğin iki-üç kelimeyi görsel bir figürle birleştirip afiş tadında kart oluştur."
      },
      {
        "day": 7,
        "title": "Küçük seri finali",
        "goal": "Birbiriyle uyumlu iki kart bitir.",
        "duration_minutes": 20,
        "activity": "Aynı renk paletini paylaşan ikili bir kartpostal kolaj seti hazırlayıp imzala."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: analog kağıt kolaj teknikleri",
        "url": "https://www.youtube.com/results?search_query=analog+ka%C4%9F%C4%B1t+kolaj+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: analog paper collage art for beginners",
        "url": "https://www.youtube.com/results?search_query=analog+paper+collage+art+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kesilen parçaları düzenlemeden hemen yapıştırıp kompozisyonu kilitlemek.",
      "Kenarları tam yapıştırmayıp kuruyunca köşelerin kıvrılmasına neden olmak.",
      "Tek sayfaya çok fazla görsel doldurup odak noktasını kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Yaptığım kolajlar rastgele yapıştırılmış gibi duruyor.",
        "solution": "Önce bir odak nesnesi seç, geri kalan parçaların boyutunu ve rengini ona hizmet edecek şekilde kısıtla."
      },
      {
        "reason": "İstediğim tarzda dergi bulamıyorum.",
        "solution": "Dergi görselleri yerine kendi boyadığın guaj kâğıt parçaları, ambalaj kâğıtları ve eski kitap sayfalarını birleştir."
      },
      {
        "reason": "Kesim işi çok uzun sürüyor.",
        "solution": "Haftada bir akşam 20 dakikanı yalnızca televizyon veya müzik eşliğinde figür kesip arşivlemeye ayır."
      }
    ]
  },
  "ani-albumu-tasarimi-scrapbooking": {
    "shortDescription": "Fotoğraflarını konser biletleri, kurutulmuş çiçekler ve el yazısı notlarla birleştirip zaman kapsülü gibi saklayacağın sayfalar tasarlarsın. Dijital galeride kaybolan anıların elle tutulur bir kitaba dönüşür.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.6,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.8,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "Kalın yapraklı spiralli veya ciltli kraft/beyaz anı defteri",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Katmanlı eklemelerde defterin şişmemesi için spiralli veya geniş sırtlı albümler daha rahattır."
        },
        {
          "item": "Asitsiz çift taraflı bant, fotoğraf köşeliği ve makas",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Asitsiz yapıştırıcılar fotoğrafların yıllar içinde sararmasını önler."
        },
        {
          "item": "Desenli fon kartonları, washi bant ve etiket seti",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Birkaç renk uyumlu fon kartonu ve 2-3 rulo kağıt bant hemen sayfa düzeni kurmanı sağlar."
        },
        {
          "item": "Köşe yuvarlama zımbası ve jel kalemler",
          "is_mandatory": false,
          "approx_cost": 210,
          "note": "Koyu kraft kâğıtlar üzerine beyaz jel kalemle tarih ve not yazmak çok şık durur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek bir seyahat veya gün anısı sayfası tasarımı",
      "duration_minutes": 20,
      "materials_needed": "1-2 basılı fotoğraf, defter, kraft veya desenli altlık kâğıt, washi bant, çift taraflı bant, kalem.",
      "home_alternative": "Özel albümün gelene kadar evdeki herhangi bir defter sayfasına dergi kâğıdı, eski bir bilet ve el yazısı notla ilk sayfayı dene.",
      "steps": [
        "Fotoğrafın boyutundan her kenarı 1 cm daha büyük bir altlık kâğıdı kesip sayfanın üst soluna yerleştir.",
        "Fotoğrafı çift taraflı bantla bu altlığın ortasına sabitle, istersen bir köşesini washi bantla tuttur.",
        "Yanına o günden kalan bileti, kurutulmuş yaprağı veya harita parçasını hafifçe üst üste bindirerek yapıştır.",
        "Alt kısma farklı tonda küçük bir not kâğıdı yerleştirip tarih, yer ve kısa bir anı cümlesi yaz.",
        "Sayfayı kapatmadan önce kalan fazla yapışkan izlerini kontrol et."
      ],
      "success_criterion": "Fotoğraf, eşlikçi anı nesnesi ve yazı bloğu sayfada dengeli bir üçgen oluşturuyorsa ilk sayfan tamamdır.",
      "expected_outcome": "Yıllar sonra bakıldığında o günü canlı biçimde hatırlatan ilk anı albümü sayfası.",
      "safety_note": "Termal fiş ve biletlerin yazısı zamanla silinir; önemli bir anı fişini taratıp çıktısını koymak veya üzerini doğrudan bantlamamak (asitsiz şeffaf cepte tutmak) ömrünü uzatır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Anı kutusu ve tema",
        "goal": "İlk albümünün konusunu seç.",
        "duration_minutes": 15,
        "activity": "Çekmecelerdeki biletleri, kartpostalları topla ve tek bir gezi ya da mevsim teması belirle."
      },
      {
        "day": 2,
        "title": "İlk sayfa düzeni",
        "goal": "Fotoğrafı altlıkla çerçevele.",
        "duration_minutes": 20,
        "activity": "Tek fotoğraf ve bir tarih notu içeren sade açılış sayfasını tamamla."
      },
      {
        "day": 3,
        "title": "Çoklu fotoğraf ızgarası",
        "goal": "İki veya üç kareyi aynı sayfada dengele.",
        "duration_minutes": 20,
        "activity": "Benzer boyutta kestiğin 2-3 fotoğrafı aynı hizada dizip kenarlarını washi bantla ayır."
      },
      {
        "day": 4,
        "title": "Gizli cep ve zarf",
        "goal": "Sayfaya etkileşimli alan ekle.",
        "duration_minutes": 20,
        "activity": "Kâğıttan küçük bir üçgen köşe zarf katlayıp içine ekstra not kartları ve biletleri yerleştir."
      },
      {
        "day": 5,
        "title": "Tipografi ve başlık",
        "goal": "Sayfaya belirgin bir başlık kur.",
        "duration_minutes": 15,
        "activity": "Dergilerden kestiğin harflerle veya büyük el yazısıyla sayfanın üst başlığını oluştur."
      },
      {
        "day": 6,
        "title": "Doku ve el yapımı süs",
        "goal": "Yırtma kâğıt ve düğme/ip kullan.",
        "duration_minutes": 20,
        "activity": "Kenarlarını elinle yırttığın şerit kâğıtlarla sayfaya doğal bir sınır çizgisi ekle."
      },
      {
        "day": 7,
        "title": "İçindekiler ve kapak",
        "goal": "Bölümü tamamla.",
        "duration_minutes": 20,
        "activity": "Yaptığın sayfaları gözden geçir, eksik tarihleri ekle ve albüm kapağına küçük bir isim etiketi yapıştır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: scrapbook anı defteri yapımı fikirleri",
        "url": "https://www.youtube.com/results?search_query=scrapbook+an%C4%B1+defteri+yap%C4%B1m%C4%B1+fikirleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: scrapbooking layout ideas for beginners",
        "url": "https://www.youtube.com/results?search_query=scrapbooking+layout+ideas+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her boşluğu sticker ile doldurup fotoğrafı geri planda boğmak.",
      "Termal kasa fişlerinin üzerine şeffaf koli bandı çekip yazının birkaç ayda tamamen silinmesine yol açmak.",
      "Yılların birikmiş yüzlerce fotoğrafını tek seferde düzenlemeye kalkıp yorulmak."
    ],
    "quit_reasons": [
      {
        "reason": "Süsleme malzemeleri çok pahalı ve çabuk bitiyor.",
        "solution": "Hazır sticker paketleri yerine dergi kesimleri, kargo kağıtları, kahve lekeli not kâğıtları ve evde kalan kurdeleleri kullan."
      },
      {
        "reason": "Defter şişip kapanmıyor.",
        "solution": "Spiralli veya halka mekanizmalı klasör defterlere geç, ayrıca kalın süsleri her sayfada aynı köşeye yığma."
      },
      {
        "reason": "El yazım güzel değil diye not yazmaktan çekiniyorum.",
        "solution": "Notlarını küçük kartlara bilgisayar çıktısı olarak alıp kesebilir veya sadece 3-4 kelimelik kısa etiketler yazabilirsin."
      }
    ]
  },
  "ekslibris-tasarimi": {
    "shortDescription": "Kitaplarının iç kapağına yapıştıracağın, üzerinde adının ve kişisel bir simgenin yer aldığı özel mülkiyet mühürleri oyup basarsın. Her kitap kapağında sana ait küçük bir sanat eseri yaşar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 90,
      "starter_kit": [
        {
          "item": "Yumuşak kauçuk/linolyum baskı plakası (A6, 2 adet) ve oyma bıçağı seti",
          "is_mandatory": true,
          "approx_cost": 360,
          "note": "Yumuşak kauçuk bloklar elini hiç yormadan çok keskin hatlar oymanı sağlar."
        },
        {
          "item": "Su bazlı blok baskı mürekkebi (siyah) ve kauçuk merdane (brayer)",
          "is_mandatory": true,
          "approx_cost": 340,
          "note": "Mürekkebi düz bir cam veya akrilik plaka üzerinde merdaneyle incelterek sürersin."
        },
        {
          "item": "160-200 gr baskı kâğıdı ve aydınger kopya kâğıdı",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Ekslibrisler genelde 7x10 cm gibi küçük etiketler halinde basılıp kitap içine yapıştırılır."
        },
        {
          "item": "Baren baskı aparatı veya tahta kaşık",
          "is_mandatory": false,
          "approx_cost": 160,
          "note": "Evdeki pürüzsüz bir tahta kaşık baskı presi işini ücretsiz görür."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Büyük beyaz okul silgisinden baş harfli mini mühür",
      "duration_minutes": 20,
      "materials_needed": "Yumuşak kauçuk blok (veya büyük dikdörtgen silgi), oyma ucu, aydınger, kurşun kalem, ıstampa veya blok mürekkebi, kâğıt.",
      "home_alternative": "Linolyum seti almadan önce büyük bir kurşun kalem silgisi ve maket bıçağıyla harfsiz küçük bir yaprak mührü hemen oyabilirsin.",
      "steps": [
        "Aydıngere 5x7 cm boyutunda bir çerçeve içine kendi baş harfini ve yanında basit bir kitap veya ağaç figürü çiz.",
        "Aydıngeri yüzü bloğa bakacak şekilde ters çevir ve üstünden kalemle tarayarak görüntüyü ayna tersiyle bloğa aktar.",
        "Harf ve çizgilerin kalması için etrafındaki boşlukları V-uçlu oyma bıçağıyla 1-2 mm derinlikte oy.",
        "Merdaneyle incelttiğin siyah mürekkebi (veya ıstampayı) sadece yüksekte kalan kabartma yüzeylere eşitçe sür.",
        "Üzerine baskı kâğıdını yerleştirip tahta kaşığın arkasıyla her yerine daireler çizerek bastır ve kâğıdı yavaşça kaldır."
      ],
      "success_criterion": "Harf baskıda okunur (düz) çıkıyor ve zemin temiz kalıyorsa ekslibris mantığını çözmüşsün demektir.",
      "expected_outcome": "Kendi kitaplarının ilk sayfasına yapıştırabileceğin imzalı ilk kitap mühür baskın.",
      "safety_note": "Oyma bıçağını asla diğer elinin parmaklarına doğru sürme; bloğu bir kaydırmaz altlık veya tahta dayanaktan destekleyerek oy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Fikir ve eskiz",
        "goal": "Kişisel kitap sembolünü belirle.",
        "duration_minutes": 25,
        "activity": "Seni temsil eden 3 küçük sembol (örneğin kedi, kahve, dağ) ile 'EX LIBRIS + Adın' yerleşim eskizleri çiz."
      },
      {
        "day": 2,
        "title": "Silgi veya küçük blok pratiği",
        "goal": "Oyma uçlarının kalınlığını tanı.",
        "duration_minutes": 25,
        "activity": "Küçük bir parça üzerinde V ve U uçlarla ince çizgi, nokta ve doku denemeleri yap."
      },
      {
        "day": 3,
        "title": "Ters aktarım",
        "goal": "Yazıyı kalıba hatasız ters geçir.",
        "duration_minutes": 20,
        "activity": "Seçtiğin 7x10 cm ekslibris tasarımını aydıngerle kalıba ters aktarıp su geçirmez kalemle netleştir."
      },
      {
        "day": 4,
        "title": "Ana hatları oyma",
        "goal": "Harfleri ve ana figürü ayır.",
        "duration_minutes": 35,
        "activity": "Önce yazı çevresini ve hassas konturları ince uçla oyarak koruma sınırı aç."
      },
      {
        "day": 5,
        "title": "Zemin boşaltma ve doku",
        "goal": "Geniş boşlukları temizle.",
        "duration_minutes": 30,
        "activity": "Geniş U-uçla boşlukları oy; istersen arka planda hafif yatay oyma dokuları (chatter) bırak."
      },
      {
        "day": 6,
        "title": "Test baskısı ve rötuş",
        "goal": "İstenmeyen mürekkep izlerini al.",
        "duration_minutes": 25,
        "activity": "İlk iki test baskısını yapıp kağıda değen yüksek kalmış noktacıkları tekrar oyarak temizle."
      },
      {
        "day": 7,
        "title": "Numaralı seri baskı",
        "goal": "Kitapların için 10 adet baskı al.",
        "duration_minutes": 30,
        "activity": "Temiz kâğıtlara 10 adet ekslibris bas, altlarına kurşun kalemle 1/10..10/10 yazıp imzala."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: linol baskı ekslibris yapımı",
        "url": "https://www.youtube.com/results?search_query=linol+bask%C4%B1+ekslibris+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: linocut ex libris bookplate tutorial",
        "url": "https://www.youtube.com/results?search_query=linocut+ex+libris+bookplate+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Harfleri kalıba düz yazıp baskıda aynalanmış ters harfler elde etmek.",
      "Sert ve soğuk linolyumu ısıtmadan oymaya çalışıp bıçağı kaydırmak.",
      "Yazı büyüklüğünü çok küçük seçip harf içindeki boşlukları oyarken kırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Harf oymak bana çok zor geliyor.",
        "solution": "İlk kalıplarında yazı yerine yalnızca güçlü bir kişisel simge oy ve adını altına kurşun kalemle elle yaz."
      },
      {
        "reason": "Baskıda zemin lekeli çıkıyor.",
        "solution": "Mürekkebi az sür, kâğıdı kalıbın üstüne serdikten sonra kaydırmadan kaşıkla eşit basınç uygula."
      },
      {
        "reason": "Sert linolyum parmaklarımı acıtıyor.",
        "solution": "Sert gri linolyum yerine tereyağı gibi kesilen pembe/beyaz yumuşak kauçuk baskı bloklarını seç."
      }
    ]
  },
  "kagit-rolyef": {
    "shortDescription": "Aynı resmin birden fazla kopyasını katman katman kesip bombelendirerek ve şeffaf silikonla üst üste yapıştırarak düz bir baskıyı gerçek derinliğe sahip üç boyutlu bir tabloya dönüştürürsün.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "Aynı görselin 5-6 adet kaliteli kuşe veya mat poster çıktısı",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "İlk proje için A5 boyutunda belirgin çiçek veya manzara görseli seçmek işini kolaylaştırır."
        },
        {
          "item": "İnce uçlu makas, kretuar bıçağı ve kesim matı",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Düzgün hatlar için kâğıdı bıçağın altında çevirerek kesersin."
        },
        {
          "item": "Şeffaf silikon tüp yapıştırıcı ve şekillendirme (embossing) çubuğu",
          "is_mandatory": true,
          "approx_cost": 190,
          "note": "Silikon hem boşluk doldurup yükseklik verir hem de kuruyunca saydamlaşır."
        },
        {
          "item": "Derinlikli 3D kutu çerçeve",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Tamamlanan eseri tozdan korumak ve sergilemek için derin çerçeve gerekir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 katmanlı küçük çiçek veya vazo rölyefi",
      "duration_minutes": 25,
      "materials_needed": "Aynı görselden 4 adet küçük baskı, kesim altlığı, bıçak/makas, yuvarlak uçlu kalem arkası (form verme), şeffaf silikon, koyu kalem.",
      "home_alternative": "Özel poster çıktısı almadan önce elindeki iki aynı broşür fotoğrafı veya kartpostalla temel kabartma mantığını deneyebilirsin.",
      "steps": [
        "İlk görseli hiç kesmeden alt zemin kartonu olarak sağlam bir yüzeye yapıştır.",
        "İkinci görselden en arkadaki büyük öğeyi (örneğin yaprakları), üçüncü ve dördüncüden ise sırasıyla öne çıkan çiçek yapraklarını kes.",
        "Kesilen her parçanın beyaz kâğıt kalınlığını uygun renkte keçeli kalemle arkadan öne doğru boya.",
        "Parçaları yumuşak kesim matı üzerinde yuvarlak uçlu çubukla veya parmağınla arkadan hafifçe bastırarak doğal kavis (bombe) ver.",
        "Arkalarına mercimek tanesi kadar silikon koyup zemindeki aynı noktanın üzerine bastırmadan oturtarak derinlik oluştur."
      ],
      "success_criterion": "Yan açıdan baktığında katmanlar arasında gölge ve gerçek yükseklik farkı oluşmuş, beyaz kenar görünmüyorsa çalışma başarılıdır.",
      "expected_outcome": "Öne doğru uzanan yapraklara sahip, tebrik kartına veya mini çerçeveye uygun 3D kâğıt kabartma.",
      "safety_note": "Şeffaf silikon kokusunu dağıtmamak için pencere kenarında çalış ve keskin neşteri elinle değil kâğıdı çevirerek yönlendir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Derinlik haritası çıkar",
        "goal": "Katman sırasını doğru planla.",
        "duration_minutes": 25,
        "activity": "Seçtiğin görseli inceleyip en arkadan en öne doğru 4-5 katmanın sınırlarını arkadan numaralandır."
      },
      {
        "day": 2,
        "title": "Zemin ve arka plan",
        "goal": "Sağlam tabanı hazırla.",
        "duration_minutes": 30,
        "activity": "Ana görseli kalın mukavvaya yapıştırıp 2. katman parçalarını kes."
      },
      {
        "day": 3,
        "title": "Kenar boyama rutini",
        "goal": "Beyaz kağıt kenarlarını yok et.",
        "duration_minutes": 35,
        "activity": "Kestiğin tüm parçaların kesim kenarlarını uygun pastel veya keçeli kalemlerle rötuşla."
      },
      {
        "day": 4,
        "title": "Form ve bombe verme",
        "goal": "Düz kâğıda kavis kazandır.",
        "duration_minutes": 35,
        "activity": "Embossing çubuğuyla yapraklara ve kıvrımlı yüzeylere yumuşak mat üstünde üç boyutlu form ver."
      },
      {
        "day": 5,
        "title": "Orta katman montajı",
        "goal": "Silikon yüksekliğini ayarla.",
        "duration_minutes": 40,
        "activity": "İkinci ve üçüncü katmanları şeffaf silikonla yerleştirip aynı hizada kurumasını bekle."
      },
      {
        "day": 6,
        "title": "Ön plan ve ince detay",
        "goal": "En öndeki vurguları çıkar.",
        "duration_minutes": 40,
        "activity": "En öndeki minik parçaları (çiçek tohumu, kapı kolu, kuş gibi) kesip en yüksek noktaya oturt."
      },
      {
        "day": 7,
        "title": "Son kontrol ve koruma",
        "goal": "İlk rölyef tablonu bitir.",
        "duration_minutes": 35,
        "activity": "Kuruyan silikon iplikçiklerini cımbızla temizle, yandan boşlukları kontrol edip çalışmanı sergile."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kağıt rölyef yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=ka%C4%9F%C4%B1t+r%C3%B6lyef+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: 3d paper decoupage paper tole tutorial",
        "url": "https://www.youtube.com/results?search_query=3d+paper+decoupage+paper+tole+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Öndeki parçayı yapıştırmak için çok ince parlak kâğıt seçip form verirken kırılmasına yol açmak.",
      "Silikon henüz yaşken üstüne yeni katman bastırıp alttaki yüksekliği ezmek.",
      "Görselin en küçük ayrıntılarını bile kesmeye çalışıp ilk projede yorulmak."
    ],
    "quit_reasons": [
      {
        "reason": "Çok fazla aynı resmi kesmek sıkıcı geliyor.",
        "solution": "İlk işlerinde 10 kopyalı dev sokak manzaraları yerine 4-5 kopyalı sade çiçek veya geometrik kuş görselleri seç."
      },
      {
        "reason": "Kâğıt bükülürken kat izi kırılıyor.",
        "solution": "Embossing çubuğunu kâğıdın baskısız arka yüzünde, altında yumuşak fare altlığı veya köpük varken kullan."
      },
      {
        "reason": "Silikon etrafa ip gibi uzayıp bulaşıyor.",
        "solution": "Kürdanla aldığın silikonu dokundurduktan sonra ucu hızlıca kendi etrafında döndürerek ipi kes."
      }
    ]
  },
  "kartonaj": {
    "shortDescription": "Kalın mukavva plakaları milimetrik kesip kâğıt bant ve beyaz tutkal ile birleştirerek kumaş kaplı mücevher kutuları, kalemlikler ve masa düzenleyicileri yaparsın. Hem marangozluk hassasiyeti hem ciltçilik zarafeti taşır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.8,
      "physical_movement": 0.2,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 140,
      "starter_kit": [
        {
          "item": "2 mm kalınlığında gri mukavva plakalar (A4-A3, 4 adet)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "2 mm kalınlık hem maket bıçağıyla kolay kesilir hem de taş gibi sağlam kutular çıkarır."
        },
        {
          "item": "Metal cetvel, ağır tip maket bıçağı ve kesim matı",
          "is_mandatory": true,
          "approx_cost": 290,
          "note": "Mukavvayı tek seferde kesmeye çalışma; metal cetvel boyunca 4-5 hafif geçişle pürüzsüz kes."
        },
        {
          "item": "Pamuklu kumaş / cilt kâğıdı ve beyaz PVA cilt tutkalı + fırça",
          "is_mandatory": true,
          "approx_cost": 270,
          "note": "İnce pamuklu poplin kumaşlar köşe kıvırmada en temiz sonucu verir."
        },
        {
          "item": "Kemik katlayıcı ve kağıt maskeleme bandı",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Kutu duvarlarını tutkal kuruyana kadar dik tutmak için maskeleme bandı kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kapaksız kare masaüstü kalemlik veya takı kutusu",
      "duration_minutes": 25,
      "materials_needed": "2 mm mukavva, metal cetvel, maket bıçağı, kağıt maskeleme bandı, PVA tutkal, fırça, pamuklu kumaş.",
      "home_alternative": "2 mm mukavva gelmeden önce kalın mısır gevreği kutusu veya kargo kartonundan kaplama tekniğiyle mini bir kutu kurabilirsin.",
      "steps": [
        "10x10 cm bir taban, iki adet 10x6 cm ve iki adet 10.4x6 cm (yan kalınlık paylı) duvar parçası kes.",
        "Duvar kenarlarına ince beyaz tutkal sürüp tabanın etrafına dik oturt ve dış köşelerden maskeleme bandıyla geçici olarak sabitle.",
        "Tutkal 10 dakikada tutunca dış yüzeyi kaplayacağın kumaşı her kenardan 1.5 cm taşacak şekilde kes.",
        "Mukavva dış duvarlarına fırçayla ince tutkal sür, kumaşı gergin biçimde yapıştırıp köşeleri 3 mm pay bırakarak 45 derece kes ve içeri kıvır.",
        "İç duvarları da ayrı kaplanmış ince karton (1 mm veya kalın kâğıt) panellerle kaplayıp ek yerlerini tamamen gizle."
      ],
      "success_criterion": "Kutu köşeleri tam 90 derece dik duruyor, kumaşta tutkal lekesi ve köşe açıklığı yoksa ilk kutun tamamdır.",
      "expected_outcome": "Masanı toparlayacak taş gibi sağlam, kumaş kaplı ilk el yapımı kutun.",
      "safety_note": "Kalın mukavvayı keserken maket bıçağının ucunu sadece 1-2 diş çıkar ki uç kırılmasın; cetveli sıkıca bastır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düzgün mukavva kesimi",
        "goal": "Dik açılı ve pürüzsüz kenarlar kes.",
        "duration_minutes": 25,
        "activity": "Tek seferde bastırmadan 4-5 hafif bıçak geçişiyle kare kutu parçalarını milimetrik kes."
      },
      {
        "day": 2,
        "title": "Kutu iskeletini kur",
        "goal": "Dik açılı birleştirme yap.",
        "duration_minutes": 25,
        "activity": "Parçaları PVA tutkal ve maskeleme bandıyla birleştirip tüm birleşme köşelerini kâğıt bantla güçlendir."
      },
      {
        "day": 3,
        "title": "Dış kumaş kaplama",
        "goal": "Köşeleri temiz kıvır.",
        "duration_minutes": 30,
        "activity": "Kutunun dış yüzeyini pamuklu kumaş veya desenli cilt kâğıdıyla kaplayıp alt tabanı bitir."
      },
      {
        "day": 4,
        "title": "İç astar panelleri",
        "goal": "İç köşeleri kusursuz kapat.",
        "duration_minutes": 25,
        "activity": "İnce kartonları ayrı kumaşla kaplayıp kutunun iç tabanına ve iç duvarlarına yapıştır."
      },
      {
        "day": 5,
        "title": "Bölmeli tepsi tasarımı",
        "goal": "Kutu içine ayırıcı ekle.",
        "duration_minutes": 25,
        "activity": "İkinci küçük bir proje için iki bölmeli basit bir çekmece içi düzenleyici planlayıp kes."
      },
      {
        "day": 6,
        "title": "Bölmeli proje montajı",
        "goal": "Bölmeleri hizala ve kapla.",
        "duration_minutes": 30,
        "activity": "Ayırıcı duvarı iskelete sabitleyip tüm yüzeyi uyumlu iki renk kâğıt veya kumaşla kapla."
      },
      {
        "day": 7,
        "title": "Son dokunuş ve kapak fikri",
        "goal": "Projeleri ağırlık altında düzle.",
        "duration_minutes": 20,
        "activity": "Bitmiş kutunun kenarlarını kemik katlayıcıyla bastırıp düz bir yüzeyde tamamen kurumaya bırak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kartonaj kutu yapımı mukavva kumaş kaplama",
        "url": "https://www.youtube.com/results?search_query=kartonaj+kutu+yap%C4%B1m%C4%B1+mukavva+kuma%C5%9F+kaplama",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cartonnage box making tutorial for beginners",
        "url": "https://www.youtube.com/results?search_query=cartonnage+box+making+tutorial+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kumaş köşesini mukavva köşesine sıfır kesip kaplayınca dışarıdan mukavvanın görünmesine neden olmak.",
      "Esnek kalın döşemelik kumaş kullanıp kenar kıvrımlarının kaba görünmesine yol açmak.",
      "Mukavva kalınlık payını hesaplamadan tüm parçaları aynı boyda kesmek."
    ],
    "quit_reasons": [
      {
        "reason": "Kalın mukavvayı keserken elim ve omzum çok yoruluyor.",
        "solution": "Ağır tek kesim yerine metal cetveli gönye gibi bastırıp 5 hafif geçiş yap veya 1.5 mm mukavvayla başla."
      },
      {
        "reason": "Kapak kutuya ya çok bol geliyor ya da hiç girmiyor.",
        "solution": "Geçme kapak ölçüsünü hesaplarken dış kutunun her kenarına 2 adet mukavva kalınlığı + 2 mm kumaş payı eklemeyi kural yap."
      },
      {
        "reason": "Kumaş üzerinde tutkal lekeleri kalıyor.",
        "solution": "Kumaşı doğrudan sürmek yerine arkasını ince bir tela (yapışkanlı kumaş astarı) veya astar kâğıdıyla lamine edip kullan."
      }
    ]
  },
  "sis-orgusu": {
    "shortDescription": "İki şişin ritmik tıkırtısıyla tek bir yumaktan yumuşacık atkılar, bereler ve kazaklar örersin. Ellerin hareket ettikçe zihnindeki gürültü de yavaşça dağılır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.6,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Orta kalınlıkta akrilik veya pamuk karışımlı örgü ipi (100 g)",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Açık renk ve pürüzsüz bir ip seçersen ilmekleri çok rahat görürsün."
        },
        {
          "item": "5 mm bambu veya alüminyum düz örgü şişi çifti",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Bambu şişler ipi kaydırmadığı için başlangıçta elinden kaçmaz."
        },
        {
          "item": "Yün iğnesi ve ilmek belirleyici klips seti",
          "is_mandatory": false,
          "approx_cost": 90,
          "note": "Kenar birleştirme ve sıra başı takibini kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "16 ilmekle ilk bardak altlığı örneği",
      "duration_minutes": 20,
      "materials_needed": "Bir yumak açık renk orta kalınlıkta ip, bir çift 5 mm şiş ve makas.",
      "home_alternative": "Evde şiş yoksa iki düz kurşun kalem ve kalın bir ambalaj ipiyle ilmek atma hareketini deneyebilirsin.",
      "steps": [
        "İpin ucundan yaklaşık 40 cm kuyruk bırakıp ilk kayar düğümü at ve sağ şişe geçir.",
        "Başparmağın ve işaret parmağınla ipi açarak şişe toplam 16 ilmek at.",
        "Şişi sol eline al, boş şişi sağ elinle tut ve ilk ilmeğin ön bacağından gir.",
        "İpi sağ şişin ucuna dolayıp ilmeğin içinden çıkar ve eski ilmeği sol şişten düşür.",
        "Tüm sırayı bu düz örgü hareketiyle bitirip şişleri değiştir.",
        "4 sıra tamamladığında örgünün yüzeyindeki haroşa dalgalarını incele."
      ],
      "success_criterion": "Şişinde hâlâ 16 ilmek duruyor ve deliksiz bir kare şerit oluşuyorsa ilk adımı başardın.",
      "expected_outcome": "Haroşa dokulu, yaklaşık 10 cm genişliğinde ilk deneme parçası.",
      "safety_note": "Uzun süre bileğini bükerek örme; 20 dakikada bir ellerini sallayıp dinlendir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlmek atma ve düz örgü",
        "goal": "El tutuşunu ve ip gerginliğini oturt.",
        "duration_minutes": 25,
        "activity": "16 ilmek atıp 10 sıra boyunca sadece düz örgü çalış."
      },
      {
        "day": 2,
        "title": "Haroşa bardak altlığı",
        "goal": "Eşit kenarlı ilk küçük parçayı bitir.",
        "duration_minutes": 30,
        "activity": "Dün başladığın parçayı kare olana kadar ör ve ilmek kesme tekniğiyle kapat."
      },
      {
        "day": 3,
        "title": "Ters ilmekle tanışma",
        "goal": "Düz ve ters ilmek arasındaki farkı gör.",
        "duration_minutes": 25,
        "activity": "18 ilmek at, bir sıra düz bir sıra ters örerek klasik düz örgü yüzeyi çıkar."
      },
      {
        "day": 4,
        "title": "Lastik örgü ritmi",
        "goal": "Esnek kenar dokusu üret.",
        "duration_minutes": 30,
        "activity": "20 ilmekle 2 düz 2 ters lastik örgüyü 12 sıra boyunca tekrar et."
      },
      {
        "day": 5,
        "title": "Saç bandı başlangıcı",
        "goal": "İlk kullanılabilir projeye geç.",
        "duration_minutes": 35,
        "activity": "22 ilmek atıp haroşa veya pirinç örgüyle saç bandının yarısını ör."
      },
      {
        "day": 6,
        "title": "Saç bandını uzat",
        "goal": "Baş ölçüne göre uzunluğu ayarla.",
        "duration_minutes": 30,
        "activity": "Bandı alnının etrafına sararak ölç ve tam uzunluğa gelinceye dek ör."
      },
      {
        "day": 7,
        "title": "Kapatma ve dikiş",
        "goal": "Parçayı temizce birleştirip bitir.",
        "duration_minutes": 25,
        "activity": "İlmekleri kes, iki ucu yün iğnesiyle dik ve ip uçlarını örgünün içine gizle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: şiş örgüye yeni başlayanlar ilmek atma düz örgü",
        "url": "https://www.youtube.com/results?search_query=%C5%9Fi%C5%9F+%C3%B6rg%C3%BCye+yeni+ba%C5%9Flayanlar+ilmek+atma+d%C3%BCz+%C3%B6rg%C3%BC",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to knit for complete beginners",
        "url": "https://www.youtube.com/results?search_query=how+to+knit+for+complete+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sıra başındaki ilk ilmeği gevşek örüp kenarları dalgalandırmak.",
      "İpi yanlış yöne atarak farkında olmadan örgü ortasında yeni ilmek artırmak.",
      "Başlangıçta tüylü veya koyu siyah iplik seçip ilmekleri görememek."
    ],
    "quit_reasons": [
      {
        "reason": "Hata yapınca tüm sırayı sökmek gözümü korkutuyor.",
        "solution": "Her 10 sırada bir ince pamuk bir ipi şişteki ilmeklerin içinden can simidi olarak geçir; hata yaparsan sadece oraya kadar sökersin."
      },
      {
        "reason": "Atkı örmek çok uzun sürüyor, sıkılıyorum.",
        "solution": "İlk projeni atkı yerine 2-3 günde biten bardak altlığı, saç bandı veya bileklik gibi küçük parçalarla seç."
      },
      {
        "reason": "İki örgümün boyutu birbirini tutmuyor.",
        "solution": "Aynı marka ip ve şiş kullansan bile gün içindeki el gerginliğin değişebilir; başlamadan önce 10x10 cm ölçüm karesi ör."
      }
    ]
  },
  "giysi-dikimi": {
    "shortDescription": "Kendi bedenine tam oturan etekleri, gömlekleri ve pantolonları kumaştan kesip dikerek hazır giyim kalıplarının dışına çıkarsın. Gardırobundaki her parça senin elinden çıkan tek örnek olur.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.4,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "Ev tipi mekanik başlangıç dikiş makinesi",
          "is_mandatory": true,
          "approx_cost": 5000,
          "note": "Düz dikiş ve zikzak yapabilen sağlam bir mekanik model yıllarca yeter."
        },
        {
          "item": "Kumaş makası, mezura, toplu iğne ve dikiş sökücü seti",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Kumaş makasını kâğıt kesmek için kullanmazsan ağzı keskin kalır."
        },
        {
          "item": "2 metre dokuma pamuklu poplin veya keten kumaş ile polyester iplik",
          "is_mandatory": true,
          "approx_cost": 400,
          "note": "Esnek penye yerine kaymayan dokuma pamuklu ile başlamak çok daha kolaydır."
        },
        {
          "item": "Büyük boy parşömen/kalıp kâğıdı ve kumaş sabunu",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Kalıp çıkarırken ve dikiş payı çizerken işini hızlandırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kağıtta ipliksiz kontrol ve pamuklu kumaşta düz dikiş testi",
      "duration_minutes": 20,
      "materials_needed": "Çizgili bir defter yaprağı, parça pamuklu kumaş, toplu iğne ve makas.",
      "home_alternative": "Henüz dikiş makinen yoksa aynı kumaş parçasında cetvelle 1 cm pay çizip el dikişinde geri dikiş (backstitch) çalışabilirsin.",
      "steps": [
        "Makineye iplik takmadan çizgili defter kâğıdını baskı ayağının altına yerleştir.",
        "Pedala yavaşça basarak çizgiler boyunca düz ve dönüşlü hatları delik açarak takip et.",
        "Makineye üst ipliği ve masurayı takıp iki kat pamuklu kumaş parçasını iğnele.",
        "Kenardan 1.5 cm içeriden baştan sona düz dikiş çek; başlangıçta ve sonda 3 adım geri dikişle kilitle.",
        "Dikiş bitince ipliği kesip ek yerini elinle iki yana açarak ütüle."
      ],
      "success_criterion": "Dikiş çizgisi baştan sona eşit mesafede ilerliyor ve iplik alt yüzde düğüm yapmıyorsa dikişe hazırsın.",
      "expected_outcome": "Düzgün tansiyonlu, sağlam ek yerli ilk dikiş deneme parçası.",
      "safety_note": "İğne veya masura değiştirirken makineyi kapat ve parmaklarını baskı ayağının altından uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Makineyi tanı ve iplik tak",
        "goal": "Tansiyon ve düz dikiş kontrolünü öğren.",
        "duration_minutes": 40,
        "activity": "Masura sar, iplik geçir ve artık kumaşlarda düz ile zikzak dikiş alıştırması yap."
      },
      {
        "day": 2,
        "title": "Ölçü al ve kumaşı yıka",
        "goal": "Çekme payını önleyip doğru ölçü belirle.",
        "duration_minutes": 35,
        "activity": "Bel ve kalça ölçünü al; beli lastikli basit etek için dikdörtgen ölçülerini hesapla ve kumaşı yıkayıp ütüle."
      },
      {
        "day": 3,
        "title": "Kumaş kesimi ve iğneleme",
        "goal": "İplik yönüne dikkat ederek parçaları kes.",
        "duration_minutes": 45,
        "activity": "Kumaş kenarına paralel şekilde ön ve arka etek parçaları ile bel bandını kes, kenarları sürfile zikzağıyla temizle."
      },
      {
        "day": 4,
        "title": "Yan dikişler ve ütü",
        "goal": "Ana gövdeyi birleştir.",
        "duration_minutes": 40,
        "activity": "Yan dikişleri 1.5 cm payla birleştir, dikiş paylarını açıp ütüyle yatır."
      },
      {
        "day": 5,
        "title": "Bel tünelini dik",
        "goal": "Lastik için düzgün kanal oluştur.",
        "duration_minutes": 45,
        "activity": "Bel kenarını iki kez katlayıp ütüle, lastik geçirmek için 3 cm boşluk bırakarak çepeçevre dik."
      },
      {
        "day": 6,
        "title": "Lastik geçir ve etek ucu",
        "goal": "Eteği giyilebilir hâle getir.",
        "duration_minutes": 45,
        "activity": "Çengelli iğneyle bel lastiğini geçir, uçlarını dikip boşluğu kapat ve etek ucunu çift kat kıvır."
      },
      {
        "day": 7,
        "title": "Son ütü ve prova",
        "goal": "İlk giysini test et ve ince ayar yap.",
        "duration_minutes": 30,
        "activity": "İçteki fazla iplikleri temizle, eteği baştan sona buharlı ütüle ve aynada duruşunu kontrol et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: dikiş makinesi kullanımı yeni başlayanlar lastikli etek",
        "url": "https://www.youtube.com/results?search_query=diki%C5%9F+makinesi+kullan%C4%B1m%C4%B1+yeni+ba%C5%9Flayanlar+lastikli+etek",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner sewing elastic waist skirt tutorial",
        "url": "https://www.youtube.com/results?search_query=beginner+sewing+elastic+waist+skirt+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Pamuklu veya keten kumaşı kesmeden önce yıkamayıp ilk yıkamada giysinin çekmesine yol açmak.",
      "Dikiş adımlarını ütülemeden bir sonraki aşamaya geçip kabarcıklı birleşimler elde etmek.",
      "İlk projede hemen fermuarlı veya esnek penye kalıp seçip motivasyonu kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Dikiş sökücüyle uğraşmaktan yoruluyorum.",
        "solution": "Hata yapmayı öğrenme sürecinin doğal adımı olarak gör; kalıcı dikmeden önce parçaları teyel dikişi veya bolca toplu iğneyle sabitle."
      },
      {
        "reason": "Hazır kalıplar bedenime uymuyor.",
        "solution": "İlk denemelerinde kalıp dergileri yerine bel ve basen ölçüne göre dikdörtgenden üretilen etek, kimono veya önlük modelleriyle ilerle."
      },
      {
        "reason": "Dikiş makinesi kurup toplamak gözümde büyüyor.",
        "solution": "Makineyi sürekli açık durabileceği küçük bir köşeye yerleştir ve kesim ile dikiş günlerini iki ayrı oturuma böl."
      }
    ]
  },
  "kirkyama": {
    "shortDescription": "Artık kumaş parçalarını milimetrik bir geometriyle yan yana getirip örtüler, yastık kılıfları ve çantalar oluşturursun. Renkleri birleştirirken parçalı kumaşların yepyeni bir bütünlüğe dönüşmesini izlemek çok tatmin edicidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Uyumlu renklerde 6'lı pamuklu poplin kumaş paketi",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Esnemeyen %100 pamuklu dokuma kumaşlar köşelerin tam oturmasını sağlar."
        },
        {
          "item": "Kumaş makası, 30 cm şeffaf cetvel ve uçan kumaş kalemi",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Şeffaf cetvelle hem kare ölçmek hem dikiş payı çizmek çok kolaydır."
        },
        {
          "item": "El dikişi iğnesi, pamuklu iplik ve toplu iğne",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "İlk kırkyama bloklarını dikiş makinesi olmadan elde de dikebilirsin."
        },
        {
          "item": "A3 kesim matı ve döner kumaş kesici (rotary cutter)",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Çok sayıda kare ve şerit kesmeye başladığında hızını üç katına çıkarır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 kareli (Four-Patch) minik kırkyama bloğu",
      "duration_minutes": 25,
      "materials_needed": "İki farklı desende eski pamuklu gömlek veya kumaş, cetvel, kalem, makas, iğne ve iplik.",
      "home_alternative": "Yeni kumaş almadan evdeki giyilmez hâle gelmiş iki pamuklu gömlekten parçalar kesip ücretsiz başlayabilirsin.",
      "steps": [
        "İki farklı kumaştan cetvelle ölçerek 8x8 cm boyutunda ikişer kare çiz ve kes.",
        "Karelerin arkasına her kenardan 0.5 cm içeriden dikiş çizgisi işaretle.",
        "İki farklı kareyi yüzleri birbirine bakacak şekilde üst üste koy ve işaretli çizgiden küçük geri dikişle dik.",
        "Diğer iki kareyi de ters renk sırasıyla aynı biçimde dik ve dikiş paylarını parmağınla bastırarak aç.",
        "İki ikili şeridi ortadaki dikiş çizgileri tam çakışacak şekilde iğneleyip yatay hattı dikerek 4'lü bloğu tamamla."
      ],
      "success_criterion": "Ortadaki dört karenin kesiştiği artı noktası kaymadan tek noktada buluşuyorsa blok başarılıdır.",
      "expected_outcome": "Yaklaşık 14x14 cm boyutunda düzgün köşeli ilk kırkyama bloğu.",
      "safety_note": "Toplu iğneleri kumaşta bırakma ve çalışırken iğneliğe geri tak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Renk uyumu ve kare kesimi",
        "goal": "Ölçü doğruluğu kazan.",
        "duration_minutes": 30,
        "activity": "3-4 farklı pamuklu kumaştan 10x10 cm ölçüsünde 9 adet kare ölçüp kes."
      },
      {
        "day": 2,
        "title": "İlk satırları birleştir",
        "goal": "Sabit dikiş payını koru.",
        "duration_minutes": 35,
        "activity": "9 kareyi 3x3 düzeninde diz, her satırdaki üçer kareyi birbirine dik."
      },
      {
        "day": 3,
        "title": "Dikiş payı ütüleme",
        "goal": "Köşelerin kilitlenmesini öğren.",
        "duration_minutes": 25,
        "activity": "1. ve 3. satırın dikiş paylarını sağa, 2. satırınkini sola doğru ütüle."
      },
      {
        "day": 4,
        "title": "9'lu bloğu tamamla",
        "goal": "Dokuz kareli tam blok çıkar.",
        "duration_minutes": 40,
        "activity": "Üç satırı kesişim noktalarından iğneleyip birleştirerek 9'lu kırkyama bloğunu bitir."
      },
      {
        "day": 5,
        "title": "Üç katmanlı sandviç",
        "goal": "Dolgu ve arka yüzü hazırla.",
        "duration_minutes": 30,
        "activity": "Bloğun altına ince elyaf veya kalın pamuklu bez ve arka kumaş yerleştirip teyelle."
      },
      {
        "day": 6,
        "title": "Basit kapitone dikişi",
        "goal": "Katmanları birbirine sabitle.",
        "duration_minutes": 40,
        "activity": "Kare birleşim çizgilerinin hemen yanından düz hatlarla kapitone dikişi geç."
      },
      {
        "day": 7,
        "title": "Kenar biyesi ile bitiriş",
        "goal": "Kullanılabilir bir Amerikan servis veya nihale elde et.",
        "duration_minutes": 35,
        "activity": "Kenarları düzeltip 4 cm'lik biye şeridiyle çerçevele ve ilk kırkyama ürününü tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kırkyama nasıl yapılır yeni başlayanlar patchwork",
        "url": "https://www.youtube.com/results?search_query=k%C4%B1rkyama+nas%C4%B1l+yap%C4%B1l%C4%B1r+yeni+ba%C5%9Flayanlar+patchwork",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: nine patch quilt block beginner tutorial",
        "url": "https://www.youtube.com/results?search_query=nine+patch+quilt+block+beginner+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Farklı esneklikte (örneğin penye ile poplin) kumaşları aynı blokta karıştırıp şekli bozmak.",
      "Dikiş paylarını ütülemeden tüm satırları birleştirip kalın ve yamuk köşeler oluşturmak.",
      "Renk değerlerini (açık-koyu kontrastını) kontrol etmeden desen seçip tasarımı boğmak."
    ],
    "quit_reasons": [
      {
        "reason": "Dikiş makinem yok, elde çok yavaş ilerliyor.",
        "solution": "İngiliz kâğıt kırkyaması (EPP) tekniğiyle sadece altıgen kâğıt şablonlar etrafına kumaş sararak keyifli ve taşınabilir el dikişi projeleri yap."
      },
      {
        "reason": "Kumaş parçaları çok dağınıklık yaratıyor.",
        "solution": "Artık parçaları keser kesmez boyutlarına (şerit, 10 cm kare, küçük artık) göre şeffaf kutulara ayır."
      },
      {
        "reason": "Desenlerim birbirine uymuyor.",
        "solution": "Herhangi bir renk paletinde bir tane desenli ana kumaş seç, diğerlerini onun içindeki düz tonlardan oluştur."
      }
    ]
  },
  "gorunur-onarim": {
    "shortDescription": "Yırtılan kotlarını ve delinen kazaklarını gizlemek yerine renkli sashiko dikişleri ve dokuma yamalarla vurgularsın. Her onarım, sevdiğin kıyafete karakter ve ikinci bir ömür katar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "Sashiko veya kalın nakış iğnesi ile 3 renk pamuklu muline/sashiko ipi",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "6 katlı muline ipi kalın doku verdiği için kot ve kanvasta çok şık durur."
        },
        {
          "item": "Ahşap yama mantarı veya küçük nakış kasnağı",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Örgü çorap ve kazak onarımında yüzeyi gergin tutar."
        },
        {
          "item": "Pamuklu yama kumaşı parçaları ve küçük nakış makası",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Eski gömlek veya kot parçaları yama tabanı olarak harika iş görür."
        },
        {
          "item": "Mini hızar dokuma yama tezgâhı (Speedweve tarzı)",
          "is_mandatory": false,
          "approx_cost": 350,
          "note": "Deliklerin üzerine dakikalar içinde kare dokuma yama örmek istersen çok pratiktir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Artık kot parçasında ilk sashiko yama çalışması",
      "duration_minutes": 20,
      "materials_needed": "Onarılacak bir kıyafet (veya deneme kot parçası), altlık pamuk kumaş, nakış iğnesi, kalın pamuk ip ve kalem.",
      "home_alternative": "Yama mantarın yoksa kumaşın altına küçük bir kavanoz ya da porselen fincan koyup lastikle sabitleyebilirsin.",
      "steps": [
        "Yıpranmış alanın çevresini incele ve ondan her yöne 2-3 cm büyük bir altlık kumaş kes.",
        "Altlık kumaşı yırtığın arkasına yerleştirip iki toplu iğneyle kaymayacak şekilde sabitle.",
        "Ön yüze cetvelle 1 cm aralıklı hafif paralel çizgiler ve dik çizgi noktaları işaretle.",
        "İpi iğneye geçir, arkada düğüm atıp eşit aralıklı düz teğel (running stitch) dikişlerle bir sırayı baştan sona geç.",
        "Sıra sonunda ipi fazla germeden kumaşı düzelt ve paralel sıralarla yıpranmış alanı tamamen kapla."
      ],
      "success_criterion": "Yırtık kenarları altlık kumaşa tamamen sabitlenmiş ve yüzey büzüşmeden düz duruyorsa yaman kullanıma hazırdır.",
      "expected_outcome": "Geometrik dikiş dokusuyla güçlendirilmiş, özgün görünümlü bir yama.",
      "safety_note": "Kalın kumaşı iterken iğne arkasına parmağını doğrudan dayama, yüksük ya da katlı keçe kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düz teğel ve ip gerilimi",
        "goal": "Eşit dikiş adımları atmayı öğren.",
        "duration_minutes": 20,
        "activity": "Deneme bir kot veya kanvas parçası üzerinde 5 sıra paralel sashiko dikişi çalış."
      },
      {
        "day": 2,
        "title": "İlk kot veya çanta yaması",
        "goal": "Aşınmış bir yüzeyi alttan destekle.",
        "duration_minutes": 25,
        "activity": "Delinmiş ya da incelmiş bir parça seç, altına kontrast kumaş koyup dikey sıralarla sabitle."
      },
      {
        "day": 3,
        "title": "Çapraz ve ızgara deseni",
        "goal": "Görsel desen çeşitliliği kat.",
        "duration_minutes": 20,
        "activity": "Yamanın üzerine dikey hatlara ek olarak yatay sıralar da geçip kareli doku oluştur."
      },
      {
        "day": 4,
        "title": "Örgü örgüyle onarım (Darning)",
        "goal": "Çorap veya kazak deliği örmeye hazırlan.",
        "duration_minutes": 20,
        "activity": "Deliğin çevresine kasnak veya kavanoz yerleştir, dikey çözgü iplerini ger."
      },
      {
        "day": 5,
        "title": "Dokuma yama tamamla",
        "goal": "Bir alttan bir üstten örgü tekniğini uygula.",
        "duration_minutes": 25,
        "activity": "Atkı ipini çözgü iplerinin bir altından bir üstünden geçirerek deliği renkli kareyle kapat."
      },
      {
        "day": 6,
        "title": "İskoç dikişi veya yaprak motifi",
        "goal": "Küçük lekeleri nakışla kapat.",
        "duration_minutes": 20,
        "activity": "Çıkmayan ufak bir lekenin üzerine basit çiçek veya yıldız dikişi işleyerek lekeyi desene dönüştür."
      },
      {
        "day": 7,
        "title": "Gardırop taraması ve temiz bitiş",
        "goal": "Onarım kutusu düzenle ve ip uçlarını sağlamlaştır.",
        "duration_minutes": 15,
        "activity": "Onardığın parçaların tersindeki iplik uçlarını düğümleyip temizle; sıradaki kıyafetleri ayır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: görünür onarım sashiko kot yama nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=g%C3%B6r%C3%BCn%C3%BCr+onar%C4%B1m+sashiko+kot+yama+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: visible mending sashiko darning tutorial",
        "url": "https://www.youtube.com/results?search_query=visible+mending+sashiko+darning+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Yama kumaşını sadece deliğin tam kenarından dikip yıpranmış çevre dokuyu korumasız bırakmak.",
      "İpi çok sıkı çekip yamayı kumaşın ortasında büzüştürmek.",
      "Esnek triko kazakta esnemeyen ince naylon iplik kullanıp dokuyu kesmek."
    ],
    "quit_reasons": [
      {
        "reason": "Dikişlerim çok dağınık ve yamuk görünüyor.",
        "solution": "Çizgileri göz kararı yapmak yerine suyla silinen kalem veya karton şablonla önceden nokta işaretle."
      },
      {
        "reason": "Onarılacak kıyafet bulamıyorum.",
        "solution": "Kırık ya da yırtık beklemek yerine sade bir bez çanta ya da mutfak önlüğüne dekoratif sashiko cep ve motif ekleyerek pratik yap."
      },
      {
        "reason": "Örgü onarımında ipler birbirine dolanıyor.",
        "solution": "İpi bir seferde en fazla kol boyun kadar kes ve balmumu ya da hafif nemli parmakla uçları düzle."
      }
    ]
  },
  "tezgahta-kilim-dokuma": {
    "shortDescription": "Ahşap bir dokuma çerçevesinde çözgü iplerini gerip renkli yünlerle sıra sıra duvar panoları ve minik kilimler dokursun. İki elinle mekiği geçirip tarakla sıkıştırdıkça ortaya sıcacık bir doku çıkar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "Masaüstü çentikli ahşap dokuma çerçevesi (yaklaşık 35x50 cm), mekik ve ahşap tarak",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "Çentikli çerçeveler ilk çözgü germeyi son derece pratik hâle getirir."
        },
        {
          "item": "Pamuklu çözgü ipi (200 g sağlam bükümlü ip)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Çözgü ipi esnemeyen sağlam pamuk olmalıdır, yün ip gerilince kopabilir."
        },
        {
          "item": "5 renk kalın yün/akrilik atkı ipi seti ve geniş gözlü yün iğnesi",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Farklı kalınlıktaki ipler dokumaya hacim ve karakter kazandırır."
        },
        {
          "item": "Asma çubuğu olarak doğal ahşap dal veya kavela",
          "is_mandatory": false,
          "approx_cost": 80,
          "note": "Bitirdiğin panoyu duvara asmak için harika bir son dokunuştur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Karton çerçevede minik renkli kilim örneği",
      "duration_minutes": 25,
      "materials_needed": "Kalın bir koli kartonu (15x20 cm), makas, pamuk ip, 2 renk yün ip ve kalın iğne (veya çengelli iğne).",
      "home_alternative": "Ahşap tezgâh almadan önce sağlam bir kargo kartonunun üst ve alt kenarlarına 1 cm aralıklı çentikler açarak kendi tezgâhını sıfır maliyetle yapabilirsin.",
      "steps": [
        "Kartonun kısa iki kenarına makasla 1 cm arayla 10'ar adet sığ çentik kes.",
        "Pamuk ipi çentiklerden aşağı yukarı geçirerek gergin ve paralel çözgü telleri kur; uçları arkaya düğümle.",
        "İlk yün ipi iğneye tak, en alttaki çözgülerin bir altından bir üstünden geçerek ilk sırayı oluştur.",
        "İpi sıkmadan hafif kavisli bırakıp çatalla ya da parmaklarınla aşağı doğru bastır.",
        "Dönüşte tam tersi sırayla (önce üstünden geçtiğinin şimdi altından) 8 sıra dokuyup ikinci renge geç."
      ],
      "success_criterion": "Yan kenarlar içe büzülmeden düz dikdörtgen formunu koruyor ve çözgü telleri aradan görünmüyorsa dokuman başarılıdır.",
      "expected_outcome": "İki renk şeritli, kitap ayracı veya bardak altlığı boyutunda ilk dokuma parçası.",
      "safety_note": "Karton çentiklerini makas veya maket bıçağıyla keserken elini kesim hattından uzak tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Çözgü kurulumu",
        "goal": "Eşit gerginlikte çözgü zemini hazırla.",
        "duration_minutes": 30,
        "activity": "Ahşap çerçeveye 20 cm genişliğinde pamuk çözgü ger ve alt kısma karton ara parçası yerleştir."
      },
      {
        "day": 2,
        "title": "Düz dokuma (Tabby) zemini",
        "goal": "Kenar daralmasını önleyen yay tekniğini oturt.",
        "duration_minutes": 35,
        "activity": "Alt kısma taban oluşturacak şekilde tek renkle 4 cm düz dokuma yap."
      },
      {
        "day": 3,
        "title": "Saçak ve kabartma (Rya) düğümü",
        "goal": "Kilime üç boyutlu hacim kat.",
        "duration_minutes": 35,
        "activity": "15 cm'lik yün parçaları kesip 2 sıra Rya düğümü bağla ve üstüne kilitleme sırası dokuyarak sabitle."
      },
      {
        "day": 4,
        "title": "Sarma doku (Soumak)",
        "goal": "Örgü görünümlü kalın şerit ekle.",
        "duration_minutes": 30,
        "activity": "Kalın yünle çözgülerin etrafını sararak diyagonal kabartmalı Soumak şeridi dokuyup sabitlenmesini gör."
      },
      {
        "day": 5,
        "title": "Renk bloğu ve çizgiler",
        "goal": "İki renkli geometrik alan oluştur.",
        "duration_minutes": 40,
        "activity": "İki kontrast rengi ortada kilitleyerek basamaklı veya üçgen bir kilim deseni işle."
      },
      {
        "day": 6,
        "title": "Üst kapanış ve bitiş",
        "goal": "Panoyu tezgâhtan sökülmeye hazırla.",
        "duration_minutes": 35,
        "activity": "Son 3 cm'i düz dokumayla kapat ve arkadaki sarkan ip uçlarını iğneyle dokumanın içine sakla."
      },
      {
        "day": 7,
        "title": "Çerçeveden çıkar ve as",
        "goal": "Çözgüleri düğümleyip duvar panosunu tamamla.",
        "duration_minutes": 30,
        "activity": "Çözgü halkalarını ikişer ikişer bağla, üst kenara ahşap çubuk geçir ve ilk kilim panonu duvara as."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: el tezgahında kilim duvar panosu dokuma başlangıç",
        "url": "https://www.youtube.com/results?search_query=el+tezgah%C4%B1nda+kilim+duvar+panosu+dokuma+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: frame loom weaving for beginners wall hanging",
        "url": "https://www.youtube.com/results?search_query=frame+loom+weaving+for+beginners+wall+hanging",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her sıranın sonunda atkı ipini gergin çekip kenarların içe bükülmesine neden olmak.",
      "Çözgü olarak esneyen akrilik örgü ipi seçip çalışma sırasında tellerin gevşemesi.",
      "Düğüm veya renk bitim uçlarını ön yüzde bırakmak ya da çok kısa kesip sökülmesine yol açmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kenarlarım sürekli yamuluyor ve düzelmiyor.",
        "solution": "İki yan kenardaki en dış çözgü tellerine ince birer örgü şişi bağla; bu şişler kenarların içe çekilmesini mekanik olarak engeller."
      },
      {
        "reason": "Büyük tezgâh çok yer kaplıyor.",
        "solution": "Bardak altlığı, çanta kapağı veya minik duvar panoları için kitap boyutunda taşınabilir bir çerçeveyle çalış."
      },
      {
        "reason": "Yün ipler çok toz ve tüy bırakıyor.",
        "solution": "Tüysüz dokuma için taranmış merserize pamuk kordon veya penye ribbon ipler tercih et."
      }
    ]
  },
  "igne-oyasi": {
    "shortDescription": "Küçücük bir iğne ve incecik iplikle havada düğümler atarak dantel kadar zarif çiçekler ve yapraklar örersin. Yüzyıllık Anadolu geleneğini kendi sabrın ve göz zevkinle günümüze taşırsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 1,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 120,
      "starter_kit": [
        {
          "item": "İnce ve kısa iğne oyası iğnesi paketi",
          "is_mandatory": true,
          "approx_cost": 50,
          "note": "Normal dikiş iğnesine göre daha kısa ve ince olması düğüm hakimiyetini artırır."
        },
        {
          "item": "3 bobin 4 katlı polyester veya naylon oya ipliği",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Başlangıçta biraz daha kalın bükümlü oya ipi seçersen düğümler çok daha net görünür."
        },
        {
          "item": "Düz pamuklu alıştırma bezi/yazma kenarı ve küçük nakış makası",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Desensiz düz kumaş kenarı ilk zürafa sıralarını gözünü yormadan yapmanı sağlar."
        },
        {
          "item": "Silikon parmak koruyucu ve masa lambası büyüteci",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Akşam çalışırken göz ve parmak yorgunluğunu azaltır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "10 zürafa gözü ve üzerine basit pırpır sırası",
      "duration_minutes": 20,
      "materials_needed": "Düz pamuklu bir bez parçası, iğne oyası iğnesi, tek renk oya ipliği ve küçük makas.",
      "home_alternative": "Oya ipin yoksa kalın bir dikiş ipliğini iki kat yapıp mutfak bezinin kenarında zürafa düğümünü deneyebilirsin.",
      "steps": [
        "Kumaş kenarını incecik iki kez içe kıvır ve iğneyi ilk noktadan geçir.",
        "İpi iğnenin üstünden at, alttaki iki kat ipi ise iğnenin altından öne doğru dola.",
        "İğneyi çekip sol başparmağınla düğümü kumaş kenarına sabitlerken sağ elinle düğümü kilitle.",
        "İlk noktadan 4-5 mm yana batarak aynı çift dolama hareketiyle küçük bir yay (zürafa) oluştur.",
        "Yan yana 10 eşit zürafa yaptıktan sonra her gözün içine aynı boyda küçük bir halka (pırpır) bağla."
      ],
      "success_criterion": "Zürafalar tek yöne yatık olmadan dik duruyor ve çektiğinde düğümler açılmıyorsa temel tekniği yakaladın.",
      "expected_outcome": "5 cm uzunluğunda düzenli pırpırlı ilk oya kenar örneği.",
      "safety_note": "Göz sağlığın için mutlaka güçlü bir masa ışığı altında çalış ve ince iğneyi iğnelikte sakla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Zürafa temeli",
        "goal": "Çift dolama düğümünü refleks hâline getir.",
        "duration_minutes": 30,
        "activity": "Alıştırma bezinin bir kenarına 15 cm boyunca eşit aralıklı zürafa sırası çek."
      },
      {
        "day": 2,
        "title": "Pırpır ayarı",
        "goal": "Aynı yükseklikte ilmek halkaları bırak.",
        "duration_minutes": 35,
        "activity": "Zürafaların üzerine sol başparmağınla ölçerek aynı boyda pırpırlar yapmayı çalış."
      },
      {
        "day": 3,
        "title": "Sinek kanadı motifi",
        "goal": "Yukarı çıkıp inen ilk yaprak formunu öğren.",
        "duration_minutes": 35,
        "activity": "Bir pırpırın tepesine düğümle çıkıp tekrar tabana inerek sinek kanadı motifi sırala."
      },
      {
        "day": 4,
        "title": "Küçük üçgen dağlar",
        "goal": "Zürafa azaltarak piramit oluştur.",
        "duration_minutes": 40,
        "activity": "5 zürafayla başlayıp her sırada bir eksilterek 1 tepe noktasına inen küçük dağlar ör."
      },
      {
        "day": 5,
        "title": "İki renkli çiçek başlangıcı",
        "goal": "Renk geçişini ve ip gizlemeyi uygula.",
        "duration_minutes": 35,
        "activity": "Yeşil yaprakların arasına başka bir renk iplik bağlayıp 3 yapraklı minik çiçekler kur."
      },
      {
        "day": 6,
        "title": "Kendi küçük projen",
        "goal": "Tekniği küçük bir aksesuara dönüştür.",
        "duration_minutes": 40,
        "activity": "Öğrendiğin çiçek motiflerinden üç tanesini birleştirip fular ya da küpe ucu olarak ör."
      },
      {
        "day": 7,
        "title": "Ütü ve ip temizliği",
        "goal": "Düğümleri yakıp forma sok.",
        "duration_minutes": 25,
        "activity": "Fazla ipleri dip noktasından kesip nemli bez üzerinden hafifçe ütüleyerek oyanı düzleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için iğne oyası zürafa pırpır yapımı",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+i%C4%9Fne+oyas%C4%B1+z%C3%BCrafa+p%C4%B1rp%C4%B1r+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Turkish needle lace tutorial for beginners",
        "url": "https://www.youtube.com/results?search_query=Turkish+needle+lace+tutorial+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İğneye tek kat dolama yapıp düğümün zamanla kaymasına ve gevşemesine yol açmak.",
      "İlk günden büyük tülbent kenarına başlayıp bitmeyince heves kaybetmek.",
      "İpi koparmaya yakın çok uzun kesip sürekli düğümlenmeyle uğraşmak."
    ],
    "quit_reasons": [
      {
        "reason": "Gözlerim çok çabuk yoruluyor ve düğümleri seçemiyorum.",
        "solution": "Açık krem veya sarı renk iplikle, gün ışığında ya da soğuk beyaz masa lambası altında sadece 20 dakikalık seanslar yap."
      },
      {
        "reason": "Büyük bir yazma bitirmek aylar alıyor.",
        "solution": "Bütün yazma yerine kolye ucu, broş, küpe ya da kitap ayracı gibi bir akşamda biten modern iğne oyası takıları üret."
      },
      {
        "reason": "El gerginliğim yüzünden oya kıvrılıyor.",
        "solution": "Düğümleri çektikten sonra parmaklarınla yatay yönde hafifçe esnet; bitince ıslak tülbent altında ütülemek formunu tamamen açar."
      }
    ]
  },
  "mekik-oyasi": {
    "shortDescription": "Avucuna sığan minik bir mekiği ipliğin etrafından geçirerek halkalar ve zarif dantel zincirler örersin. Bir kez ipi kaydırma sırrını çözdüğünde küpeden yakaya kadar her detayı dakikalar içinde üretebilirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 1,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 110,
      "starter_kit": [
        {
          "item": "İnce uçlu veya kancalı 2 adet plastik/metal dantel mekiği",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Kancalı mekik başlangıçta motif birleştirmede ek tığ ihtiyacını ortadan kaldırır."
        },
        {
          "item": "2 bobin kalın merserize dantel ipliği (No:10 veya No:20)",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Başlarken çok ince 50 numara ip yerine kalın 10 numara merserize ip seç."
        },
        {
          "item": "İnce uçlu tığ (0.75 mm) ve küçük nakış makası",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Halkaları birbirine eklerken ilmek çekmek için kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek mekikle kapanan ilk 12 düğümlü dantel halkası",
      "duration_minutes": 25,
      "materials_needed": "Dantel mekiği, orta kalınlıkta pürüzsüz pamuk dantel ipi ve makas.",
      "home_alternative": "Mekik henüz yoksa iki küçük karton parçasını uçlarından çentikleyip ipi ortasına sararak geçici bir mekik yapabilirsin.",
      "steps": [
        "Mekiğin ortasına yaklaşık 3-4 metre ip sar ve ipi koparmadan ucunu sol elinin etrafına halka şeklinde dola.",
        "Başparmağın ve işaret parmağınla ipin kesiştiği noktayı sıkıca tut.",
        "İlk yarım düğüm için mekiği elindeki halka ipinin altından ve üstünden geçirip halka ipini gerdirerek düğümü oturt (mekik ipi değil, sol el ipi gergin kalsın).",
        "İkinci yarım düğüm için mekiği bu kez üstten ve alttan geçirip yine sol elindeki halka ipini gererek düğümü ters çevir.",
        "Bu çift düğümü 12 kez tekrarla; 6. düğümde küçük bir boşluk bırakarak pırpır oluştur.",
        "Sonunda mekik ucundaki ipi çekerek düğümleri sıkıştır ve ilk halkayı kapat."
      ],
      "success_criterion": "Mekik ipini çektiğinde düğümlerin üstünden kolayca kayıyor ve halka tam bir damla ya da daire şeklinde kapanıyorsa sırrı çözdün.",
      "expected_outcome": "Ortası açık, tepesinde tek pırpırlı düzgün ilk mekik halkası.",
      "safety_note": "İnce ipler parmağını sıkmamalı; sol elini gergin değil sadece yönlendirici tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Düğümün yön değiştirme sırrı",
        "goal": "Kilitlenmeden kayan çift düğüm at.",
        "duration_minutes": 30,
        "activity": "Sadece 10-12 düğümlü basit halkalar kurup ipin halkadan kayarak kapanmasını pratik et."
      },
      {
        "day": 2,
        "title": "Pırpırlı halkalar",
        "goal": "Eşit boyda dekoratif çıkıntılar bırak.",
        "duration_minutes": 25,
        "activity": "Her 4 düğümde bir aynı boyda pırpır bırakarak simetrik halkalar ör."
      },
      {
        "day": 3,
        "title": "İki halkayı birbirine bağla",
        "goal": "Tığ veya kancayla pırpır eklemesi yap.",
        "duration_minutes": 30,
        "activity": "İkinci halkayı örerken ilk halkanın yan pırpırından ilmek çekip iki halkayı birleştir."
      },
      {
        "day": 4,
        "title": "Dört yapraklı yonca motifi",
        "goal": "İlk simetrik küçük motifi bitir.",
        "duration_minutes": 30,
        "activity": "Aynı taban noktasından çıkan 3 veya 4 halkayı birbirine ekleyerek ilk çiçeğini oluştur."
      },
      {
        "day": 5,
        "title": "Zincir (kemer) tekniği",
        "goal": "Halkalar arası geçiş köprüleri ör.",
        "duration_minutes": 25,
        "activity": "Yumaktan gelen ikinci ipi veya ikinci mekiği ekleyip halkalar arasında kavisli zincirler çalış."
      },
      {
        "day": 6,
        "title": "Kitap ayracı veya küpe",
        "goal": "Kullanılabilir ilk aksesuarı üret.",
        "duration_minutes": 35,
        "activity": "Arka arkaya 4-5 motifli zincir sırası örüp kitap ayracı ya da küpe formu oluştur."
      },
      {
        "day": 7,
        "title": "Kola/ütü ile form verme",
        "goal": "Danteli sertleştirip kalıcı hâle getir.",
        "duration_minutes": 20,
        "activity": "İp uçlarını dikip gizle, motifleri nemlendirip düz bir zeminde iğneleyerek kurumaya bırak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: mekik oyası nasıl yapılır başlangıç dersi",
        "url": "https://www.youtube.com/results?search_query=mekik+oyas%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7+dersi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: shuttle tatting for absolute beginners double stitch",
        "url": "https://www.youtube.com/results?search_query=shuttle+tatting+for+absolute+beginners+double+stitch",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çift düğümün ikinci yarısında ipi ters çevirmeyi (flip) unutup düğümleri mekik ipine kilitlemek.",
      "İlk denemede kaygan naylon oya ipi kullanıp düğümlerin elden kaymasına neden olmak.",
      "Hatalı düğümü sökmeye çalışırken ince ipliği koparmak yerine mekiği geri sarmayı denememek."
    ],
    "quit_reasons": [
      {
        "reason": "Düğümler sürekli kilitleniyor, halkayı kapatamıyorum.",
        "solution": "İki farklı renkte kalın makrome ipi kullan; böylece hangi ipin çekirdek ip, hangisinin düğüm ipi olduğunu gözünle net görürsün."
      },
      {
        "reason": "Mekik hareketi ellerime çok yabancı geliyor.",
        "solution": "Düğüm hareketi oturana kadar her gün sadece 10 dakikalık kısa tekrarlar yap; kas hafızası 3. günde birden açılır."
      },
      {
        "reason": "Hata yapınca sökmek imkânsız geliyor.",
        "solution": "Halkayı henüz kapatmadıysan ince bir toplu iğne ucuyla son düğümü nazikçe gevşetip geri açabilirsin."
      }
    ]
  },
  "bobin-danteli": {
    "shortDescription": "Dolgulu bir yastığın üzerinde ahşap bobinleri ikili gruplar hâlinde çaprazlayıp bükerek yüzyıllık Avrupa dantel şeritleri örersin. Ahşap bobinlerin çıkardığı hafif takırtı eşliğinde ipliklerin örülüşünü izlemek hipnotize edicidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 1,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "16 adet ahşap dantel bobini (kopilya çubuğu)",
          "is_mandatory": true,
          "approx_cost": 520,
          "note": "İlk örgüler için 8 veya 12 çift (16 bobin) temel şerit çalışmalarına fazlasıyla yeter."
        },
        {
          "item": "Sıkı doldurulmuş dantel yastığı (kırlent veya silindir minder)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Toplu iğneleri sıkıca tutabilecek sertlikte talaş veya sünger/keçe kaplı olmalıdır."
        },
        {
          "item": "Merserize pamuklu dantel ipi, 50 adet ince cam başlı toplu iğne ve desen kartonu",
          "is_mandatory": true,
          "approx_cost": 230,
          "note": "İğnelerin ince ve paslanmaz olması dantelde leke kalmasını önler."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 çift bobinle temel bez dokuma (cloth stitch) şeridi",
      "duration_minutes": 25,
      "materials_needed": "8 bobin (4 çift), dantel yastığı, toplu iğneler, 2 farklı renk pamuk ip ve kareli kâğıt.",
      "home_alternative": "Özel yastık ve bobin almadan önce kalın bir mantar panoyu yastık yerine, 8 adet tahta mandalı da bobin yerine kullanarak tekniği ücretsiz deneyebilirsin.",
      "steps": [
        "Kareli bir kâğıda 1 cm aralıklarla 4 sütun ve 8 satır nokta çizip yastığa sabitle.",
        "4 bobin çiftine ip sar; ortadan geçen 1 çifti kontrast renkte seç ki yürüyen ipi kolayca gör.",
        "Üst satırdaki noktalara iğne batırıp 4 çifti yan yana as.",
        "Soldaki iki çifti al; sağdakini sola (çapraz), her çiftin kendi ipini de sola (bük) ve tekrar ortadaki ikiliyi çaprazla.",
        "En sağdaki iğneye ulaştığında köşe iğnesini batırıp aynı hareketi sola dönerek tekrarla."
      ],
      "success_criterion": "Kontrast renkli taşıyıcı ip her sırada soldan sağa, sağdan sola zikzak yaparak düzgün bir bez şeridi örüyorsa tekniği kavradın.",
      "expected_outcome": "Yaklaşık 4-5 cm uzunluğunda düzgün dokulu ilk dantel şeridi.",
      "safety_note": "Onlarca toplu iğneyle çalışırken iğneleri mutlaka yastığın kullanmadığın yan köşesine düzenli diz."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Bobin sarma ve kilit ilmeği",
        "goal": "İpi koparmadan açılmayan bobin hazırla.",
        "duration_minutes": 30,
        "activity": "8 bobini çiftler hâlinde sar ve her birine kilit ilmeği (half hitch) atmayı öğren."
      },
      {
        "day": 2,
        "title": "Çapraz ve bük hareketi",
        "goal": "İki temel el hareketini ezberle.",
        "duration_minutes": 40,
        "activity": "4 çiftle düz bez dokuma (CTC) hareketini yaparak kısa bir deneme şeridi ör."
      },
      {
        "day": 3,
        "title": "Yarım dikiş (Half Stitch)",
        "goal": "Delikli ve hafif tül doku elde et.",
        "duration_minutes": 40,
        "activity": "Yalnızca 'çapraz-bük' (CT) adımıyla şeffaf ağ dokulu bir şerit örüp bez dokumayla karşılaştır."
      },
      {
        "day": 4,
        "title": "Tam dikiş ve kenar iğneleme",
        "goal": "Dantel kenarlarını eşit pürüzsüzlükte tut.",
        "duration_minutes": 45,
        "activity": "Kenar dönüşlerinde çift büküm ekleyerek düzgün kenar halkaları oluştur."
      },
      {
        "day": 5,
        "title": "Örümcek (Spider) veya yaprak deseni",
        "goal": "Şeridin ortasına ilk motifi yerleştir.",
        "duration_minutes": 45,
        "activity": "6 çift bobinle ortada bükülmüş bacakları olan basit örümcek motifini çalış."
      },
      {
        "day": 6,
        "title": "Kitap ayracı dokuma",
        "goal": "İlk tamamlanmış ürünü ör.",
        "duration_minutes": 50,
        "activity": "Bez dokuma ve yarım dikişi dönüşümlü kullanarak 15 cm uzunluğunda kitap ayracı ör."
      },
      {
        "day": 7,
        "title": "İğneleri çıkar ve bağla",
        "goal": "Danteli yastıktan sağlamca kaldır.",
        "duration_minutes": 35,
        "activity": "Alt uçtaki ipleri ikişer ikişer düğümleyip püskül kes, iğneleri çıkararak ayracı incele."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bobin danteli nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=bobin+danteli+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bobbin lace for beginners cloth stitch half stitch",
        "url": "https://www.youtube.com/results?search_query=bobbin+lace+for+beginners+cloth+stitch+half+stitch",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bobinleri iki elle aynı anda hareket ettirmek yerine tek tek alıp sıralamayı karıştırmak.",
      "İpi bobine ters yönde sarıp gerdirince kilit ilmeğinin açılmasına yol açmak.",
      "İğneleri desene dik değil yana yatık batırıp örgü deliklerini kaydırmak."
    ],
    "quit_reasons": [
      {
        "reason": "İpler sürekli karışıyor, hangisinin hangi çift olduğunu kaybediyorum.",
        "solution": "İlk 3 projeni mutlaka her çifti farklı renkte kalın pamuk iplerle (örneğin 30 numara kordonet) çalış."
      },
      {
        "reason": "Ekipman maliyeti ve yastık boyutu fazla geliyor.",
        "solution": "Büyük silindir yastık yerine 30x30 cm yüksek yoğunluklu strafor/mantar blok üzerine keçe geçirerek taşınabilir mini yastık yap."
      },
      {
        "reason": "Çok yavaş ilerliyor.",
        "solution": "Büyük örtüler yerine bileklik, kolye, yaka kenarı veya kitap ayracı gibi az bobinle bir haftada biten küçük tasarımlar seç."
      }
    ]
  },
  "boncuk-dokuma": {
    "shortDescription": "Minik bir tezgâhta çözgü tellerinin arasına renkli cam kum boncukları sıra sıra yerleştirerek bileklikler, kemerler ve geometrik takılar dokursun. Kareli kâğıda çizdiğin piksel desenlerin bileğinde parladığını görmek çok keyiflidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "Ayarlanabilir metal veya ahşap boncuk dokuma tezgâhı",
          "is_mandatory": true,
          "approx_cost": 360,
          "note": "Yaylı çözgü çubuğu olan basit bir masaüstü tezgâh uzun süre iş görür."
        },
        {
          "item": "4-5 renk 11/0 boy cam kum boncuk seti (örneğin Miyuki veya Çek boncuğu)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Silindirik veya düzgün kesimli 11/0 boncuklar sıraların taş gibi hizalanmasını sağlar."
        },
        {
          "item": "Naylon boncuk ipi, uzun ince boncuk iğnesi ve küçük keçe boncuk matı",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Keçe mat boncukların masadan yuvarlanıp dökülmesini önler."
        },
        {
          "item": "Bileklik kapama klipsi ve uç sıkıştırma aparatları",
          "is_mandatory": false,
          "approx_cost": 110,
          "note": "İpleri düğümlemek yerine şık metal klipsle bitirmek istersen kullanabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "5 boncuk eninde ilk geometrik şerit denemesi",
      "duration_minutes": 25,
      "materials_needed": "Boncuk tezgâhı, 2-3 renk kum boncuk, boncuk ipi, ince iğne, keçe mat veya havlu.",
      "home_alternative": "Tezgâhın yoksa bir kutunun üstüne ya da kalın bir kitaba yan yana 6 adet paralel ip bantlayarak aynı dokuma hareketini ücretsiz test edebilirsin.",
      "steps": [
        "Tezgâha boncuk genişliğine uygun aralıkta 6 adet gergin ve paralel çözgü ipi bağla.",
        "Yaklaşık 1.5 metre atkı ipini iğneye tak ve ucunu en soldaki çözgü ipine düğümle.",
        "İğneye desen sırasına göre 5 adet kum boncuk al.",
        "Boncukları çözgü iplerinin altına yerleştirip parmağınla yukarı iterek her iki çözgü arasına 1 boncuk oturt.",
        "İğneyi çözgü tellerinin üstünden kalacak şekilde aynı 5 boncuğun içinden sağdan sola geri geçirip ipi çek."
      ],
      "success_criterion": "Boncuklar dikey iplerin arasına sıkıca kilitlenmiş ve parmağınla ittiğinde aşağı düşmüyorsa dokuma sırası doğrudur.",
      "expected_outcome": "2-3 cm uzunluğunda düzgün hizalanmış ilk renkli boncuk dokusu.",
      "safety_note": "Küçük cam boncukları yere dökmemek için mutlaka kenarlı bir tepsi veya havlu üstünde çalış."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Çözgü kurulumu ve ilk sıralar",
        "goal": "Alttan yerleştirip üstten kilitleme refleksini kazan.",
        "duration_minutes": 25,
        "activity": "6 çözgü teli kur ve düz tek renkle 15 sıra boyunca eşit gerginlikte dokuma yap."
      },
      {
        "day": 2,
        "title": "Kareli kâğıtta desen çizimi",
        "goal": "Kendi 7 boncuklu piksel şablonunu tasarla.",
        "duration_minutes": 20,
        "activity": "Kareli deftere 7 sütunluk baklava veya ok deseni çizip renk kodlarını belirle."
      },
      {
        "day": 3,
        "title": "Bileklik başlangıcı",
        "goal": "8 çözgü teliyle desenli dokumaya başla.",
        "duration_minutes": 30,
        "activity": "8 çözgü ipi kur ve tasarladığın desenin ilk yarısını (yaklaşık 7 cm) dokuyup kontrol et."
      },
      {
        "day": 4,
        "title": "İp ekleme ve uzatma",
        "goal": "İp bittiğinde belli etmeden yeni ip bağla.",
        "duration_minutes": 30,
        "activity": "İpi sıranın içinde gizli düğümle bitir, yeni ipi aynı yoldan yürütüp bilekliğin ikinci yarısını tamamla."
      },
      {
        "day": 5,
        "title": "Çözgü iplerini dokuma (weaving in)",
        "goal": "Uçları temiz ve sağlam kapat.",
        "duration_minutes": 25,
        "activity": "Bilekliği tezgâhtan çıkar ve uçtaki tüm çözgü iplerini iğneyle boncuk sıralarının içine yürütüp gizle."
      },
      {
        "day": 6,
        "title": "Klips veya makrome kapama",
        "goal": "Takıyı bileğe takılabilir hâle getir.",
        "duration_minutes": 25,
        "activity": "İki uca halka ve klips ekle ya da kalan çözgü iplerinden kayar düğümlü kapama ör."
      },
      {
        "day": 7,
        "title": "İkinci bileklik veya yüzük",
        "goal": "Süreci baştan sona hızla tekrarla.",
        "duration_minutes": 30,
        "activity": "Artan boncuklarla 5 sütunlu ince bir boncuk yüzük dokuyup bitir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: tezgah boncuk dokuma bileklik nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=tezgah+boncuk+dokuma+bileklik+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bead loom bracelet tutorial for beginners",
        "url": "https://www.youtube.com/results?search_query=bead+loom+bracelet+tutorial+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İğneyi dönüşte çözgü tellerinin altından geçirip boncukların sabitlemeden düşmesine neden olmak.",
      "İlk denemede 15-20 sıra genişliğinde karmaşık bir bileklik seçip çözgü ipi düğümlemek.",
      "Boncuk sırasını çok sert çekip bilekliğin kenarlarını kavisli hâle getirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Boncuklar sürekli dökülüp etrafa saçılıyor.",
        "solution": "Çalışırken boncukları minik kapaklı kutularda değil, kenarları yüksek düz bir keçe kaplı tepsinin içinde açık tut."
      },
      {
        "reason": "Tezgâh bitimindeki onlarca ipi gizlemek çok yorucu.",
        "solution": "Çözgüyü tek tek bağlamak yerine tezgâhsız peyote/tuğla tekniğine ya da metal sürgülü klipslerle tek hamlede bitirmeye geç."
      },
      {
        "reason": "İğne sonradan boncukların içinden geçerken boncuğu kırıyor.",
        "solution": "En fazla 10 veya 12 numara ince esnek boncuk iğnesi kullan ve aynı boncuktan 3 kereden fazla ip geçirme."
      }
    ]
  },
  "kumihimo": {
    "shortDescription": "Yuvarlak bir köpük diskin çentiklerine renkli ipleri yerleştirip belirli bir sırayla çaprazlayarak sımsıkı, yuvarlak ve örgü desenli Japon kordonları örersin. Adımları ritmik olduğu için izlerken ya da dinlerken kolayca bileklik üretirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.6,
      "creativity": 0.7,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 140,
      "starter_kit": [
        {
          "item": "32 çentikli yuvarlak EVA köpük kumihimo diski",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Yüksek yoğunluklu sert köpük diskler ipleri sağlam tutar ve yıllarca aşınmaz."
        },
        {
          "item": "4 farklı renkte 1-1.5 mm saten rattail veya mumlu pamuk kordon ipi",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Saten kordonlar hem kolay kayar hem desenleri çok parlak gösterir."
        },
        {
          "item": "Ağırlık klipsi veya orta deliğe takılacak küçük ağırlık ile uç kapama aparatları",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Altına asılan küçük bir ağırlık örgünün gergin ve düzgün çıkmasını sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "8 ipli ilk sarmal (spiral) bileklik örneği",
      "duration_minutes": 20,
      "materials_needed": "Yuvarlak kumihimo diski (veya kalın karton), 2 farklı renkten 4'er adet 60 cm ip ve küçük bir kıskaç/ağırlık.",
      "home_alternative": "Köpük diskin yoksa karton bir bardak altlığından daire kesip kenarlarına 8 çentik açarak ve ortasını delerek aynı anda ücretsiz başlayabilirsin.",
      "steps": [
        "İki renkten 4'er adet yaklaşık 60 cm ip kesip ortadan tek düğümle birleştir ve diskin orta deliğinden geçir.",
        "Diski saat kadranı gibi düşün; aynı renkten 2 ipi 12'nin iki yanına, 2 ipi 6'nın iki yanına; diğer rengi 3 ve 9'un iki yanına yerleştir.",
        "Üst sağdaki ipi alıp alt sağdaki çiftin sağına tak (artık altta 3 ip var).",
        "Alt soldaki ipi alıp üst soldaki çiftin soluna tak.",
        "Diski 90 derece saat yönünün tersine çevir ve aynı iki adımı durmadan tekrarlayarak 6 cm ör."
      ],
      "success_criterion": "Orta delikten aşağı doğru sarkan kordon yuvarlak, sıkı ve düzenli spiral çizgiler oluşturuyorsa ritmi yakaladın.",
      "expected_outcome": "İki renk sarmal desenli yaklaşık 6-8 cm uzunluğunda kordon.",
      "safety_note": "Saten iplerin ucunu yakarak kapatacaksan yetişkin denetimi veya dikkatli çakmak kullanımıyla havalandırılan alanda yap."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "8 ipli temel Yuvarlak Kongo (Kongoh Gumi)",
        "goal": "Temel 3 adım ritmini ezberle.",
        "duration_minutes": 20,
        "activity": "2 renk, 8 ip kullanarak ilk spiral bileklik parçasını 10 cm uzunluğa kadar ör."
      },
      {
        "day": 2,
        "title": "İlk bilekliği bitir ve kapat",
        "goal": "Temiz düğüm veya klips bitirişi öğren.",
        "duration_minutes": 20,
        "activity": "Bilek ölçüne ulaşan örgüye kayar düğüm veya yapıştırmalı metal uç klipsi tak."
      },
      {
        "day": 3,
        "title": "Çizgili veya V (Chevron) desen",
        "goal": "Renk diziliminin deseni nasıl değiştirdiğini gör.",
        "duration_minutes": 20,
        "activity": "8 ipi farklı çentik çiftlerine yerleştirerek spiral yerine dikey şeritli veya ok desenli örgü çıkar."
      },
      {
        "day": 4,
        "title": "12 veya 16 ipli kalın örgüye geç",
        "goal": "Daha dolgun kordon dokusu üret.",
        "duration_minutes": 25,
        "activity": "4 renkten 16 ip kurup anahtarlık veya çanta askısı için kalın yuvarlak örgüye başla."
      },
      {
        "day": 5,
        "title": "Boncuklu kumihimo denemesi",
        "goal": "İplere boncuk dizerek ışıltılı takı yap.",
        "duration_minutes": 25,
        "activity": "8 ipe önceden kum boncuklar geçir ve her ip değişiminde düğüm noktasına bir boncuk indir."
      },
      {
        "day": 6,
        "title": "Yassı (kare) kumihimo diski",
        "goal": "Yassı kurdele kordon formunu dene.",
        "duration_minutes": 20,
        "activity": "Yuvarlak diskteki 7 veya 8 ipli yassı şerit şemasını kullanarak bileklik için düz şerit ör."
      },
      {
        "day": 7,
        "title": "Seri üretim ve hediyeleştirme",
        "goal": "Beğendiğin tekniği hızlıca tekrarla.",
        "duration_minutes": 20,
        "activity": "Sevdiğin bir renk kombinasyonuyla arkadaşın için 18 cm'lik bir bileklik veya gözlük ipi tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kumihimo bileklik yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=kumihimo+bileklik+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to make a kumihimo bracelet 8 strands",
        "url": "https://www.youtube.com/results?search_query=how+to+make+a+kumihimo+bracelet+8+strands",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Diski çevirmeyi unutup hep aynı iki ip çiftini yer değiştirerek düğümü kilitlemek.",
      "İpi bileklik uzunluğundan kısa kesip tam ortada yetmemesine neden olmak (ip boyu hedefin en az 3 katı olmalı).",
      "Mola sonrası yanlış yöndeki ipi çekip desende kesinti yaratmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tüm bileklikler birbirine benziyor, sıkıldım.",
        "solution": "Aynı teknikte boncuk eklemeyi, metal tel kullanmayı veya gözlük askısı, anahtarlık ve kamera askısı gibi farklı ürünler üretmeyi dene."
      },
      {
        "reason": "Uzun ipler düğüm oluyor.",
        "solution": "İpleri keser kesmez uçlarını basit plastik bobinlere sararak yalnızca 15 cm çalışma payı açık bırak."
      },
      {
        "reason": "Bitiriş düğümlerim kaba görünüyor.",
        "solution": "Uçları bantlayıp kestikten sonra iç çapı kordona uyan hazır metal mıknatıslı veya kancalı uç kapama tak."
      }
    ]
  },
  "kumas-aplike": {
    "shortDescription": "Renkli kumaşlardan kestiğin yaprakları, harfleri veya illüstratif figürleri bir tişörtün, bez çantanın ya da kırlentin üzerine yerleştirip kenarlarından dikersin. Kumaşlarla adeta kolaj yapıp günlük eşyalarını kişisel birer sanat eserine dönüştürürsün.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.6,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 180,
      "starter_kit": [
        {
          "item": "Çift taraflı yapışkanlı tela (aplike kağıdı, 1 metre)",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Ütüyle yapıştığı için dikerken kumaş figürünün kaymasını tamamen engeller."
        },
        {
          "item": "Taban kumaş/ham bez çanta ve renkli pamuklu artık kumaş paketi",
          "is_mandatory": true,
          "approx_cost": 310,
          "note": "Eskimiş gömlekler veya mutfak havluları da harika desen malzemesidir."
        },
        {
          "item": "Küçük keskin makas, nakış iğnesi ve 4 renk muline ip",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "İnce uçlu makas kıvrımlı yaprak ve harf şekillerini temiz kesmeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Battaniye dikişiyle yaprak motifli ilk aplike örneği",
      "duration_minutes": 25,
      "materials_needed": "İki zıt renkte pamuklu kumaş parçası, makas, kurşun kalem, nakış iğnesi ve muline ip.",
      "home_alternative": "Yapışkanlı telan yoksa figürü kumaşa iki adet toplu iğneyle ortadan sabitleyip teyel atarak da aynı dikişi çalışabilirsin.",
      "steps": [
        "Arka kâğıda veya doğrudan artık kumaşın tersine yaklaşık 6 cm boyunda basit bir yaprak şekli çiz ve kes.",
        "Yaprağı zıt renkteki taban kumaşın ortasına yerleştirip iki toplu iğneyle sabitle.",
        "3 katlı muline ipi iğneye takıp taban kumaşın altından tam yaprak kenarının dışından çık.",
        "Yaklaşık 4 mm içeri ve yana batarak iğneyi ip halkasının içinden geçirip battaniye dikişi (blanket stitch) oluştur.",
        "Yaprağın tüm çevresini eşit aralıklarla dolaşıp başlangıç noktasında arkaya gizli düğüm at."
      ],
      "success_criterion": "Yaprak kenarları tabana sıkıca oturmuş ve aradan ip atlaması olmadan düzenli dik açılı dikişler dizilmişse başarılısın.",
      "expected_outcome": "Temiz kenarlı, el dikişli yaprak motifli ilk kumaş paneli.",
      "safety_note": "Sıcak ütüyle yapışkan tela kullanırken ütü tabanını korumak için yağlı pişirme kâğıdı kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kalıp ve kesim alıştırması",
        "goal": "Temiz kavisli kesim ve battaniye dikişi yap.",
        "duration_minutes": 25,
        "activity": "Artık kumaşlardan daire ve yaprak kesip küçük bir kare kumaşta battaniye dikişini oturt."
      },
      {
        "day": 2,
        "title": "Yapışkanlı tela kullanımı",
        "goal": "Sıfır kaymayla çoklu katman hazırla.",
        "duration_minutes": 25,
        "activity": "Çift taraflı telayı 3 farklı renk kumaşa ütüleyip bir ev veya ağaç figürü parçalarını kes."
      },
      {
        "day": 3,
        "title": "Bez çanta kompozisyonu",
        "goal": "Katman sırasını planla.",
        "duration_minutes": 25,
        "activity": "Kestiğin parçaları ham bez çanta üzerine yerleştir, ütüleyerek konumlarını sabitle."
      },
      {
        "day": 4,
        "title": "Ana hat dikişleri",
        "goal": "Tüm figür kenarlarını sağlamlaştır.",
        "duration_minutes": 35,
        "activity": "Çantanın üzerindeki şekillerin çevresini uyumlu veya kontrast ipliklerle battaniye dikişiyle dik."
      },
      {
        "day": 5,
        "title": "Nakış detayları ekle",
        "goal": "Aplike ile nakışı birleştir.",
        "duration_minutes": 30,
        "activity": "Yaprak damarları, çiçek sapları veya pencere çerçevelerini sap işi dikişle çizerek derinlik kat."
      },
      {
        "day": 6,
        "title": "Tersine aplike veya kıvrımlı kenar",
        "goal": "Farklı bir tekniği test et.",
        "duration_minutes": 25,
        "activity": "Artık kumaş üzerinde iğneyle kenar kıvırma (needle-turn) tekniğiyle saçaksız bir yama dene."
      },
      {
        "day": 7,
        "title": "Buharlı ütü ve kontrol",
        "goal": "Çantanı kullanıma hazırla.",
        "duration_minutes": 15,
        "activity": "Arka yüzdeki ipleri temizle, çantayı tersinden buharlı ütüleyip ilk aplike projeni tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kumaş aplike nasıl yapılır battaniye dikişi",
        "url": "https://www.youtube.com/results?search_query=kuma%C5%9F+aplike+nas%C4%B1l+yap%C4%B1l%C4%B1r+battaniye+diki%C5%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: hand applique blanket stitch tutorial for beginners",
        "url": "https://www.youtube.com/results?search_query=hand+applique+blanket+stitch+tutorial+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Esnek jarse tişört üzerine sert tela ve esnemeyen kumaş koyup esneyince dikişlerin çekmesine yol açmak.",
      "Telayı doğrudan ütü masasına temas ettirip yapıştırıcıyı ütü tabanına bulaştırmak.",
      "Çok küçük ve ince detaylı harflerle başlayıp kesim sırasında dağılmak."
    ],
    "quit_reasons": [
      {
        "reason": "Dikişlerim aynı hizada durmuyor, kaba görünüyor.",
        "solution": "Sol başparmağının kenarını veya kalemle işaretlediğin küçük noktaları rehber alarak 3-4 mm aralık sabitliği sağla."
      },
      {
        "reason": "Yıkadıktan sonra kenarlardan iplikler çıkıyor.",
        "solution": "Ham kenarlı (raw-edge) aplike yerine kenarları 4 mm içe kıvırarak gizli dikişle (needle-turn) sabitle."
      },
      {
        "reason": "Desen çizmekte zorlanıyorum.",
        "solution": "Serbest çizim yerine yaprak, bulut, geometrik bloklar veya basit siluet şablonlarının çıktısını alıp kullan."
      }
    ]
  },
  "kostum-tasarimi-ve-cosplay": {
    "shortDescription": "Sevdiğin film, oyun ve anime karakterlerinin zırhlarını, aksesuarlarını ve kostümlerini EVA köpükten kumaşa kadar sıfırdan inşa edersin. Hayali bir dünyaya ait parçayı gerçek hayatta elinde tutmak ve giymek benzersiz bir haz verir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 1,
      "physical_movement": 0.3,
      "discovery_curation": 0.6,
      "digital_making": 0.2,
      "relaxation": 0.3,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 500,
      "starter_kit": [
        {
          "item": "Yüksek yoğunluklu EVA köpük levhalar (5 mm ve 2 mm)",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Zırh, bileklik ve aksesuar gövdesi için esnek ama formunu koruyan en temel malzemedir."
        },
        {
          "item": "Sıcak hava tabancası (heat gun)",
          "is_mandatory": true,
          "approx_cost": 950,
          "note": "EVA köpüğü ısıtıp kalıba oturtmak ve gözeneklerini kapatmak için gereklidir."
        },
        {
          "item": "Maket bıçağı, yedek bıçak ucu, metal cetvel ve kontakt yapıştırıcı (Bally/Pattex)",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Köpüğü temiz kesmek için bıçak ucunu çok sık bilemeli veya yenilemelisin."
        },
        {
          "item": "Esnek astar (Plasti Dip/PVA tutkal) ve temel akrilik boya seti",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Astar atılmadan boyanan köpük boyayı emer ve bükülünce çatlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kâğıt şablonla şekillendirilmiş ilk basit zırh bilekliği (bracer)",
      "duration_minutes": 30,
      "materials_needed": "Kâğıt, makas, kurşun kalem, 5 mm EVA köpük (veya kalın spor matı parçası), maket bıçağı ve saç kurutma makinesi/sıcak hava tabancası.",
      "home_alternative": "EVA köpük ve sıcak hava tabancan yoksa eski ince karton veya yoga matı parçasını saç kurutma makinesiyle ısıtıp bileklik formu vermeyi ücretsiz deneyebilirsin.",
      "steps": [
        "Kâğıdı ön koluna sar, kurşun kalemle bilekten dirseğe daralan yamuk bir kılıf çiz ve simetrik katlayıp kes.",
        "Kâğıt kalıbı koluna tutup tam oturduğundan emin ol ve çizgileri EVA köpüğe aktar.",
        "Maket bıçağını dik (90 derece) tutarak tek hamlede köpüğü kes.",
        "Isı tabancasıyla köpüğün iki yüzünü yakmadan 15-20 saniye ısıt ve hemen bir şişe ya da kolunun üzerinde kıvırıp soğuyana dek tut.",
        "İnce şerit detay parçaları kesip kontakt yapıştırıcı veya sıcak silikonla üstüne yerleştir."
      ],
      "success_criterion": "Bileklik soğuduktan sonra açılmadan kavisli formunu koruyor ve kesim kenarları düzgün görünüyorsa ilk zırh parçan tamamdır.",
      "expected_outcome": "Boyamaya hazır, koluna tam oturan kavisli bir zırh bilekliği gövdesi.",
      "safety_note": "Kontakt yapıştırıcı ve sıcak hava tabancasıyla mutlaka iyi havalandırılan odada çalış; maske tak ve sıcak uca dokunma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Referans ve kâğıt kalıp",
        "goal": "Kendi bedenine tam oturan şablon çıkar.",
        "duration_minutes": 45,
        "activity": "Basit bir zırh bilekliği veya omuzluk seç, streç film ve kağıt bantla kendi kalıbını çıkarıp kâğıda aktar."
      },
      {
        "day": 2,
        "title": "Köpük kesimi ve açılı birleşim",
        "goal": "Temiz 90 ve 45 derece kesimler yap.",
        "duration_minutes": 50,
        "activity": "Kalıbı EVA köpüğe aktar, maket bıçağıyla kes ve birleşim yerlerini zımparayla pürüzsüzleştir."
      },
      {
        "day": 3,
        "title": "Isıyla form verme ve yapıştırma",
        "goal": "Düz köpüğü üç boyutlu zırha dönüştür.",
        "duration_minutes": 55,
        "activity": "Parçaları sıcak hava tabancasıyla kavisle, kontakt yapıştırıcıyı kurutup birleştir."
      },
      {
        "day": 4,
        "title": "Detay kabartmalar ve kaplama",
        "goal": "Görsel derinlik kat.",
        "duration_minutes": 50,
        "activity": "2 mm köpükten kenar şeritleri ve perçin benzeri kabartmalar ekle; birleşim yarıklarını dolguyla kapat."
      },
      {
        "day": 5,
        "title": "Mühürleme ve astar",
        "goal": "Boya tutacak esnek yüzey hazırla.",
        "duration_minutes": 40,
        "activity": "Tüm parçayı sıcak havayla mühürle ve 2 ince kat beyaz tutkal/esnek astar sürüp kurumasını bekle."
      },
      {
        "day": 6,
        "title": "Baz boya ve eskitme (weathering)",
        "goal": "Gerçek metal veya deri görünümü ver.",
        "duration_minutes": 60,
        "activity": "Siyah veya metalik baz katı boya, ardından kuru fırça ve koyu sulu yıkamayla (wash) gölgelendirme yap."
      },
      {
        "day": 7,
        "title": "Kayış montajı ve prova",
        "goal": "Parçayı giyilebilir hâle getir.",
        "duration_minutes": 45,
        "activity": "Arkasına elastik bant veya toka kayışı yapıştır, mat vernikle koru ve koluna takıp test et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: eva köpük cosplay zırh yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=eva+k%C3%B6p%C3%BCk+cosplay+z%C4%B1rh+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: EVA foam cosplay armor tutorial for beginners",
        "url": "https://www.youtube.com/results?search_query=EVA+foam+cosplay+armor+tutorial+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk projede tam vücut zırhı veya dev bir silah seçip yarı yolda tükenmek.",
      "Kontakt yapıştırıcıyı beklemeden hemen bastırıp parçaların eğri kaymasına neden olmak.",
      "Köpüğü sıcak hava tabancasıyla mühürlemeden boyayıp pullanmaya yol açmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tam bir kostüm aylarca sürüyor ve çok pahalıya çıkıyor.",
        "solution": "Tüm kostüm yerine 'dolap cosplay'i' yaklaşımıyla sadece karakterin ikonik bir bilekliğini, tokasını veya pelerinini üreterek başla."
      },
      {
        "reason": "Boya ve yapıştırıcı kokusu evde çalışmayı zorlaştırıyor.",
        "solution": "Kontakt yapıştırıcı yerine düşük kokulu su bazlı kontak yapıştırıcılar kullan ve zımpara/astar işini balkona taşı."
      },
      {
        "reason": "Kalıp çıkaramıyorum, ölçüler tutmuyor.",
        "solution": "Ücretsiz veya uygun fiyatlı topluluk PDF şablonlarıyla (Kamui/Punished Props tarzı) başlayıp zamanla kendi kalıbını çiz."
      }
    ]
  },
  "sapka-tasarimi": {
    "shortDescription": "Yün keçeyi ya da hasır örmeyi buharla yumuşatıp ahşap kalıpların üzerine gererek zamansız fötrler, bereler ve kokteyl şapkaları şekillendirirsin. Tek bir düz malzemenin ellerinde heykelsi bir siluete bürünmesini izlemek büyüleyicidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.5,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Yün keçe şapka taslağı (cone/capeline) veya sertleştirilmiş sinamay kumaş",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "İlk form verme denemelerinde %100 yün keçe taslağı çok kolay esner."
        },
        {
          "item": "Kafa ölçüne uygun köpük veya ahşap şapka kalıbı (millinery block)",
          "is_mandatory": true,
          "approx_cost": 850,
          "note": "Köpük kalıbı streç film ve kalın alüminyum folyoyla sararak iğneye dayanıklı hâle getirebilirsin."
        },
        {
          "item": "Şapka teli (millinery wire), grogren iç şerit, toplu iğne ve iğne-iplik",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Grogren şerit şapkanın alın kısmına dikilerek formun bozulmasını önler."
        },
        {
          "item": "El tipi buharlı ütü veya sertleştirici kola (stiffener)",
          "is_mandatory": false,
          "approx_cost": 450,
          "note": "Evdeki buharlı ütünün buhar püskürtme özelliği başlangıçta yeterli olur."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Buhar ve kâse kalıpla minik kokteyl şapkası (fascinator) tabanı",
      "duration_minutes": 25,
      "materials_needed": "20x20 cm kalın yün keçe parçası, ters çevrilmiş yuvarlak kâse, buharlı ütü (veya çaydanlık buharı), sağlam ip ve toplu iğneler.",
      "home_alternative": "Özel şapka taslağın ve ahşap kalıbın yoksa bir parça hobi keçesi ve mutfaktaki metal/cam kâsenin dış yüzeyini kalıp olarak kullanıp ücretsiz test edebilirsin.",
      "steps": [
        "Ters çevirdiğin kâseyi yağlı kâğıt veya streç filmle kapla.",
        "Keçeyi kâsenin tam ortasına yerleştir ve her yanına 15 saniye boyunca buhar tutarak lifleri yumuşat.",
        "Keçe sıcakken parmaklarınla kâsenin kıvrımlarına bastırıp aşağı doğru nazikçe ger.",
        "Kâsenin dip çizgisine sağlam bir ip dolayarak sıkıca düğümle ve pileleri iğnelerle gerginleştir.",
        "Tamamen soğuyup kurumasını bekle (sonrasında kesip kenarını süsleyebilirsin)."
      ],
      "success_criterion": "Kâsedeki ipi çözüp keçeyi çıkardığında parça çökmüyor ve kâsenin kubbe formunu koruyorsa kalıplama mantığını çözdün.",
      "expected_outcome": "Kubbe formlu, süslemeye hazır minik bir kokteyl şapkası gövdesi.",
      "safety_note": "Sıcak buhara çıplak elle yaklaşma; ıslak veya sıcak keçeye bastırırken pamuk eldiven ya da kuru bez kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Baş ölçüsü ve kalıp hazırlığı",
        "goal": "Doğru şapka ölçüsünü belirle.",
        "duration_minutes": 25,
        "activity": "Mezurayla baş çevreni ölç, kalıbı streç film ve iğne tutan banta sarıp temel şapka telini kes."
      },
      {
        "day": 2,
        "title": "Buharla kalıplama (Blocking)",
        "goal": "Keçeyi kırışıksız kalıba oturt.",
        "duration_minutes": 45,
        "activity": "Keçe taslağını buharla yumuşat, kalıba ger, kalıplama ipini bağla ve kenarları iğnele."
      },
      {
        "day": 3,
        "title": "Kuruma ve sertleştirme",
        "goal": "Formun kalıcılığını sağla.",
        "duration_minutes": 20,
        "activity": "Şapkanın iç yüzüne ince su bazlı sertleştirici sür (kuruması için ertesi güne bırak)."
      },
      {
        "day": 4,
        "title": "Kalıptan çıkarma ve kesim",
        "goal": "Kenar çizgisini simetrik kes.",
        "duration_minutes": 35,
        "activity": "İğneleri çıkar, tebeşirle siperlik veya kenar hattını işaretle ve keskin makasla temizce kes."
      },
      {
        "day": 5,
        "title": "Şapka teli ve kenar bitişi",
        "goal": "Kenar formunu sabitle.",
        "duration_minutes": 40,
        "activity": "Kenar hattına şapka telini sarma dikişle tuttur ve gerekirse ince kurdeleyle kapat."
      },
      {
        "day": 6,
        "title": "İç grogren şerit (Sweatband)",
        "goal": "Konfor ve iç dayanıklılık ekle.",
        "duration_minutes": 40,
        "activity": "Baş ölçüne göre kestiğin grogren şeridi şapkanın iç kenarına gizli dikişle dik."
      },
      {
        "day": 7,
        "title": "Dış süsleme ve kurdele",
        "goal": "Tasarımını tamamla.",
        "duration_minutes": 35,
        "activity": "Dış tepe dibine şerit, keçe fiyonk veya tüy yerleştirip görünmez dikişlerle sabitle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: keçe şapka yapımı kalıplama nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=ke%C3%A7e+%C5%9Fapka+yap%C4%B1m%C4%B1+kal%C4%B1plama+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner millinery blocking felt hat tutorial",
        "url": "https://www.youtube.com/results?search_query=beginner+millinery+blocking+felt+hat+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Keçe tamamen kurumadan kalıptan çıkarıp formun bozulmasına neden olmak.",
      "İç grogren şeridi dikmeden kullanıp şapkanın baş ölçüsüyle zamanla genişlemesine yol açmak.",
      "Sentetik hobi keçesini yün keçe sanıp buharla esnemeyeceğini fark etmemek."
    ],
    "quit_reasons": [
      {
        "reason": "Ahşap şapka kalıpları çok pahalı ve yer kaplıyor.",
        "solution": "İlk aşamada yüksek yoğunluklu köpük kafa mankeni kullan ya da büyük ahşap kalıp gerektirmeyen kesim-dikişli bereler ve kasketlerle başla."
      },
      {
        "reason": "Klasik fötr kalıplamak çok uzun ve zahmetli geliyor.",
        "solution": "Bir günde şekillendirilip süslenebilen minik kokteyl şapkaları (pillbox veya fascinator) ile hızla sonuç al."
      },
      {
        "reason": "Şapka teli uçları kumaşı delip dışarı çıkıyor.",
        "solution": "İki tel ucunu birbirinin üzerine 3 cm bindirip birleştirme borusu (joiner) veya sıkı sarılmış kağıt bantla kapat."
      }
    ]
  },
  "bez-bebek-yapimi": {
    "shortDescription": "Doğal pamuklu kumaşları kesip içine yumuşacık elyaf doldurarak kendi yüz ifadesi, saçı ve kıyafetleri olan sıcacık bez bebekler dikersin. Gözlerini işleyip elbisesini giydirdiğin an oyuncağın bir karaktere dönüşür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.7,
      "creativity": 0.9,
      "physical_movement": 0.1,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 220,
      "starter_kit": [
        {
          "item": "Ten rengi ve desenli pamuklu poplin/akfil kumaşlar",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Orta kalınlıkta pamuklu dokuma kumaşlar elyaf doldurunca esneyip formunu bozmaz."
        },
        {
          "item": "500 g silikon boncuk elyaf dolgu",
          "is_mandatory": true,
          "approx_cost": 130,
          "note": "Boncuk elyaf topaklanmadığı için kol ve bacaklarda pürüzsüz bir görünüm verir."
        },
        {
          "item": "El dikişi iğneleri, muline yüz işleme iplikleri ve saç için yün ip",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Yüz ifadesinde plastik göz yerine iplikle işleme yapmak çok daha güvenli ve sıcaktır."
        },
        {
          "item": "Kumaş makası ve uçan kumaş kalemi",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Küçük kıvrımlı parçalarda keskin bir kumaş makası işini çok kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek parça kalıptan minik bez bebek kafası ve yüz ifadesi",
      "duration_minutes": 25,
      "materials_needed": "Ten rengi pamuklu kumaş (veya eski açık renk tişört), elyaf/pamuk, iğne, dikiş ipi, siyah nakış ipi ve tahta çubuk.",
      "home_alternative": "Boncuk elyafın yoksa eski bir kırlentin içindeki elyaftan bir avuç alarak ve eski açık renk pamuklu gömlekten kumaş keserek ücretsiz başlayabilirsin.",
      "steps": [
        "Kâğıda 9 cm çapında yumuşak oval bir kafa çizip 5 mm dikiş payıyla iki kat kumaşa aktar.",
        "Alt kısımda 3 cm çevirme boşluğu bırakarak çemberi küçük geri dikişlerle (backstitch) sıkıca dik.",
        "Kavisli kenarlardaki fazla kumaşı 3 mm'ye indirip birkaç küçük çıt at.",
        "Kumaşı boşluktan tersine çevir ve tahta çubuk yardımıyla içine küçük parçalar hâlinde sıkıca elyaf doldur.",
        "Boşluğu gizli dikişle kapat, ardından iki nokta göz ve minik gülümseme işleyip allıkla yanaklara renk ver."
      ],
      "success_criterion": "Kafa sertçe dokunduğunda kırışıklık yapmadan pürüzsüz duruyor ve dikiş aralarından elyaf görünmüyorsa form başarılıdır.",
      "expected_outcome": "İfadeli yüze sahip, gövdeye eklenmeye hazır ilk bebek başı.",
      "safety_note": "Bebek küçük bir çocuğa verilecekse düğme ve boncuk gibi yutulabilecek sert malzemeler kullanma, her detayı iplikle işle."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kalıp çıkar ve kes",
        "goal": "Basit bebek parçalarını hazırla.",
        "duration_minutes": 30,
        "activity": "Kafa, gövde, iki kol ve iki bacak kalıbını kumaşa çizip 5 mm dikiş payıyla kes."
      },
      {
        "day": 2,
        "title": "Parçaları dik ve çevir",
        "goal": "Açılmayan sıkı dikişler at.",
        "duration_minutes": 40,
        "activity": "Kolları, bacakları ve gövdeyi çevirme boşluğu bırakarak dik, kavisleri çıtlayıp ters çevir."
      },
      {
        "day": 3,
        "title": "Sıkı ve eşit dolgu",
        "goal": "Pürüzsüz form elde et.",
        "duration_minutes": 35,
        "activity": "Tüm parçaları küçük tutamlar hâlinde elyafla doldur ve açıklıkları gizli dikişle kapat."
      },
      {
        "day": 4,
        "title": "Uzuvları birleştirme",
        "goal": "Kafa, kol ve bacakları gövdeye dik.",
        "duration_minutes": 35,
        "activity": "Kolları ve bacakları gövdeye sağlam ilmeklerle veya gizli dikişle tutturup kafayı sağlamlaştır."
      },
      {
        "day": 5,
        "title": "Yüz ifadesi ve saç ekimi",
        "goal": "Bebeğine karakter kazandır.",
        "duration_minutes": 40,
        "activity": "Yüz oranlarını kalemle işaretle, göz ve ağzı işle; yün ipten kesip hazırladığın saçları tepeye dik."
      },
      {
        "day": 6,
        "title": "Basit elbise veya tulum",
        "goal": "Çıkarılabilir basit bir kıyafet dik.",
        "duration_minutes": 40,
        "activity": "Desenli kumaştan bel kısmı büzgülü veya omuz askılı küçük bir elbise dikip giydir."
      },
      {
        "day": 7,
        "title": "Son rötuşlar",
        "goal": "Aksesuar ve temizlik.",
        "duration_minutes": 25,
        "activity": "Saçları ör veya kurdele bağla, iplik uçlarını gizle ve yanaklarına pastel toz veya allık uygula."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: el yapımı bez bebek yapımı kalıp yüz işleme",
        "url": "https://www.youtube.com/results?search_query=el+yap%C4%B1m%C4%B1+bez+bebek+yap%C4%B1m%C4%B1+kal%C4%B1p+y%C3%BCz+i%C5%9Fleme",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: handmade cloth rag doll sewing tutorial",
        "url": "https://www.youtube.com/results?search_query=handmade+cloth+rag+doll+sewing+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Elyafı bir kerede büyük topaklar hâlinde tıkayıp selülit gibi pütürlü yüzey oluşturmak.",
      "Dikiş payını çok ince bırakıp elyaf doldurunca dikiş yerlerinin yırtılmasına yol açmak.",
      "Yüzü kafa doldurulmadan önce işleyip dolgu sonrası gözlerin kaymasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Yüz işlerken ifadesi hep tuhaf görünüyor.",
        "solution": "Gözleri başın tam ortasına değil, orta çizginin hafifçe altına yerleştir; bu oran bebeğe hemen sevimli ve masum bir ifade verir."
      },
      {
        "reason": "Elde dikmek uzun sürüyor.",
        "solution": "25-30 cm büyük bebekler yerine bir akşamda biten 12-15 cm'lik cep bebekleri veya hayvan figürleriyle başla."
      },
      {
        "reason": "Saç dikmek çok karışık geliyor.",
        "solution": "Tek tek saç teli ekmek yerine keçe veya polar kumaştan saç kalıbı kesip başın üstüne dikerek modern ve temiz bir stil yakala."
      }
    ]
  },
  "kumas-pili-sanati-smocking": {
    "shortDescription": "Önce kumaşı incecik paralel teyellerle akordeon gibi büzer, ardından bu pililerin sırtlarını renkli nakış iplikleriyle bağlayarak petek, dalga ve kablo dokuları üretirsin. Düz bir kumaşın elastik ve üç boyutlu bir desene dönüşmesi büyüleyicidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 140,
      "starter_kit": [
        {
          "item": "İnce kareli (pötikare) pamuklu poplin kumaş (1 metre)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Pötikare kumaş nokta işaretleme zahmetini ortadan kaldırır; kare köşeleri doğal rehber olur."
        },
        {
          "item": "3-4 renk muline nakış ipi ve uzun ince nakış iğneleri",
          "is_mandatory": true,
          "approx_cost": 190,
          "note": "6 katlı muline ipten 3 kat ayırarak çalışmak pilileri temiz bağlar."
        },
        {
          "item": "Cetvel, uçan kumaş kalemi, toplu iğne ve makas",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Teyel ipini gerdirmek için dayanıklı polyester dikiş ipi de elinin altında olsun."
        },
        {
          "item": "Manuel pili çekme makinesi (Smocking pleater)",
          "is_mandatory": false,
          "approx_cost": 2800,
          "note": "Büyük giysi projelerine geçersen 16-24 iğneli bu alet saatler süren teyeli dakikaya indirir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Pötikare kumaşta kablo ve petek dikişli mini pili örneği",
      "duration_minutes": 25,
      "materials_needed": "20x12 cm kareli (veya noktalı) ince pamuklu kumaş, sağlam dikiş ipi, 3 renk muline ip, nakış iğnesi ve makas.",
      "home_alternative": "Pötikare kumaşın yoksa düz ince bir pamuklu kumaş parçasına cetvel ve kalemle 1 cm aralıklarla 4 sıra nokta ızgarası çizerek ücretsiz başlayabilirsin.",
      "steps": [
        "Kumaşın düz yüzüne 1 cm aralıklarla 4 paralel sıra boyunca kare köşelerinden girip çıkarak sağlam iplerle teyel at.",
        "4 teyel ipini sağ taraftan eşzamanlı olarak nazikçe çekip kumaşı düzenli akordeon pililerine büz.",
        "Kumaş özgün eninin yaklaşık üçte birine inince sağdaki ipleri ikişer ikişer düğümleyip sabitle.",
        "3 katlı muline ipi iğneye takıp en üst sıradaki 1. ve 2. pilinin sırtını yatay küçük bir dikişle birbirine tuttur.",
        "Bir iplik üstten bir iplik alttan gelecek şekilde sıradaki pilileri çiftler hâlinde bağlayarak kablo (cable) sırasını bitir."
      ],
      "success_criterion": "Pililer dikey ve eşit derinlikte duruyor, nakış dikişi kumaşın arka yüzünde görünmeden üstten esnekçe tutuyorsa teknik tamamdır.",
      "expected_outcome": "Yaklaşık 6-7 cm genişliğinde esnek, dokulu ilk smocking örneği.",
      "safety_note": "Teyel iplerini gerdirirken iğneyi ağzında tutma ve işlem sonunda geçici teyel iplerini dikkatle kesip çek."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Izgara ve büzgü teyeli",
        "goal": "Eşit dikey akordeon pililer çıkar.",
        "duration_minutes": 30,
        "activity": "30x15 cm pötikare kumaşa 5 paralel büzgü ipi geçirip çekerek pilileri sabitle."
      },
      {
        "day": 2,
        "title": "Kablo dikişi (Cable stitch)",
        "goal": "Pilileri sabitleyen temel üst sırayı ör.",
        "duration_minutes": 25,
        "activity": "İlk sırayı yukarı-aşağı yönlü kablo dikişiyle geçerek pililerin dağılmasını durdur."
      },
      {
        "day": 3,
        "title": "Dalga dikişi (Wave stitch)",
        "goal": "İki sıra arasında çapraz yükselen motif kur.",
        "duration_minutes": 30,
        "activity": "İki teyel sırası arasında basamak basamak yukarı çıkıp aşağı inen dalga sırasını işle."
      },
      {
        "day": 4,
        "title": "Bal peteği (Honeycomb) dokusu",
        "goal": "Esnek ve kabartmalı petek yüzeyi yarat.",
        "duration_minutes": 35,
        "activity": "Pilileri ön yüzde birleştirip sonraki geçişi pilinin arkasından yürüterek üç boyutlu petek deseni oluştur."
      },
      {
        "day": 5,
        "title": "Kuş gözü veya çiçek ekle",
        "goal": "Pililere dekoratif detay kat.",
        "duration_minutes": 25,
        "activity": "Petek veya dalga sırasının ortasına kontrast renkle minik çiçek tomurcukları işle."
      },
      {
        "day": 6,
        "title": "Teyel iplerini sök ve esnet",
        "goal": "Smocking elastikiyetini ortaya çıkar.",
        "duration_minutes": 20,
        "activity": "Altındaki tüm geçici beyaz teyel iplerini kesip çekerek kumaşın esnek dokusunu gör."
      },
      {
        "day": 7,
        "title": "İğnelik veya küçük kese",
        "goal": "Örneği kullanışlı bir objeye çevir.",
        "duration_minutes": 25,
        "activity": "İşlediğin parçayı ikiye katlayıp yanlarını dik, küçük bir makas kılıfı ya da iğnelik kılıfı olarak tamamla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kumaş pili sanatı smocking tekniği nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=kuma%C5%9F+pili+sanat%C4%B1+smocking+tekni%C4%9Fi+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: smocking embroidery tutorial for beginners cable wave stitch",
        "url": "https://www.youtube.com/results?search_query=smocking+embroidery+tutorial+for+beginners+cable+wave+stitch",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Teyel atarken adımları aynı düşey hizada tutmayıp pililerin yamuk katlanmasına neden olmak.",
      "Kalın ve sert kanvas kumaş seçip kumaşın hiç büzülmemesine yol açmak.",
      "Teyel ipini nakış bitmeden kesip tüm pililerin dağılmasına sebep olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Pilileri elle büzmek için nokta işaretlemek çok uzun sürüyor.",
        "solution": "Kendinden kareli (pötikare) kumaş veya ütüyle aktarılan hazır nokta transfer kâğıdı kullanarak hazırlık süresini beş dakikaya indir."
      },
      {
        "reason": "Elbise robası kadar geniş bir alanı işlemek gözümü korkutuyor.",
        "solution": "İlk projelerinde küçük bir kırlent ön yüzü, kalemlik, saç bandı ya da manşet şeridi gibi 15-20 cm'lik panellerle başla."
      },
      {
        "reason": "Kumaş tersinde ipler dolaşıyor.",
        "solution": "İpi en fazla 45 cm uzunlukta kes ve tek bir nakış düğümünü arka yüzdeki pili kıvrımının içine gizle."
      }
    ]
  },
  "mobilya-yenileme": {
    "shortDescription": "Eski bir komodine ya da sandalyeye zımpara ve boyayla yepyeni bir karakter kazandırırsın. Kendi ellerinle dönüştürdüğün parçayı evinin en görünür köşesinde kullanmanın keyfi bambaşkadır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.65,
      "creativity": 0.85,
      "physical_movement": 0.55,
      "discovery_curation": 0.5,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Su bazlı chalk paint veya akrilik mobilya boyası (500 ml)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Küçük-orta boy bir parça için 2-3 katta yeterli olur."
        },
        {
          "item": "Çeşitli kumlarda zımpara seti (120-240-320) ve sünger blok",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Yüzeydeki verniği matlaştırmak ve boyanın tutunmasını sağlamak için."
        },
        {
          "item": "İpek fırça ve küçük kadife rulo seti",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Rulo iz bırakmadan pürüzsüz yüzey elde etmeni kolaylaştırır."
        },
        {
          "item": "Su bazlı mat vernik (250 ml)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Çizilmelere karşı yüzeyi korur; istersen ahşap dolgu macunu veya yeni kulp da ekleyebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Çekmeceli Tabure veya Ahşap Tepsi Ön Yüzü Yenileme",
      "duration_minutes": 25,
      "materials_needed": "Küçük ahşap obje veya tek çekmece kapağı, 180-240 kum zımpara, nemli mikrofiber bez, maskeleme bandı, küçük fırça ve boya",
      "home_alternative": "Boya henüz almadıysan sadece zımpara, sabunlu su ve beyaz sirke ile çekmece önünü derinlemesine temizleyip boyaya hazır hale getir.",
      "steps": [
        "Çalışacağın parçanın kulplarını tornavidayla sök ve kenara koy.",
        "Yağ ve kir kalıntılarını sabunlu nemli bezle silip kurumasını bekle.",
        "180 kum zımparayı ahşap damarları yönünde bastırmadan geçirerek parlak verniği matlaştır.",
        "Kuru fırça ve hafif nemli bezle tüm zımpara tozunu tamamen temizle.",
        "Kenarları maskeleme bandıyla koruyup ilk ince boya katını tek yönde sür."
      ],
      "success_criterion": "İlk ince kat boya akma yapmadan, fırça izi birikmeden yüzeye eşit dağıldı.",
      "expected_outcome": "Mobilya yenilemenin yüzde 70'inin hazırlık olduğunu deneyimler, tek bir katla bile parçanın nasıl canlandığını görürsün.",
      "safety_note": "Zımpara yaparken ince toz solumamak için basit bir toz maskesi tak ve ortamı havalandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Aday Parçayı Seç ve Hazırla",
        "goal": "İlk projeyi belirleyip donanımlarını sökmek",
        "duration_minutes": 30,
        "activity": "Küçük bir tabure veya çekmeceyi seç, kulpları sök ve yüzeydeki tüm kiri temizle."
      },
      {
        "day": 2,
        "title": "Zımpara ve Tamir",
        "goal": "Pürüzsüz ve boya tutan bir zemin oluşturmak",
        "duration_minutes": 40,
        "activity": "180 ve 240 kum zımparayla yüzeyi matlaştır, varsa küçük çatlakları macunla."
      },
      {
        "day": 3,
        "title": "Astar veya İlk İnce Kat",
        "goal": "Kapatıcılığı test etmek",
        "duration_minutes": 30,
        "activity": "Tozu tamamen aldıktan sonra kadife ruloyla ince bir ilk kat boya geç."
      },
      {
        "day": 4,
        "title": "Kat Arası İnce Zımpara ve İkinci Kat",
        "goal": "Profesyonel pürüzsüzlük yakalamak",
        "duration_minutes": 40,
        "activity": "Kuruyan yüzeyi 320 kum zımparayla hafifçe okşa, tozunu al ve ikinci katı sür."
      },
      {
        "day": 5,
        "title": "Detay ve Kenar Rötuşu",
        "goal": "Köşe ve birleşim yerlerini temizlemek",
        "duration_minutes": 30,
        "activity": "Maskeleme bandını dikkatlice söküp fırçayla köşelerde kalan küçük eksikleri tamamla."
      },
      {
        "day": 6,
        "title": "Koruyucu Vernik Katı",
        "goal": "Yüzeyi günlük kullanıma dayanıklı hale getirmek",
        "duration_minutes": 35,
        "activity": "Su bazlı mat verniği ince bir tabaka halinde tek yönde uygula ve kurumaya bırak."
      },
      {
        "day": 7,
        "title": "Montaj ve Sergileme",
        "goal": "Yenilenen parçayı yerine yerleştirmek",
        "duration_minutes": 35,
        "activity": "Temizlediğin veya yenilediğin kulpları tak, öncesi-sonrası fotoğrafı çekip köşene yerleştir."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Yeni başlayanlar için mobilya boyama yenileme rehberi",
        "url": "https://www.youtube.com/results?search_query=Yeni+ba%C5%9Flayanlar+i%C3%A7in+mobilya+boyama+yenileme+rehberi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Furniture flipping beginner guide sanding painting",
        "url": "https://www.youtube.com/results?search_query=Furniture+flipping+beginner+guide+sanding+painting",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek seferde kalın boya sürerek çabuk bitirmeye çalışıp akma ve portakal kabuğu dokusu oluşturmak.",
      "Bir önceki kat tam kurumadan ikinci katı uygulayarak alttaki boyayı kaldırmak.",
      "Yağlı ve silikonlu temizlik spreyi kalıntılarını silmeden boyayı doğrudan uygulamak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk katta renk dalgalı görününce projenin mahvolduğunu sanmak.",
        "solution": "İlk kat asla tam kapatmaz; gerçek görünüm ikinci ve üçüncü ince katta ortaya çıkar."
      },
      {
        "reason": "Evde yer ve kuruma alanı bulmakta zorlanmak.",
        "solution": "Büyük dolaplar yerine sandalye, sehpa, çerçeve gibi tek akşamda biten küçük parçalarla ilerle."
      },
      {
        "reason": "Zımpara işleminin sıkıcı ve yorucu gelmesi.",
        "solution": "Ham ahşaba kadar kazımak zorunda değilsin; sadece parlaklığı alacak kadar hafif matlaştırma yeterli."
      }
    ]
  },
  "ahsap-kakma-markuteri": {
    "shortDescription": "Farklı ağaç türlerinin doğal renk ve damarlarını incecik kaplamalar halinde kesip bir tablo ya da kutu kapağında buluşturursun. Sabırla birleştirdiğin her parça, boyasız tamamen ahşabın kendi tonlarıyla yaşayan bir mozaik yaratır.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.9,
      "creativity": 0.85,
      "physical_movement": 0.25,
      "discovery_curation": 0.6,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Karışık türlerde doğal ahşap kaplama (papela) deneme paketi",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Ceviz, akçaağaç, maun gibi kontrast renklerde 0.6 mm ince yapraklar."
        },
        {
          "item": "Neşter / bistüri sapı ve yedek 11 numara bıçaklar",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Kaplamayı damar yönünde ezmeden kesmek için keskin uç şarttır."
        },
        {
          "item": "A4 kesim matı ve çelik cetvel",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Düzgün geometrik kesimler ve masa koruması için."
        },
        {
          "item": "Kağıt bant (kaplama bandı) ve PVA beyaz ahşap tutkalı",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "Parçaları bir arada tutmak ve MDF alt zemine baskı altında yapıştırmak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki Renkli Geometrik Bardak Altlığı Marküterisi",
      "duration_minutes": 25,
      "materials_needed": "2 kontrast renkte ahşap kaplama parçası, çelik cetvel, maket bıçağı/bistüri, kesim matı, kağıt bant, küçük MDF altlık ve ahşap tutkalı",
      "home_alternative": "Ahşap kaplaman henüz yoksa kalın renkli fon kartonları veya ince balsa/dondurma çubuklarıyla aynı çift-kesim birleştirme mantığını dene.",
      "steps": [
        "Açık ve koyu renkli iki kaplamadan 10x10 cm'lik iki kare kes.",
        "İki kareyi kenarları hizalı şekilde üst üste koy ve köşelerden kağıt bantla sabitle.",
        "Çelik cetveli çapraz koyup keskin bıçakla 3-4 hafif çekişte iki katı aynı anda kes.",
        "Koyu üçgeni açık üçgenin yanına sıfır boşlukla yerleştirip birleşim çizgisine kağıt bant yapıştır.",
        "Oluşan iki renkli deseni tutkallanmış altlığa yapıştırıp üstüne ağır bir kitap koy."
      ],
      "success_criterion": "Açık ve koyu ahşap parçalar birleşim çizgisinde ışık sızdırmayacak kadar sıkı oturdu.",
      "expected_outcome": "Farklı ahşap damarlarının birbirini nasıl tamamladığını görerek ilk pürüzsüz bardak altlığını üretirsin.",
      "safety_note": "Çelik cetveli tutan parmaklarını kesim hattından uzak tut ve körleşen bıçak ucunu hemen değiştir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Damar Okuma ve Kesim Alıştırması",
        "goal": "Kaplamanın lif yönünü tanımak",
        "duration_minutes": 30,
        "activity": "Artık kaplama parçalarında lif yönüne paralel ve dik kesimler deneyip bıçak açısına alış."
      },
      {
        "day": 2,
        "title": "Geometrik Desen Tasarımı",
        "goal": "İlk 12x12 cm motifi kağıda dökmek",
        "duration_minutes": 30,
        "activity": "Basit bir küp veya yıldız yanılsaması deseni çizip hangi parçanın hangi ağaçtan olacağını işaretle."
      },
      {
        "day": 3,
        "title": "Parça Kesimleri",
        "goal": "Tüm geometrik birimleri temiz kesmek",
        "duration_minutes": 45,
        "activity": "Çelik cetvel ve bistüriyle üçgen veya eşkenar dörtgen parçaları tek tek kes."
      },
      {
        "day": 4,
        "title": "Ön Yüzey Birleştirme",
        "goal": "Kağıt bantla boşluksuz yapboz oluşturmak",
        "duration_minutes": 40,
        "activity": "Parçaları bir araya getirip ön yüzlerinden kağıt bantla sıkıca kilitle."
      },
      {
        "day": 5,
        "title": "Tabana Tutkallama ve Presleme",
        "goal": "Kaplamayı MDF altlığa sabitlemek",
        "duration_minutes": 30,
        "activity": "Altlığa ince eşit tutkal sür, kaplamayı yerleştir ve ağırlık altında 1 gece kurumaya bırak."
      },
      {
        "day": 6,
        "title": "Bant Sökümü ve İnce Zımpara",
        "goal": "Yüzeyi ipeksi pürüzsüzlüğe ulaştırmak",
        "duration_minutes": 35,
        "activity": "Kağıt bandı hafif nemlendirerek kaldır, 240 ve 400 kum zımparayla nazikçe eşitle."
      },
      {
        "day": 7,
        "title": "Yağlama ve Renk Canlandırma",
        "goal": "Doğal ahşap kontrastını ortaya çıkarmak",
        "duration_minutes": 30,
        "activity": "Doğal keten yağı veya gomalak sürüp ağaçların kendi renginin nasıl parladığını gözlemle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Ahşap marküteri nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=Ah%C5%9Fap+mark%C3%BCteri+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Wood marquetry beginner tutorial double bevel",
        "url": "https://www.youtube.com/results?search_query=Wood+marquetry+beginner+tutorial+double+bevel",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Körleşmiş bıçak ucuyla kesmeye devam edip kaplama kenarlarını parçalamak.",
      "Alt yüzeye fazla tutkal sürüp tutkalın gözeneklerden ve ek yerlerinden taşmasına neden olmak.",
      "İlk projede eğrisel ve çok küçük çiçek motifleriyle başlayıp motivasyonu kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Parçalar birleştiğinde arada siyah çizgi gibi boşluklar kalması.",
        "solution": "Önce düz çizgili geometrik desenlerde çift-kat kesim tekniğini oturt, sonra eğrilere geç."
      },
      {
        "reason": "Zımpara sırasında ince kaplamayı delip alttaki MDF'ye inmek.",
        "solution": "Sadece 240 üstü ince zımpara kullan ve makine yerine elinle çok hafif dokunuşlar yap."
      },
      {
        "reason": "Doğru ağaç kaplamalarını bulmakta zorlanmak.",
        "solution": "İnternetteki marküteri artığı/deneme paketlerini al; küçük boyutlu işlerde bir paket aylarca yeter."
      }
    ]
  },
  "dosemecilik": {
    "shortDescription": "Eskimiş bir pufun ya da yemek sandalyesinin süngerini ve kumaşını yenileyerek ona ikinci bir ömür verirsin. Kumaşı gergin şekilde zımbalayıp köşeleri temizce katladığın an ortaya çıkan sonuç seni şaşırtır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.65,
      "creativity": 0.75,
      "physical_movement": 0.65,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.5,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Manuel mekanik zımba tabancası ve 8-10 mm zımba teli kutusu",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "Sandalyeler ve küçük puflar için elektrikli modele gerek kalmadan yeterlidir."
        },
        {
          "item": "Zımba sökücü (karga burun) ve yankeski",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Eski kumaşı sökerken ahşaba zarar vermemek için."
        },
        {
          "item": "Döşemelik kumaş (1 metre parça) ve 3 cm yoğun sünger",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "İki yemek sandalyesi oturma minderi için fazlasıyla yeter."
        },
        {
          "item": "İnce elyaf (vatka) tabakası ve kumaş makası",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Süngerin kenarlarını yumuşatıp kumaşın daha dolgun durmasını sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sök-Tak Tek Parça Sandalye Oturma Minderi Kaplama",
      "duration_minutes": 25,
      "materials_needed": "Vidalı sandalye oturma tablası, 55x55 cm döşemelik kumaş, zımba tabancası, zımba teli, makas",
      "home_alternative": "Henüz zımba tabancan yoksa eski bir kot pantolon ya da kalın masa örtüsünü sandalye tablasının üstüne gerip kenarlarını koli bandıyla geçici sabitleyerek köşe katlama pratiği yap.",
      "steps": [
        "Kumaşı masaya ters yüzü yukarı bakacak şekilde ser ve sandalye tablasını tam ortasına koy.",
        "Kumaşın dört kenarının ortasından (kuzey-güney-doğu-batı) tutarak tablaya 1'er zımba at.",
        "Ortadan köşelere doğru kumaşı gergin tutarak ikişer üçer santim arayla zımbala.",
        "Köşelere geldiğinde fazlalığı içe doğru üçgen katla ve düzgün bir hat oluşturup iki zımbayla sabitle.",
        "Alt yüzeydeki fazla kumaşı zımbaların 1 cm dışından kes ve tablayı sandalyeye geri vidala."
      ],
      "success_criterion": "Oturma yüzeyinde kırışıklık yok ve dört köşe simetrik katlanmış durumda.",
      "expected_outcome": "Sadece 25 dakikada eski bir yemek sandalyesini sıfır görünümüne kavuşturarak anında kullanmaya başlarsın.",
      "safety_note": "Zımba tabancasını eline veya vücuduna doğrultma; tabancayı her zaman ahşaba tam dik bastır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Söküm ve Anatomi İncelemesi",
        "goal": "Eski döşemenin katmanlarını öğrenmek",
        "duration_minutes": 35,
        "activity": "Sandalye minderini sök, eski zımbaları çıkar ve sünger ile tela düzenini fotoğrafla."
      },
      {
        "day": 2,
        "title": "Sünger ve Elyaf Hazırlığı",
        "goal": "Doğru sertlikte yeni dolgu kesmek",
        "duration_minutes": 30,
        "activity": "Oturma tablasına göre 32 DNS süngeri ve kenarları yumuşatacak ince elyafı kesip yerleştir."
      },
      {
        "day": 3,
        "title": "Kumaş Yerleşimi ve Gergi",
        "goal": "Desen yönünü ortalayıp gerginlik kurmak",
        "duration_minutes": 35,
        "activity": "Kumaşı ütüle, merkez zımbalarını at ve kenarları potluk bırakmadan zımbala."
      },
      {
        "day": 4,
        "title": "Temiz Köşe Katlama",
        "goal": "Tüm köşeleri simetrik kapatmak",
        "duration_minutes": 35,
        "activity": "Köşe katlamalarını tamamla, alt kısma siyah tela (astar) zımbalayarak alt görünümü temizle."
      },
      {
        "day": 5,
        "title": "İkinci Sandalyede Hız Kazanma",
        "goal": "İlk öğrendiklerini tekrar ederek hızlanmak",
        "duration_minutes": 40,
        "activity": "Takımın ikinci sandalyesini ilkine birebir eş gerginlikte kapla."
      },
      {
        "day": 6,
        "title": "Puf veya Düğme Detayı Denemesi",
        "goal": "Küçük bir ekstra beceri eklemek",
        "duration_minutes": 35,
        "activity": "Artan kumaşla küçük bir kapitone düğme veya biyeli kırlent kılıfı kenarı çalış."
      },
      {
        "day": 7,
        "title": "Montaj ve Dayanıklılık Kontrolü",
        "goal": "Sandalyeleri masaya geri almak",
        "duration_minutes": 30,
        "activity": "Vidaları sık, sarkan ip ve tel uçlarını temizle ve sandalyelerin keyfini çıkar."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Sandalye döşeme nasıl yapılır evde",
        "url": "https://www.youtube.com/results?search_query=Sandalye+d%C3%B6%C5%9Feme+nas%C4%B1l+yap%C4%B1l%C4%B1r+evde",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: DIY upholster dining chair corners tutorial",
        "url": "https://www.youtube.com/results?search_query=DIY+upholster+dining+chair+corners+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kumaşı tek yönden çekip zımbalayarak desenin eğrilmesine yol açmak.",
      "Sünger üzerine ince elyaf (vatka) koymadan direkt kumaş geçirip keskin ahşap kenarların belli olmasına sebep olmak.",
      "Esnek olmayan kalın kadifeyi çok küçük parçada köşelere yığarak kalın topaklar oluşturmak."
    ],
    "quit_reasons": [
      {
        "reason": "Eski mobilyadan yüzlerce paslı zımbayı sökmenin elleri yorması.",
        "solution": "Düz uçlu tornavida yerine kavisli profesyonel zımba sökücü kullanmak işi yarı yarıya kısaltır."
      },
      {
        "reason": "İlk projede kolçaklı berjer gibi karmaşık bir koltuk seçmek.",
        "solution": "Önce düz tablalı yemek sandalyeleri ve basit silindir puflarla deneyim kazan."
      },
      {
        "reason": "Kumaş hesaplamasında eksik ölçüp yarı yolda kalmak.",
        "solution": "Tablanın her iki kenarına sünger kalınlığı + 8 cm katlama payı ekleyerek kesim yap."
      }
    ]
  },
  "ahsap-tornaciligi": {
    "shortDescription": "Dönen bir kütüğe iskarpelayı yaklaştırdığında talaşların havada uçuşmasını izlemek neredeyse hipnotiktir. Birkaç saat içinde düz bir ağaç parçasından kendi tasarımın olan bir kase, şamdan ya da kalem gövdesi çıkarırsın.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.65,
      "discovery_curation": 0.4,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "Paylaşımlı ahşap atölyesi başlangıç torna dersi / tezgah kullanımı (2 seans)",
          "is_mandatory": true,
          "approx_cost": 1950,
          "note": "Evde makine almadan önce torna güvenliğini ve bıçak açısını öğrenmenin en akıllı yolu."
        },
        {
          "item": "Tam yüz koruyucu siperlik ve toz maskesi",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Torna başında göz ve yüz güvenliği kesinlikle ihmal edilmez."
        },
        {
          "item": "Torna için kuru ihlamur veya ceviz kütük blok seti (4 adet)",
          "is_mandatory": true,
          "approx_cost": 600,
          "note": "Ihlamur yumuşak yapısıyla yeni başlayanlar için en bağışlayıcı ağaçtır."
        },
        {
          "item": "Başlangıç 3'lü HSS torna iskarpela seti",
          "is_mandatory": false,
          "approx_cost": 2200,
          "note": "Atölye dışına çıkıp kendi mini tornanı kurduğunda gereken temel bıçaklar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Silindirik Ahşap Mumluk veya Küçük Kapak Topuzu Tornalama",
      "duration_minutes": 30,
      "materials_needed": "Atölye tornası, 5x5x15 cm ihlamur bloğu, roughing gouge iskarpela, yüz siperliği, zımpara",
      "home_alternative": "Torna başına geçmeden önce kalın bir süpürge sapı parçasını mengeneye sıkıştırıp törpü ve zımparayla simetrik bir topuz formu vererek el-göz dengesi çalış.",
      "steps": [
        "Kare ahşap bloğun iki ucuna köşegen çizip tam merkez noktalarını işaretle.",
        "Bloğu iki punta arasına sıkıştır, elinle çevirerek alet desteğine çarpmadığından emin ol.",
        "Yüz siperliğini indir, düşük devirde tornayı çalıştır ve iskarpelayı alet desteğine yasla.",
        "Bıçağın sırtını ahşaba dayayıp hafifçe eğerek köşeleri yuvarlatıp tam silindir elde et.",
        "Tornayı durdurmadan düşük devirde zımparayı alttan tutarak yüzeyi pürüzsüzleştir."
      ],
      "success_criterion": "Kare kesitli kütük, titremesiz dönen pürüzsüz ve eşit çaplı bir silindire dönüştü.",
      "expected_outcome": "İlk seansta iskarpelanın ahşapla kurduğu teması hisseder, talaş şeritleri çıkarmanın kontrolünü kazanırsın.",
      "safety_note": "Torna başında asla eldiven, sarkan kolye veya bol kollu kıyafet giyme; saçlarını sıkıca topla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Atölye Güvenliği ve Kütük Merkezleme",
        "goal": "Güvenli duruş ve bağlama kurallarını öğrenmek",
        "duration_minutes": 25,
        "activity": "Torna parçalarını tanı, kütük uçlarını merkezle ve siperlik/devir ayarlarını kontrol et."
      },
      {
        "day": 2,
        "title": "Silindire Çevirme (Roughing)",
        "goal": "Kare bloğu pürüzsüz silindire dönüştürmek",
        "duration_minutes": 30,
        "activity": "Düşük devirde yumuşak dokunuşlarla kare köşeleri alıp eşit çaplı silindir çıkar."
      },
      {
        "day": 3,
        "title": "Oluk ve Boncuk Formları",
        "goal": "İskarpela bilek açısını yönetmek",
        "duration_minutes": 30,
        "activity": "Silindir üzerinde içbükey (cove) ve dışbükey (bead) dekoratif kıvrımlar çalış."
      },
      {
        "day": 4,
        "title": "Küçük Mumluk veya Havan Tokmağı",
        "goal": "İlk işlevsel objeyi şekillendirmek",
        "duration_minutes": 35,
        "activity": "Çizdiğin profile sadık kalarak ilk mumluk gövdeni tornala."
      },
      {
        "day": 5,
        "title": "Dönerken Zımpara ve Cilalama",
        "goal": "120'den 400 kuma pürüzsüz yüzey geçmek",
        "duration_minutes": 20,
        "activity": "Alet desteğini çekip kademeli zımpara yap, ardından balmumu ile parlat."
      },
      {
        "day": 6,
        "title": "Ayırma (Parting) ve Taban Temizliği",
        "goal": "Objeyi tornadan temizce ayırmak",
        "duration_minutes": 20,
        "activity": "İnce ayırma bıçağıyla alt kısmı daraltıp testereyle kes, tabanı elde zımparala."
      },
      {
        "day": 7,
        "title": "Bıçak Bakımı ve Yeni Proje Planı",
        "goal": "Alet keskinliğini korumayı öğrenmek",
        "duration_minutes": 20,
        "activity": "İskarpelaları temizle, bileme açısını incele ve gelecek hafta yapacağın kase taslağını çiz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Ahşap torna nasıl kullanılır başlangıç teknikleri",
        "url": "https://www.youtube.com/results?search_query=Ah%C5%9Fap+torna+nas%C4%B1l+kullan%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Woodturning for beginners spindle turning",
        "url": "https://www.youtube.com/results?search_query=Woodturning+for+beginners+spindle+turning",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Alet desteğini (tool rest) ahşaptan çok uzağa koyarak bıçağın kaldıraç kontrolünü kaybetmek.",
      "Kör iskarpelayla ahşabı kesmek yerine ezerek yüzeyde yırtılma ve yanık izi bırakmak.",
      "Zımpara yaparken alet desteğini yerinden sökmeyip parmak sıkışma tehlikesi yaratmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk bıçak takılmasında (catch) korkup makineden soğumak.",
        "solution": "İlk birkaç seansı mutlaka deneyimli bir usta veya paylaşımlı atölye eğitmeni gözetiminde yap."
      },
      {
        "reason": "Ev ortamında talaş ve gürültü yüzünden çalışamamak.",
        "solution": "Evde makine yatırımı yapmak yerine saatlik veya aylık paylaşımlı atölye üyeliği kullan."
      },
      {
        "reason": "Bıçakların çabuk körelip iyi kesmemesi.",
        "solution": "Her 15-20 dakikada bir hızlı bileme taşıyla ağız tazelemeyi rutine dönüştür."
      }
    ]
  },
  "alci-kalip-dokumu": {
    "shortDescription": "Suyla karıştırdığın beyaz alçıyı silikon kalıba döktüğünde dakikalar içinde ısınarak katılaşır ve pürüzsüz heykelsi objelere dönüşür. Saksılar, takı tepsileri ve mumluklar üretip istediğin gibi renklendirebilirsin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.55,
      "creativity": 0.85,
      "physical_movement": 0.3,
      "discovery_curation": 0.4,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 220,
      "starter_kit": [
        {
          "item": "Ekstra sert taş alçısı (Alfa alçı / Heykel alçısı, 2 kg)",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Normal kartonpiyer alçısına göre çok daha pürüzsüz ve kırılmaya dayanıklıdır."
        },
        {
          "item": "Oval veya altıgen takı tepsisi silikon kalıbı",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Esnek kalıp sayesinde objeyi çatlatmadan kolayca çıkarırsın."
        },
        {
          "item": "Dijital mutfak terazisi (veya ölçü kabı) ve karıştırma kapları",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Su-toz oranını tutturmak için eski yoğurt kapları da iş görür."
        },
        {
          "item": "Su bazlı mat koruyucu vernik veya akrilik pigment",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Objeyi leke tutmaz hale getirir ve pastel tonlar verir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mermer Desenli Oval Takı ve Anahtarlık Tepsisi",
      "duration_minutes": 25,
      "materials_needed": "Taş alçısı, oda sıcaklığında su, silikon tepsi kalıbı, 2 adet plastik kap, karıştırma çubuğu, siyah/kahve akrilik boya (isteğe bağlı)",
      "home_alternative": "Silikon kalıbın yoksa iç yüzeyi düz bir plastik yoğurt ya da dondurma kabının içini ince vazelinle yağlayıp kalıp olarak kullanabilirsin.",
      "steps": [
        "Kaba suyu koy ve alçıyı su yüzeyine ada gibi yavaşça serperek 1 dakika ıslanmasını bekle (su:alçı yaklaşık 1:2,5 ağırlık).",
        "Topak kalmayana kadar 1-2 dakika pürüzsüz krema kıvamında karıştır.",
        "İstersen tek damla boya damlatıp sadece 2 tur karıştırarak mermer damarları oluştur.",
        "Karışımı kalıbın tek köşesinden yavaşça dök ve kabarcıkların çıkması için kalıbı masaya hafifçe tıkırdat.",
        "45 dakika sonunda kalıbı esneterek objeyi çıkar ve kenarlarını ıslak sünger zımparayla düzelt."
      ],
      "success_criterion": "Tepsi kalıptan tek parça halinde, alt ve üst yüzeyi pürüzsüz ve kabarcıksız çıktı.",
      "expected_outcome": "İlk oturumda mağaza kalitesinde kendi tasarımın olan bir dekoratif tepsiye sahip olursun.",
      "safety_note": "Alçı tozu dökerken toz kaldırmamaya özen göster ve artıkları kesinlikle gidere dökme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Su-Alçı Oranı ve İlk Döküm",
        "goal": "Doğru kıvamı ve katılaşma süresini tanımak",
        "duration_minutes": 25,
        "activity": "Beyaz taş alçısıyla ilk sade tepsiyi dök, kabarcık alma tekniğini uygula."
      },
      {
        "day": 2,
        "title": "Mermer (Marbling) Efekti",
        "goal": "İki tonlu doğal damar deseni çıkarmak",
        "duration_minutes": 20,
        "activity": "Karışımın bir kısmını renklendirip beyazla hafifçe katlayarak mermer desenli bardak altlığı dök."
      },
      {
        "day": 3,
        "title": "Terrazzo Kırıkları Hazırlığı",
        "goal": "Renkli mozaik taşları üretmek",
        "duration_minutes": 20,
        "activity": "Düz bir kağıda ince tabaka halinde 3 farklı renkte alçı döküp kuruduktan sonra küçük parçalara kır."
      },
      {
        "day": 4,
        "title": "Terrazzo Döküm ve Islak Zımpara",
        "goal": "Mozaik taşlarını yüzeyde ortaya çıkarmak",
        "duration_minutes": 25,
        "activity": "Renkli kırıkları yeni alçı karışımına katıp dök; kuruyunca su altında 220-400 zımparayla taşları parlat."
      },
      {
        "day": 5,
        "title": "Tam Kuruma ve Su Geçirmezlik",
        "goal": "Objeleri neme ve lekeye karşı mühürlemek",
        "duration_minutes": 15,
        "activity": "Tamamen kuruyan objelerin yüzeyine 2 ince kat mat taş verniği veya balmumu sür."
      },
      {
        "day": 6,
        "title": "Hediye Seti Kombinasyonu",
        "goal": "Uyumlu 2'li dekor seti üretmek",
        "duration_minutes": 20,
        "activity": "Aynı renk paletinde küçük bir mumluk ve altlığını birlikte dök."
      },
      {
        "day": 7,
        "title": "Kalıp Bakımı ve Sunum",
        "goal": "Silikon kalıpların ömrünü uzatmak",
        "duration_minutes": 15,
        "activity": "Kalıpları ılık sabunlu suyla yıka, kurut ve ürettiğin parçaları düzenleyip sergile."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Taş tozu alçı kalıp dökümü terrazzo yapımı",
        "url": "https://www.youtube.com/results?search_query=Ta%C5%9F+tozu+al%C3%A7%C4%B1+kal%C4%B1p+d%C3%B6k%C3%BCm%C3%BC+terrazzo+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Plaster casting silicone mold terrazzo beginner",
        "url": "https://www.youtube.com/results?search_query=Plaster+casting+silicone+mold+terrazzo+beginner",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Suyu alçının üstüne döküp içte çözünmeyen kuru topaklar oluşturmak (her zaman tozu suya serp).",
      "Karıştırdıktan sonra 5 dakikadan fazla oyalanıp alçının kap içinde donmasına sebep olmak.",
      "Kuruma ısısı geçmeden kalıptan erken çıkarmaya çalışıp köşeleri kırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Normal inşaat alçısı kullanıldığı için objelerin kolayca ufalanması.",
        "solution": "Kartonpiyer alçısı yerine porselen/taş tozu (alfa tipi sert alçı) kullanarak seramik sertliğine ulaş."
      },
      {
        "reason": "Üzerine mum ya da sabun konunca alçının lekelenmesi.",
        "solution": "Objeler tam kuruduktan sonra (24-48 saat) mutlaka su bazlı taş verniği veya sealer uygula."
      },
      {
        "reason": "Kalıp çeşitliliği için sürekli para harcamak zorunda hissetmek.",
        "solution": "Tek bir tepsi ve tek bir silindir kalıpla mermer, terrazzo ve renk bloklama teknikleriyle onlarca farklı tasarım çıkar."
      }
    ]
  },
  "cam-boncuk-yapimi": {
    "shortDescription": "Alevin ucunda bal kıvamına gelen renkli cam çubukları çelik bir milin etrafına sararak minik cam mücevherlere dönüştürürsün. Camın erirken parlayan turuncu ışığını ve soğurken ortaya çıkan cam parlaklığını izlemek büyüleyicidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.95,
      "creativity": 0.85,
      "physical_movement": 0.25,
      "discovery_curation": 0.4,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 550,
      "starter_kit": [
        {
          "item": "Cam boncuk (lampwork) başlangıç atölyesi veya tezgah kirası",
          "is_mandatory": true,
          "approx_cost": 1800,
          "note": "Yüksek ısı ve gaz güvenliği nedeniyle ilk denemeyi cam atölyesinde yapmak en güvenli adımdır."
        },
        {
          "item": "Didimium (sodyum alev filtreli) cam işleme gözlüğü",
          "is_mandatory": true,
          "approx_cost": 850,
          "note": "Alevin parlak sarı ışığını süzerek camın gerçek rengini ve formunu görmeni sağlar."
        },
        {
          "item": "Başlangıç renkli Murano / Effetre cam çubuk seti (104 COE)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Farklı renklerin çatlamadan kaynaşması için aynı genleşme katsayısında (104 COE) olmalıdır."
        },
        {
          "item": "Çelik mandreller ve boncuk ayırıcı (bead release) solüsyon",
          "is_mandatory": false,
          "approx_cost": 420,
          "note": "Kendi mini şaloma düzenini kurduğunda gerekecek temel sarf malzemesi."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Renk Parlak Yuvarlak Cam Boncuk (Spacer Bead) Şekillendirme",
      "duration_minutes": 25,
      "materials_needed": "Cam işleme şaloması, ayırıcı kaplı çelik mandrel, 1 adet opak turkuaz cam çubuk (104 COE), didimium gözlük, tavlama battaniyesi",
      "home_alternative": "Atölyeye gitmeden önce ince bir fırça sapı (mandrel) ve yumuşak balmumu çubuğuyla iki eli aynı yönde çevirerek akıcı bilek döndürme kas hafızası çalış.",
      "steps": [
        "Didimium gözlüğünü tak, mandreli ve cam çubuğu her iki elinde rahatça kavra.",
        "Mandrelin ayırıcı kaplı ucunu alevin üst kısmında ısıtıp kırmızıya dönmesini bekle.",
        "Cam çubuğun ucunu alevde bal kıvamında yumuşayana kadar ısıt.",
        "Camı mandrelin etrafına 2-3 tur sar ve mandreli sürekli çevirerek camın yerçekimiyle yuvarlanmasını izle.",
        "Boncuğu alevden çekip kızıllığı geçtikten sonra yavaş soğuması için seramik elyaf battaniyeye göm."
      ],
      "success_criterion": "Mandrelin ortasında çatlamamış, iki yanı simetrik ve pürüzsüz bir cam boncuk oluştu.",
      "expected_outcome": "Camın alevdeki akışkan davranışını ilk elden deneyimler, kendi bilekliğinde kullanabileceğin gerçek bir cam boncuk çıkarırsın.",
      "safety_note": "Sıcak cam ve sıcak mandrel soğukmuş gibi görünür; hiçbir parçaya soğumadan çıplak elle dokunma ve daima yanmaz önlük/pamuklu giysi giy."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Alev Bölgeleri ve Mandrel Döndürme",
        "goal": "Çift el koordinasyonunu oturtmak",
        "duration_minutes": 25,
        "activity": "Atölyede alevin ısı bölgelerini tanı, tek renk camla 3 adet sade yuvarlak boncuk sar."
      },
      {
        "day": 2,
        "title": "Nokta (Dot) Tekniği",
        "goal": "İnce cam ipliği (stringer) ile süsleme yapmak",
        "duration_minutes": 25,
        "activity": "Sıcak boncuğun üstüne kontrast renkten küçük noktalar kondurup alevde yüzeye erit."
      },
      {
        "day": 3,
        "title": "Silindir ve Disk Formları",
        "goal": "Grafit kürek (marver) kullanmayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Yumuşak camı grafit plakada bastırarak mercimek ve silindir şekilli boncuklar üret."
      },
      {
        "day": 4,
        "title": "Büküm (Twistie) ve Şerit Deseni",
        "goal": "İki rengi sarmal hale getirmek",
        "duration_minutes": 30,
        "activity": "Boncuk çevresine kontrast şerit çekip pimle (rake) tüy deseni ver."
      },
      {
        "day": 5,
        "title": "Soğuma, Temizlik ve İç Delik Açma",
        "goal": "Boncuğu mandrelden hasarsız ayırmak",
        "duration_minutes": 25,
        "activity": "Soğuyan boncukları suya batırıp nazikçe mandrelden çek, deliğin içindeki ayırıcı kalıntıyı temizle."
      },
      {
        "day": 6,
        "title": "Şeffaf Kaplama (Encasing)",
        "goal": "Derinlik ve mercek efekti yaratmak",
        "duration_minutes": 30,
        "activity": "Renkli bir çekirdek boncuğun üstünü şeffaf camla kaplayıp ışığı kırmasını gözlemle."
      },
      {
        "day": 7,
        "title": "Takıya Dönüştürme",
        "goal": "Üretilen boncukları günlük aksesuara çevirmek",
        "duration_minutes": 20,
        "activity": "En başarılı 3 boncuğunu deri ip veya çelik zincire dizip kendine kolye ya da bileklik yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Açık alevde cam boncuk yapımı lampwork",
        "url": "https://www.youtube.com/results?search_query=A%C3%A7%C4%B1k+alevde+cam+boncuk+yap%C4%B1m%C4%B1+lampwork",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Lampwork glass bead making for beginners",
        "url": "https://www.youtube.com/results?search_query=Lampwork+glass+bead+making+for+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Mandreli döndürmeyi bırakınca sıcak camın bir tarafa sarkıp bozulması.",
      "Camı alevden çok hızlı çekip şok soğumaya uğratarak çatlamasına sebep olmak.",
      "Farklı genleşme katsayısına (COE) sahip cam çubuklarını birbirine karıştırıp sonradan patlayan boncuklar yapmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk boncukların soğurken ikiye yarılması.",
        "solution": "Camı mutlaka 104 COE uyumlu seç ve sıcak boncuğu kesinlikle açık havada değil tavlama battaniyesinde soğut."
      },
      {
        "reason": "Kendi ev atölyesini kurmanın başlangıçta pahalı gelmesi.",
        "solution": "Ekipman satın almadan önce 4-5 saatlik atölye giriş paketleriyle gerçekten sevip sevmediğini test et."
      },
      {
        "reason": "Sıcak camdan çekinip ellerin titremesi.",
        "solution": "Dirseklerini masaya sabitleyerek çalışmak el titremesini ve camın kontrolsüz hareketini tamamen engeller."
      }
    ]
  },
  "kuyumculuk": {
    "shortDescription": "Gümüş ya da pirinç levhayı kıl testeresiyle kesip ateşte lehimleyerek ömür boyu takabileceğin yüzük ve kolyeler üretirsin. Metalin çekiç darbeleriyle şekillenip cilalandıkça ayna gibi parlamasını görmek büyük tatmin verir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.9,
      "creativity": 0.9,
      "physical_movement": 0.3,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "Kuyumcu kıl testeresi kolu ve 2/0 numara testere ağzı paketi",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Metal kesiminin temel aracıdır; yedek bıçakları bol tut."
        },
        {
          "item": "Masa mengenesine takılan ahşap takoz (malikane) ve eğe seti",
          "is_mandatory": true,
          "approx_cost": 530,
          "note": "Kesim sırasında metali destekler ve keskin kenarları düzeltir."
        },
        {
          "item": "Pirinç ve bakır deneme levha/tel seti (0.8 mm)",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Gümüşe geçmeden önce ekonomik metalle kesim ve form pratiği yapmak için."
        },
        {
          "item": "Yuvarlak uçlu kargaburun pense, zımpara çıtaları ve parlatma bezi",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Halka kıvırma ve son parlaklığı verme için yeterli başlangıç seti."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Soğuk İşlem Dokulu Pirinç Kolye Ucu Kesme ve Parlatma",
      "duration_minutes": 25,
      "materials_needed": "0.8 mm pirinç levha (3x3 cm), kuyumcu kıl testeresi, ahşap takoz, balmumu, ince iğne eğe, 400-800 kum zımpara",
      "home_alternative": "Testeren henüz yoksa kalın alüminyum içecek kutusunu makasla kesip zımparalayarak metal kenar düzeltme ve doku verme çalışması yap.",
      "steps": [
        "Pirinç levhanın üzerine ince uçlu kalemle basit bir damla veya ay formu çiz.",
        "Kıl testeresi bıçağını dişleri aşağı ve dışa bakacak şekilde gergin tak, bıçağa hafif balmumu sür.",
        "Levhayı ahşap takozun V oyuğuna yasla ve bıçağı dik tutarak çizgi boyunca yavaşça kes.",
        "Kesim bitince kenarlardaki çapakları ince eğeyle düzelt ve tepeye asma deliği işaretle.",
        "400 ve 800 kum zımparayla yüzeyi silip parlatma beziyle altın gibi parlat."
      ],
      "success_criterion": "Kolye ucunun kenarları ele batmayacak kadar pürüzsüz ve yüzeyi eşit parlaklıkta.",
      "expected_outcome": "Kaynak ateşine bile ihtiyaç duymadan metal kesme, eğeleme ve parlatma döngüsünü öğrenip takılabilir bir parça çıkarırsın.",
      "safety_note": "Testere kırılmalarına karşı koruyucu gözlük tak ve eğe tozlarını temizlerken üflemek yerine fırça kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Testere Germe ve Düz Çizgi Kesimi",
        "goal": "Bıçak kırmadan kontrolü ele almak",
        "duration_minutes": 30,
        "activity": "Pirinç levhaya çizdiğin düz ve zikzak çizgileri keserek testere temposunu oturt."
      },
      {
        "day": 2,
        "title": "Eğrisel Kesim ve İç Boşaltma",
        "goal": "Matkapla delik açıp içeriden kesim yapmak",
        "duration_minutes": 35,
        "activity": "Çizdiğin bir dairenin içini boşaltarak halka formunda bir kolye çerçevesi kes."
      },
      {
        "day": 3,
        "title": "Eğeleme ve Yüzey Dokulama",
        "goal": "Çekiçle organik yüzey dokusu oluşturmak",
        "duration_minutes": 35,
        "activity": "Kenarları eğeledikten sonra metali sert zeminde küçük çekiçle döverek dövme doku ver."
      },
      {
        "day": 4,
        "title": "Açık Uçlu Yüzük Şekillendirme",
        "goal": "Metal şeridi yüzük ölçüsüne bükmek",
        "duration_minutes": 40,
        "activity": "5 mm genişliğinde şerit kes, uçlarını yuvarla ve kalın kalem veya malafa etrafında açık yüzük bük."
      },
      {
        "day": 5,
        "title": "Tel Büküm ve Halka (Jump Ring) Yapımı",
        "goal": "Takı montaj halkaları üretmek",
        "duration_minutes": 30,
        "activity": "Pirinç teli kalın şişe sarıp testereyle keserek kendi birleştirme halkalarını yap."
      },
      {
        "day": 6,
        "title": "Kademeli Zımpara ve Ayna Cila",
        "goal": "Çiziksiz ayna parlaklığı yakalamak",
        "duration_minutes": 35,
        "activity": "400-800-1200 kum zımparaları sırayla uygula ve parlatma beziyle son cilayı yap."
      },
      {
        "day": 7,
        "title": "Montaj ve Küçük Koleksiyon",
        "goal": "İlk iki parçayı kullanıma hazır hale getirmek",
        "duration_minutes": 35,
        "activity": "Kolye ucunu halkayla zincire bağla, yüzüğü temizle ve ilk el yapımı setini tak."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Evde gümüş kuyumculuk başlangıç kıl testere",
        "url": "https://www.youtube.com/results?search_query=Evde+g%C3%BCm%C3%BC%C5%9F+kuyumculuk+ba%C5%9Flang%C4%B1%C3%A7+k%C4%B1l+testere",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Silversmithing metalsmithing for beginners sawing",
        "url": "https://www.youtube.com/results?search_query=Silversmithing+metalsmithing+for+beginners+sawing",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Testere bıçağını gevşek takıp her dönüşte kırmak.",
      "İnce zımpara geçmeden doğrudan parlatmaya çalışıp derin çiziklerin daha çok göze batmasına neden olmak.",
      "Bütçeyi korumadan en başta pahalı 925 ayar gümüş levha üzerinde denemeler yapmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk hafta çok fazla testere ucu kırıldığı için umutsuzluğa kapılmak.",
        "solution": "Testere kırmak bu işin doğal öğrenme vergisidir; ucuz pirinç ve balmumuyla birkaç saat içinde elin tamamen alışır."
      },
      {
        "reason": "Evde kaynak ve asit banyosu kurmaktan çekinmek.",
        "solution": "Soğuk birleştirme, perçinleme ve açık yüzüklerle aylarca hiç ateş yakmadan harika işler üretebilirsin."
      },
      {
        "reason": "Ellerin ve tırnakların sürekli siyah metal tozuna bulanması.",
        "solution": "Çalışma masanda ıslak mendil ve parmak koruyucu bant bulundur; son cilayı eldivenle yap."
      }
    ]
  },
  "mine-sanati": {
    "shortDescription": "Renkli cam tozlarını bakır ya da gümüş plaka üzerine serpip yüksek ısıda erittiğinde metalle kaynaşan parlak, solmaz bir cam tabakası elde edersin. Yüzyıllardır süslemelerde kullanılan bu teknikle minyatür sanat eserleri üretirsin.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.85,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.5,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Kurşunsuz soğuk/sıcak mine tozları başlangıç seti (5 renk x 25 g)",
          "is_mandatory": true,
          "approx_cost": 850,
          "note": "Opak ve şeffaf cam tozları uzun süre çok sayıda küçük parça çıkarır."
        },
        {
          "item": "Hazır kesilmiş 0.8-1 mm bakır boş plakalar (10 adet) ve elek",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Bakır mine tutuşu en güçlü ve ekonomik metaldir."
        },
        {
          "item": "Alttan ısıtma sacı (trivet), pürmüz veya atölye mine fırını erişimi",
          "is_mandatory": true,
          "approx_cost": 850,
          "note": "Küçük bakır plakaları şaloma ile alttan eşit ısıtarak da eritebilirsin."
        },
        {
          "item": "Alundum taş ve bakır temizleme çözeltisi (limon tuzu)",
          "is_mandatory": false,
          "approx_cost": 180,
          "note": "Pişme sonrası açıkta kalan oksitli bakır kenarları parlatmak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Renk Opak Bakır Kolye Ucu Mineleme",
      "duration_minutes": 25,
      "materials_needed": "2.5 cm delikli bakır disk, opak mine tozu, ince elek, pürmüz ve tel ızgara (trivet), FFP2 maske, bakır temizleyici",
      "home_alternative": "Fırın veya şaloman yoksa beyaz kağıt üzerine ince kum/sim eleyerek ızgara üstünde eşit tabaka serpme ve sgraffito (kürdanla çizme) desen pratiği yap.",
      "steps": [
        "Bakır diski iki yüzü de pırıl pırıl olana kadar zımparala ve kenarlarına parmak izi değdirmeden peçeteyle tut.",
        "Katlanmamış temiz bir kağıt üstünde ince elekle bakırın üzerine eşit, ince bir tabaka mine tozu ele.",
        "İstersen kürdan ucuyla ince bir yaprak ya da spiral çizip altındaki bakırı açığa çıkar.",
        "Bakırı tel ızgara üstüne al ve şaloma alevini alttan dairesel gezdirerek tozun önce şeker gibi, sonra parlak cama dönüşmesini izle.",
        "Yanmaz yüzeyde oda sıcaklığına soğumasını bekleyip soğuyunca bakır kenarları limon tuzlu suda temizle."
      ],
      "success_criterion": "Cam tabakası bakırın yüzeyine boşluksuz ve parlak bir şekilde kaynaşmış, çatlama yok.",
      "expected_outcome": "Cam tozunun saniyeler içinde sıvı cam parlaklığına dönüşümünü görerek gerçek bir mine kolye ucu üretirsin.",
      "safety_note": "Cam tozunu kesinlikle soluma (eleme sırasında maske tak) ve sıcak parçayı soğumadan elleme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kusursuz Bakır Temizliği ve Eleme",
        "goal": "Tozu eşit kalınlıkta serpmeyi öğrenmek",
        "duration_minutes": 25,
        "activity": "Bakır plakayı yağdan arındır, kağıt üzerinde elek kontrolü yapıp ilk düz renk denemeni pişir."
      },
      {
        "day": 2,
        "title": "Arka Yüzey Dengeleme (Counter-Enamel)",
        "goal": "Çatlamayı önleyen çift taraflı dengeyi kurmak",
        "duration_minutes": 25,
        "activity": "Önce arka yüzeye artık mine tozlarından ince tabaka pişir, sonra ön yüzü minele."
      },
      {
        "day": 3,
        "title": "Sgraffito Çizim Tekniği",
        "goal": "Pişmemiş toz tabaka üzerinde desen yaratmak",
        "duration_minutes": 25,
        "activity": "İki kat farklı renk veya tek renk üstünde tahta çubukla çizgisel desenler çizip fırınla."
      },
      {
        "day": 4,
        "title": "Şablonla (Stencil) Desen Aktarma",
        "goal": "Keskin hatlı iki renkli motif yapmak",
        "duration_minutes": 30,
        "activity": "İlk katı pişir, kağıttan kestiğin şablonu koyup ikinci rengi eleyerek keskin kontrast yakala."
      },
      {
        "day": 5,
        "title": "Cam İplikleri ve Boncuk Ekleme",
        "goal": "Yüzeye üç boyutlu renk damlaları eklemek",
        "duration_minutes": 25,
        "activity": "Hazır mine boncuklarını (millefiori/lumps) nemli zemine dizip erime derecesine kadar ısıt."
      },
      {
        "day": 6,
        "title": "Taşlama ve Kenar Parlatma",
        "goal": "Bakır kenarları pürüzsüzleştirmek",
        "duration_minutes": 25,
        "activity": "Su altında elmas/alundum taşla taşan mine damlalarını düzelt, kenar bakırı cilala."
      },
      {
        "day": 7,
        "title": "Son Parlaklık ve Takı Montajı",
        "goal": "Çalışmayı takılabilir hale getirmek",
        "duration_minutes": 25,
        "activity": "En sevdiğin mine plakasına halka geçirip kolye ya da küpeye dönüştür."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Mine sanatı bakır üzerine emaye nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=Mine+sanat%C4%B1+bak%C4%B1r+%C3%BCzerine+emaye+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Torch fired enamel on copper beginner tutorial",
        "url": "https://www.youtube.com/results?search_query=Torch+fired+enamel+on+copper+beginner+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Bakıra parmakla dokunup yağ lekesi bırakmak ve o noktada minenin tutmamasına yol açmak.",
      "Tozu çok kalın serpip yüzeyin buruşuk ve çatlak pişmesine sebep olmak.",
      "Sıcak parçayı hızlandırmak için suya sokup camı termal şokla parçalamak."
    ],
    "quit_reasons": [
      {
        "reason": "Özel mine fırını olmadan yapılamayacağını düşünüp başlamamak.",
        "solution": "Küçük takı boyutlu bakırlarda el şaloması (pürmüz) ve tel ızgara ile evde harika sonuçlar alabilirsin."
      },
      {
        "reason": "İlk pişirmede renklerin beklediğinden koyu çıkması.",
        "solution": "Her renk için küçük test çubuğu (sample) yapıp kaç saniyede en canlı tonu verdiğini not et."
      },
      {
        "reason": "Sık sık oksit temizliği yapmanın yorucu gelmesi.",
        "solution": "Limon tuzu ve sıcak su banyosu bakır oksitini hiç uğraştırmadan 5 dakikada çözer."
      }
    ]
  },
  "kintsugi-tarzi-dekoratif-onarim": {
    "shortDescription": "Kırılan bir seramik kupayı ya da tabağı çöpe atmak yerine çatlaklarını altın tozuyla vurgulayarak eskisinden daha değerli bir sanat objesine dönüştürürsün. Kusurları saklamak değil, hikâyenin parçası olarak parlatmak inanılmaz iyileştirici bir pratiktir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.8,
      "creativity": 0.8,
      "physical_movement": 0.2,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 180,
      "starter_kit": [
        {
          "item": "İki bileşenli hızlı şeffaf epoksi yapıştırıcı (25 ml)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Modern dekoratif kintsugi tekniğinde sağlam ve temiz yapıştırma sağlar."
        },
        {
          "item": "Altın mika tozu (metalik pigment, 10 g)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Epoksiye karıştırıldığında parlak altın damar görünümü verir."
        },
        {
          "item": "İnce uçlu detay fırçası, karıştırma çubuğu ve maskeleme bandı",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Parçalar kururken kaymaması için sabitleme ve rötuşlarda kullanılır."
        },
        {
          "item": "Koruyucu nitril eldiven ve küçük maket bıçağı",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Epoksi teması için eldiven, taşan fazlalıkları almak için bıçak."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "3 Parçalı Küçük Seramik Kaseyi Altın Damarlı Onarma",
      "duration_minutes": 25,
      "materials_needed": "2-3 parçaya ayrılmış seramik kase veya tabak, çift bileşenli epoksi, altın mika tozu, maskeleme bandı, kürdan, eldiven",
      "home_alternative": "Kırık seramiğin yoksa iki adet sağlam olmayan kenarı çatlak fincan altlığı veya taş parçasının kenarına altın akrilik kalemle çizgi pratiği yaparak damar sürekliliğini çalış.",
      "steps": [
        "Kırık kenarları fırça ve alkolle temizle, parçaları kuru şekilde birleştirip hangi sırayla yapıştıracağına karar ver.",
        "Nitril eldivenlerini tak, kullan-at karton üzerinde epoksinin iki bileşenini eşit miktarda sıkıp altın mika tozuyla karıştır.",
        "Kürdan yardımıyla kırık yüzeyin ortasına ince bir şerit altın epoksi sür.",
        "İki parçayı sıkıca bastırıp hizala ve kaymaması için üstten maskeleme bandıyla gergince sabitle.",
        "Epoksi yarı sert kıvama geldiğinde bandı söküp taşan fazlalıkları dikkatlice temizle, ince çizgi üzerine hafif altın toz parlatması yap."
      ],
      "success_criterion": "Parçalar arasında basamak/yükseklik farkı yok ve altın hat çatlak boyunca kesintisiz parlıyor.",
      "expected_outcome": "Atılmak üzere olan bir seramiğin 25 dakikada evinin en anlamlı dekoratif parçasına dönüşümüne şahit olursun.",
      "safety_note": "Epoksiyle çalışırken eldiven tak ve ortamı havalandır; standart epoksili ürünleri gıda/sıcak içecek teması için kullanma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kuru Prova ve Temizlik",
        "goal": "Parçaları kusursuz hizalamayı planlamak",
        "duration_minutes": 20,
        "activity": "Onaracağın seramiğin kenarlarını alkolle temizle, parçaları kuru kuruya bantla birleştirip sırayı belirle."
      },
      {
        "day": 2,
        "title": "İlk İki Parçayı Birleştirme",
        "goal": "Epoksi karışım oranını ve çalışma süresini yakalamak",
        "duration_minutes": 25,
        "activity": "Altın mika karışımlı epoksiyi hazırlayıp ana iki parçayı sıfır kaymayla birleştir."
      },
      {
        "day": 3,
        "title": "Üçüncü Parça ve Taşanları Temizleme",
        "goal": "Temiz yüzey elde etmek",
        "duration_minutes": 25,
        "activity": "Kalan parçayı ekle ve yapıştırıcı tam taşlaşmadan fazla damlaları bıçak sırtıyla sıyır."
      },
      {
        "day": 4,
        "title": "Küçük Çentik Dolgusu",
        "goal": "Eksik ufak boşlukları tamamlamak",
        "duration_minutes": 20,
        "activity": "Kenarda kalan minik eksik üçgeni epoksi macunla doldurup formunu ver."
      },
      {
        "day": 5,
        "title": "İnce Zımpara ile Seviye Eşitleme",
        "goal": "Altın çizgiyi pürüzsüzleştirmek",
        "duration_minutes": 15,
        "activity": "Tam kürlenen dolguyu 600 kum zımparayla yalnızca altın hat boyunca düzelt."
      },
      {
        "day": 6,
        "title": "Altın Rötuş ve Mühürleme",
        "goal": "Çizgiye metalik parlaklık vermek",
        "duration_minutes": 20,
        "activity": "İnce fırçayla altın çizgiyi netleştirip üzerinden şeffaf koruyucu vernik geç."
      },
      {
        "day": 7,
        "title": "Yeni İşleviyle Sergileme",
        "goal": "Objeyi evdeki yeni rolüne yerleştirmek",
        "duration_minutes": 15,
        "activity": "Onardığın kaseyi kuru çiçek, mum veya takı tabağı olarak kullanıp fotoğrafını çek."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Evde kintsugi nasıl yapılır epoksi altın",
        "url": "https://www.youtube.com/results?search_query=Evde+kintsugi+nas%C4%B1l+yap%C4%B1l%C4%B1r+epoksi+alt%C4%B1n",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Modern kintsugi repair kit epoxy mica powder",
        "url": "https://www.youtube.com/results?search_query=Modern+kintsugi+repair+kit+epoxy+mica+powder",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek seferde tüm 6-7 parçayı aynı anda yapıştırmaya çalışıp epoksinin erken donması yüzünden hizayı kaçırmak.",
      "Parçanın kenarına fazla epoksi sürüp seramik sırrına bulaşan yapıştırıcıyı tamamen kuruduktan sonra kazımaya uğraşmak.",
      "Mika tozunu fazla koyup epoksinin yapışma gücünü zayıflatmak."
    ],
    "quit_reasons": [
      {
        "reason": "Geleneksel Japon urushi verniğinin çok pahalı ve alerjik olması.",
        "solution": "Ev hobisi olarak epoksi + mika tozu yöntemiyle dakikalar içinde güvenli ve aynı estetikte sonuç alırsın."
      },
      {
        "reason": "Çok küçük tuz-buz olmuş parçaları birleştirememek.",
        "solution": "Başlangıçta büyük, temiz 3-4 parçaya bölünmüş seramiklerle çalış."
      },
      {
        "reason": "Epoksi taşmalarının mat durması.",
        "solution": "Son aşamada sadece altın damar üzerine ince bir fırça ile metalik altın boya veya mika+vernik rötuşu geç."
      }
    ]
  },
  "cicek-duzenleme-ikebana": {
    "shortDescription": "Japon çiçek düzenleme sanatı İkebana ile dalları vazoya tıka basa doldurmak yerine boşluğun, açının ve tek bir kıvrımlı dalın gücünü kullanırsın. Birkaç dal ve mevsim çiçeğiyle sessiz bir meditasyon anında yaşam alanına heykelsi bir huzur katarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.75,
      "mental_focus": 0.75,
      "creativity": 0.9,
      "physical_movement": 0.25,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.95,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Ağır pirinç/çelik iğneli çiçek tutucu (Kenzan, 5-6 cm)",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Dalları sünger kullanmadan istediğin açıda ayakta tutan temel parça."
        },
        {
          "item": "Yayvan ve sığ seramik tabak (Suiban) veya kase",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Su yüzeyinin de tasarımın bir parçası olarak görünmesini sağlar."
        },
        {
          "item": "Keskin bahçe/çiçek makası",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Bitki saplarını ezmeden verev keserek su emilimini artırmak için."
        },
        {
          "item": "Kenzan iğne düzeltici ve temizleme tarağı",
          "is_mandatory": false,
          "approx_cost": 110,
          "note": "Eğilen iğneleri düzeltmek ve bitki artıklarını temizlemek için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Shin-Soe-Hikae Üçgeniyle Minimalist Masa Aranjmanı",
      "duration_minutes": 20,
      "materials_needed": "Sığ seramik kase, kenzan, makas, 1 uzun kıvrımlı dal, 1 orta boy yapraklı dal, 1 canlı renkli çiçek",
      "home_alternative": "Henüz kenzanın yoksa sığ bir tabağa birkaç temiz çakıl taşı veya tel ızgara koyup dalı taşların arasına sıkıştırarak aynı 3 açılı dengeyi kur.",
      "steps": [
        "Kenzanı sığ kasenin sol arka kısmına yerleştir ve iğneleri örtecek kadar temiz su doldur.",
        "En uzun dalı (Shin - Gökyüzü) kase çapının yaklaşık 1,5 katı uzunlukta kes ve 15 derece sola eğik sapla.",
        "Orta boy dalı (Soe - İnsan) ilkinin dörtte üçü boyunda kesip yaklaşık 45 derece öne ve yana yerleştir.",
        "Odak çiçeğini (Hikae - Dünya) en kısa boyda kesip ön sağa doğru 75 dereceye yakın eğimle yerleştirerek üçgeni tamamla.",
        "Göz hizasına eğilip boşlukları kontrol et, görüşü kapatan fazla yaprakları buda."
      ],
      "success_criterion": "Üç ana öğe birbirine değmeden asimetrik bir denge kuruyor ve su yüzeyi net görünüyor.",
      "expected_outcome": "Sadece üç doğal parçayla odanın enerjisini değiştiren dingin bir İkebana düzenlemesi yaratırsın.",
      "safety_note": "Kenzan iğneleri çok keskindir; elinle bastırırken sapın yanından tut ve çocuk/evcil hayvan erişiminden uzak konumlandır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk Üçgen Denge (Moribana)",
        "goal": "Shin-Soe-Hikae oranlarını kavramak",
        "duration_minutes": 20,
        "activity": "Sığ kase içinde 3 dal kullanarak asimetrik temel İkebana düzenlemesini kur."
      },
      {
        "day": 2,
        "title": "Su Değişimi ve Budama Gözlemi",
        "goal": "Fazlalıkları çıkararak sadeleşmeyi öğrenmek",
        "duration_minutes": 15,
        "activity": "Dün yaptığın düzenlemeye taze gözle bak, görsel karmaşa yaratan 2-3 yaprağı kesip farkı izle."
      },
      {
        "day": 3,
        "title": "Tek Çiçek Gücü (Ichirin-zashi)",
        "goal": "Tek bir çiçekle kompozisyon kurmak",
        "duration_minutes": 15,
        "activity": "Dar ağızlı bir şişe veya küçük kasede sadece tek bir çiçek ve tek bir yaprakla denge kur."
      },
      {
        "day": 4,
        "title": "Düşük Profilli Su Yüzeyi Odaklı Çalışma",
        "goal": "Boşluğu (Ma) tasarıma dahil etmek",
        "duration_minutes": 20,
        "activity": "Yatay uzanan bir dal seçerek tabağın yarısından fazlasını sadece berrak suya bırak."
      },
      {
        "day": 5,
        "title": "Sadece Kuru Dallar ve Doku",
        "goal": "Renksiz ama yüksek kontrastlı form çalışmak",
        "duration_minutes": 20,
        "activity": "Kuru dallar, kozalak veya başaklarla heykelsi ve uzun ömürlü bir düzenleme yap."
      },
      {
        "day": 6,
        "title": "Ev Eşyasını Vazoya Dönüştürme",
        "goal": "Alışılmışın dışında kaplarla deneme yapmak",
        "duration_minutes": 20,
        "activity": "Eski bir çaydanlık, seramik kupa veya cam kasenin içinde yeni bir düzenleme dene."
      },
      {
        "day": 7,
        "title": "Haftalık Köşe Yenileme Rutini",
        "goal": "Haftada bir yavaşlama ritüeli oluşturmak",
        "duration_minutes": 20,
        "activity": "Kenzanı temizle, taze malzemelerle haftalık düzenlemeni kur ve çalışma masana koy."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: İkebana çiçek düzenleme sanatı nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=%C4%B0kebana+%C3%A7i%C3%A7ek+d%C3%BCzenleme+sanat%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Ikebana basic moribana tutorial kenzan",
        "url": "https://www.youtube.com/results?search_query=Ikebana+basic+moribana+tutorial+kenzan",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Batı tarzı buket gibi boşluk bırakmadan vazoyu tamamen çiçekle doldurmak.",
      "Tüm dalları aynı yükseklikte ve dimdik yerleştirerek derinliği öldürmek.",
      "Suyun içinde kalan yaprakları kesmeyip suyun hızla bulanmasına ve kokmasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Her çiçekçiden özel pahalı çiçek bulmak zorunda olduğunu sanmak.",
        "solution": "İkebana'nın ruhu doğada sıradan görünen tek bir yabani dalı veya kurumuş otu bile yüceltmektir."
      },
      {
        "reason": "Kurallı açıları ezberlerken yaratıcılığın kısıtlandığını hissetmek.",
        "solution": "Başlangıç oranları sadece birer eğitim tekerleğidir; dengeyi kavradıktan sonra tamamen özgür formlara geçebilirsin."
      },
      {
        "reason": "Canlı çiçeklerin birkaç günde solup gitmesiyle üzülmek.",
        "solution": "Kuru dallar, bambu, okaliptüs gibi haftalarca dayanan yeşillikleri temel iskelet yapıp içine tek bir taze çiçek değiştir."
      }
    ]
  },
  "ic-mekan-tasarimi": {
    "shortDescription": "Odanın ışığını, renk paletini, mobilya akışını ve dokularını bilinçli şekilde kurgulayarak yaşadığın alanı ruh haline uygun bir sığınağa dönüştürürsün. Küçük yerleşim dokunuşları ve malzeme panolarıyla profesyonel bir göz geliştirirsin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.65,
      "mental_focus": 0.75,
      "creativity": 0.95,
      "physical_movement": 0.4,
      "discovery_curation": 0.9,
      "digital_making": 0.25,
      "relaxation": 0.55,
      "social_connection": 0.4
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "5 metre şerit metre ve milimetrik/kareli tasarım defteri",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Mobilya yerleşimini kağıt üzerinde 1:50 ölçekle denemek için."
        },
        {
          "item": "Yapı marketten ücretsiz/düşük maliyetli boya renk kartelası ve doku örnekleri",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Gün ışığında renklerin gerçek tonunu görmek için olmazsa olmazdır."
        },
        {
          "item": "Mantar pano veya A3 fon kartonu (Fiziksel Moodboard için)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Kumaş parçaları, dergi kesikleri ve ahşap tonlarını yan yana test etmek için."
        },
        {
          "item": "3 adet sıcak beyaz (2700K) düşük wattlı ampul",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Tek başına aydınlatma sıcaklığını değiştirmenin etkisini görmek için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Oturma Odası veya Çalışma Köşesi 60-30-10 Renk ve Malzeme Panosu",
      "duration_minutes": 25,
      "materials_needed": "A3 karton veya defter sayfası, dergi/katalog kesikleri, 3 kumaş/ip veya kağıt parçası, boya renk örnekleri, yapıştırıcı, şerit metre",
      "home_alternative": "Hazır örneğin yoksa evdeki mevcut yastık, ahşap masa, perde ve halı parçalarını tek bir tepsinin üstünde yan yana fotoğraf çekerek renk uyumunu analiz et.",
      "steps": [
        "Tasarlayacağın odanın mevcut baskın rengini (%60 - duvar/halı) en büyük parça olarak kartonun soluna sabitle.",
        "İkincil tamamlayıcı rengi (%30 - koltuk/perde/ahşap) orta boy bir doku örneğiyle yanına ekle.",
        "Vurgu rengini (%10 - kırlent/lamba/tablo) küçük ama dikkat çekici bir ton olarak yerleştir.",
        "Araya metal, keten, seramik veya ahşap gibi kontrast bir doku örneği (ör. küçük bir jüt ipi veya bakır folyo) iliştir.",
        "Panoyu odaya tutup öğle güneşinde ve akşam lamba ışığında tüm tonların birbiriyle uyumunu değerlendir."
      ],
      "success_criterion": "60-30-10 oranında net bir renk hiyerarşisi ve en az 3 farklı malzeme dokusu aynı panoda uyumlu duruyor.",
      "expected_outcome": "Rastgele alışveriş yapmadan önce odaya neyin yakışıp neyin yakışmayacağını anında gören bir tasarım gözlüğü kazanırsın.",
      "safety_note": "Ölçüm alırken veya yüksek rafları düzenlerken sağlam basamak kullan, ağır mobilyaları tek başına çekme."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Mekân Rölevesi ve Ölçekli Çizim",
        "goal": "Odanın gerçek ölçülerini kağıda aktarmak",
        "duration_minutes": 30,
        "activity": "Şerit metreyle duvarları, pencereleri, prizleri ölç ve kareli deftere 1:50 oranında kroki çiz."
      },
      {
        "day": 2,
        "title": "Trafik Akışı ve İşlev Alanları",
        "goal": "Dar boğazları ve ölü köşeleri çözmek",
        "duration_minutes": 25,
        "activity": "Kağıt üzerinde küçük mobilya şablonları kesip 3 farklı yerleşim senaryosu dene."
      },
      {
        "day": 3,
        "title": "60-30-10 Renk ve Doku Panosu",
        "goal": "Tutarlı bir stil dili seçmek",
        "duration_minutes": 25,
        "activity": "Seçtiğin odanın fiziksel malzeme ve renk moodboard'unu oluştur."
      },
      {
        "day": 4,
        "title": "Aydınlatma Katmanlama Deneyi",
        "goal": "Tavan ışığı bağımlılığını kırmak",
        "duration_minutes": 25,
        "activity": "Akşam tavan ışığını kapatıp odadaki mevcut abajur ve lambaderleri farklı köşelere taşıyarak atmosferi test et."
      },
      {
        "day": 5,
        "title": "Sıfır Bütçeyle Yeniden Düzenleme",
        "goal": "Kağıttaki en iyi yerleşimi gerçeğe uygulamak",
        "duration_minutes": 35,
        "activity": "Odayı görsel kalabalıktan arındır, küçük mobilyaların ve tabloların yerini yeni plana göre değiştir."
      },
      {
        "day": 6,
        "title": "Üçlü Kuralı ile Raf ve Sehpa Stilize Etme",
        "goal": "Göz yormayan odak noktaları kurmak",
        "duration_minutes": 20,
        "activity": "Kitaplık veya sehpa üzerindeki objeleri yükseklik ve doku farkıyla 3'lü gruplar halinde düzenle."
      },
      {
        "day": 7,
        "title": "Öncesi-Sonrası Analizi",
        "goal": "Öğrendiklerini gözlemleyip sonraki odayı planlamak",
        "duration_minutes": 20,
        "activity": "İlk gün çektiğin fotoğrafla son halini karşılaştır, eksik kalan tek bir dokunuşu (bitki, tablo vb.) not et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Ev dekorasyonu iç mimarlık temel kuralları",
        "url": "https://www.youtube.com/results?search_query=Ev+dekorasyonu+i%C3%A7+mimarl%C4%B1k+temel+kurallar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Interior design principles for beginners room layout",
        "url": "https://www.youtube.com/results?search_query=Interior+design+principles+for+beginners+room+layout",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tüm mobilyaları oda duvarlarına sımsıkı yaslayıp ortada soğuk bir boşluk bırakmak.",
      "Halıyı oturma grubuna göre çok küçük seçerek mobilyaların havada yüzüyormuş gibi görünmesine neden olmak.",
      "Sadece tek bir soğuk beyaz tavan lambasıyla odanın bütün derinliğini öldürmek."
    ],
    "quit_reasons": [
      {
        "reason": "Güzel bir mekan yaratmak için büyük tadilat veya yeni mobilya bütçesi gerektiğini düşünmek.",
        "solution": "Işık sıcaklığı, duvar tablosu asma yüksekliği ve mobilya yönü değişikliği sıfır masrafla mekanın yüzde 60'ını değiştirir."
      },
      {
        "reason": "Sosyal medyadaki kusursuz evleri görüp kendi evinden soğumak.",
        "solution": "Katalog görsellerini birebir kopyalamak yerine odanın kendi ışığı ve yaşam alışkanlıklarına göre konforlu çözümler üret."
      },
      {
        "reason": "Birden çok stili beğenip karar verememek.",
        "solution": "Sadece 1 ana stil ve 2 doğal malzeme (ör. meşe + keten) seçerek kendini sınırla."
      }
    ]
  },
  "kuru-cicekten-celenk-yapimi": {
    "shortDescription": "Mevsiminde kuruttuğun başakları, lavantaları, okaliptüsleri ve yabani otları doğal bir kasnağa incecik tellerle örerek aylarca solmayan kapı ve duvar çelenkleri hazırlarsın. Doğanın renklerini mevsim geçişlerinde eve taşımanın en sıcak yoludur.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.6,
      "creativity": 0.85,
      "physical_movement": 0.3,
      "discovery_curation": 0.75,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.35
    },
    "budget_fix": {
      "monthly_recurring_min": 180,
      "starter_kit": [
        {
          "item": "Ahşap, hasır veya metal çelenk kasnağı (25-30 cm)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Asimetrik yarım çelenk tasarımları için ince metal halka çok şık durur."
        },
        {
          "item": "İnce yeşil veya altın çiçekçi bağlama teli ve yan keski",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Sıcak silikona göre çok daha doğal görünür ve dalları kırmadan sabitler."
        },
        {
          "item": "Kurutulmuş okaliptüs, başak ve cipso/lavanta demetleri",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "İnternetten veya çiçekçi mezatından alınan 2-3 demet başlangıç için yeterlidir."
        },
        {
          "item": "Doğal keten kurdele ve saç spreyi (dökülmeyi azaltmak için)",
          "is_mandatory": false,
          "approx_cost": 130,
          "note": "Çelengin asma noktası ve son koruyucu sprey katı için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Altın Halkalı Asimetrik Lavanta ve Okaliptüs Çelengi",
      "duration_minutes": 25,
      "materials_needed": "25 cm ince metal veya ahşap kasnak, çiçekçi teli, makas/yan keski, 2 tür kuru yeşillik ve 1 renkli kuru çiçek, kurdele",
      "home_alternative": "Kasnağın henüz yoksa kalın bir kartondan 22 cm çapında halka kesip etrafını jüt ipiyle sararak aynı çiçek bağlama tekniğini uygula.",
      "steps": [
        "Kuru bitkileri yaklaşık 10-12 cm uzunluğunda kes ve her birinde 3-4 sap olacak şekilde 6 küçük demet hazırla.",
        "Telin ucunu kasnağın sol alt kısmına 3 tur sıkıca dolayarak sabitle.",
        "İlk küçük demeti kasnağın üzerine yatır ve sap kısmının etrafından teli 2 kez sıkıca geçir (teli koparma).",
        "İkinci demeti ilkinin tellerini tamamen kapatacak şekilde biraz aşağı kaydırıp aynı şekilde sar.",
        "Tüm yay tamamlanınca son demeti ters yönden yaklaştırıp boşluğu kapat, telleri arkada bük ve keten kurdeleyi ekle."
      ],
      "success_criterion": "Tel geçişleri yaprakların altında tamamen gizlenmiş, halkanın üçte ikisi dengeli ve dolgun görünüyor.",
      "expected_outcome": "İlk oturumda hiç sıcak silikon izi olmayan, kapına ya da çalışma masanın üstüne asabileceğin profesyonel bir botanik çelenk üretirsin.",
      "safety_note": "Keskin tel uçlarını içe doğru kıvır ki duvara veya eline batmasın; bazı kuru bitkiler toz bırakabileceği için masana kağıt ser."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Malzeme Hazırlığı ve Mini Demetleme",
        "goal": "Ritmik örme için ön hazırlık yapmak",
        "duration_minutes": 20,
        "activity": "Kuru dalları ve çiçekleri boylarına göre sınıflandırıp saplarını temizleyerek minyatür demetler bağla."
      },
      {
        "day": 2,
        "title": "Asimetrik Yarım Çelenk",
        "goal": "Temel tel sarma gerginliğini yakalamak",
        "duration_minutes": 25,
        "activity": "25 cm kasnağın sadece bir yarısını okaliptüs ve başaklarla kaplayıp kurdeleyle bitir."
      },
      {
        "day": 3,
        "title": "Evde Çiçek Kurutma Deneyi",
        "goal": "Sıfır maliyetle kendi çiçek stoğunu üretmek",
        "duration_minutes": 15,
        "activity": "Taze gül, cipso veya kır çiçeklerini küçük bağlar halinde ip ile karanlık dolap içine baş aşağı as."
      },
      {
        "day": 4,
        "title": "Tam Daire Hasır Çelenk",
        "goal": "Başlangıç ve bitiş noktasını kusursuz birleştirmek",
        "duration_minutes": 30,
        "activity": "Hasır kasnak etrafını tamamen doldurup son demeti ilk demetin yaprakları altına gizle."
      },
      {
        "day": 5,
        "title": "Renk Geçişi (Ombre) Çalışması",
        "goal": "Ton geçişleriyle derinlik katmak",
        "duration_minutes": 20,
        "activity": "Açık krem başaklardan koyu bordo statice veya lagurusa doğru renk geçişli mini çelenk ör."
      },
      {
        "day": 6,
        "title": "Sabitleme ve Bakım",
        "goal": "Dökülmeyi önlemek",
        "duration_minutes": 10,
        "activity": "Çelenklere 30 cm uzaktan ince mat sabitleyici sprey uygula, gevşek sapları düzelt."
      },
      {
        "day": 7,
        "title": "Kurdele, Etiket ve Asma",
        "goal": "Duvar veya kapı kompozisyonu oluşturmak",
        "duration_minutes": 15,
        "activity": "Doğrudan güneş almayan bir duvar seçip çelenklerini as; kalan minik çiçeklerden bir mini masa demeti yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Kuru çiçek çelenk kapı süsü nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=Kuru+%C3%A7i%C3%A7ek+%C3%A7elenk+kap%C4%B1+s%C3%BCs%C3%BC+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Dried flower wreath tutorial hoop wire",
        "url": "https://www.youtube.com/results?search_query=Dried+flower+wreath+tutorial+hoop+wire",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Her sapı tek tek sıcak silikonla yapıştırıp yapışkan iplikleri bırakmak ve tasarımı değiştirememek.",
      "Çelenkleri doğrudan yakıcı güneş ışığı gören pencere yanına asıp renklerin hızla solmasına sebep olmak.",
      "Demetleri tek yöne değil karşılıklı bağlayıp ortada düzensiz bir düğüm görüntüsü yaratmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kuru çiçeklerin zamanla tozlanması ve dökülmesi.",
        "solution": "Soğuk ayarlı saç kurutma makinesini uzaktan tutarak ayda bir kolayca tozunu alabilirsin."
      },
      {
        "reason": "Başlangıçta çelengin zayıf ve seyrek görünmesi.",
        "solution": "Önce hacim veren yeşilliklerle (okaliptüs, zeytin) taban ör, ardından renkli çiçekleri üst katman yap."
      },
      {
        "reason": "Bitiş noktasında tellerin görünmesi.",
        "solution": "Bitiş ve başlangıç birleşim yerini büyük bir keten fiyonk veya odak çiçeğiyle kapatmak en temiz çözümdür."
      }
    ]
  },
  "abajur-tasarimi": {
    "shortDescription": "Seçtiğin kumaşı, kâğıdı veya makrome ipini abajur iskeletine giydirip akşam lambayı yaktığında odanın ışığını bambaşka bir sıcaklığa büründürürsün. Işık açıldığında kumaşın dokusunun nasıl canlandığını görmek keyif vericidir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.7,
      "creativity": 0.85,
      "physical_movement": 0.3,
      "discovery_curation": 0.5,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "20-25 cm silindir abajur teli takımı (üst ve alt halka)",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "E27 veya E14 duy yuvalı hazır metal çember seti."
        },
        {
          "item": "Tek tarafı yapışkanlı PVC abajur folyosu (30x75 cm)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kumaşı gergin ve ısıya dayanıklı silindir formda tutan profesyonel iç astar."
        },
        {
          "item": "İnce pamuklu veya keten kumaş (50x90 cm) ve çift taraflı ince bant",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Çok kalın kumaşlar ışığı keser; ışık geçiren doğal dokular en iyi sonucu verir."
        },
        {
          "item": "Rulo kıvırma spatulası (veya eski plastik kart)",
          "is_mandatory": false,
          "approx_cost": 80,
          "note": "Kumaş payını metal halkanın altına temizce kıvırmak için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Silindir Keten Masa Abajuru Başlığı Yapımı",
      "duration_minutes": 30,
      "materials_needed": "20 cm çaplı abajur tel halkaları, yapışkanlı PVC folyo, ütülenmiş keten kumaş, çift taraflı bant, makas, plastik kart",
      "home_alternative": "Abajur malzemelerin gelmeden önce mevcut eski bir abajur şapkanı kalın iplik/rafya veya kurdeleyle sararak ışık süzülme deseni denemesi yap.",
      "steps": [
        "Kumaşı buharlı ütüyle tamamen düzleştir ve masaya ters yüzü yukarı gelecek şekilde ser.",
        "PVC folyonun koruyucu kağıdını ucundan 5 cm açıp kumaşın üzerine düz hizala, kartla sıvazlayarak yavaşça yapıştır.",
        "Kenarlarda 1,5 cm kumaş kıvırma payı bırakıp fazlalıkları kes, üst ve alt kenarlara çift taraflı bant çek.",
        "İki metal halkaya çift taraflı bant sar ve folyolu kumaşı halkaların çevresinde tam tur yuvarlayarak sabitle.",
        "Bıraktığın kumaş payını plastik kart ucuyla metal halkanın içinden altına kıvırıp kenarları temizle."
      ],
      "success_criterion": "Kumaş yüzeyinde hava kabarcığı yok, dikiş/ek yeri düz ve arka kısımda gizlenmiş durumda.",
      "expected_outcome": "Mağazada satılan özel tasarım aydınlatmalar kalitesinde kendi abajur başlığını üretir ve akşam ışığını yakarsın.",
      "safety_note": "Abajurda yalnızca soğuk çalışan LED ampul kullan ve ampul ile şapka duvarı arasında en az 4-5 cm mesafe bırak."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Işık Testi ve Ölçü Çıkarma",
        "goal": "Doğru kumaş geçirgenliğini ve ölçüleri belirlemek",
        "duration_minutes": 20,
        "activity": "Mevcut lambanın duy tipini (E14/E27) kontrol et, seçtiğin kumaşı ışık altında test edip ütüle."
      },
      {
        "day": 2,
        "title": "Kumaş ve PVC Laminasyonu",
        "goal": "Kabarcıksız gergin yüzey elde etmek",
        "duration_minutes": 30,
        "activity": "Kumaşı yapışkanlı PVC folyo ile birleştir ve üst-alt kıvırma paylarını makasla netleştir."
      },
      {
        "day": 3,
        "title": "Halka Montajı ve Yuvarlama",
        "goal": "Tam silindir formu kurmak",
        "duration_minutes": 30,
        "activity": "Üst ve alt telleri bantlayıp folyoyu iki tel üzerinde eşit gerilimle yuvarla ve birleşimi kapat."
      },
      {
        "day": 4,
        "title": "Kenar Kıvırma ve Temiz Bitiriş",
        "goal": "Tel çevresini profesyonel şekilde gizlemek",
        "duration_minutes": 25,
        "activity": "Plastik spatula ile kumaş paylarını metal halkanın arkasına sıkıca kıvır ve köşeleri düzelt."
      },
      {
        "day": 5,
        "title": "İç Astar veya Şerit Süsleme",
        "goal": "Kişisel tasarım dokunuşu eklemek",
        "duration_minutes": 25,
        "activity": "Alt ve üst kenara uyumlu bir pamuk şerit veya ponpon biye ekleyerek tasarımı zenginleştir."
      },
      {
        "day": 6,
        "title": "Pileli Kâğıt Şapka Denemesi",
        "goal": "PVC olmadan alternatif teknik tanımak",
        "duration_minutes": 30,
        "activity": "Kalın suluboya kağıdını akordeon gibi katlayıp tel iskeletsiz küçük bir geçici lamba örtüsü dene."
      },
      {
        "day": 7,
        "title": "Aydınlatma Kurulumu",
        "goal": "Odanın atmosferini test etmek",
        "duration_minutes": 20,
        "activity": "2700K sıcak LED ampulle başlığı gövdeye tak, akşam ışığında odandaki gölge ve sıcaklığı izle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Evde kumaştan abajur başlığı nasıl yapılır",
        "url": "https://www.youtube.com/results?search_query=Evde+kuma%C5%9Ftan+abajur+ba%C5%9Fl%C4%B1%C4%9F%C4%B1+nas%C4%B1l+yap%C4%B1l%C4%B1r",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: How to make a drum lampshade DIY kit",
        "url": "https://www.youtube.com/results?search_query=How+to+make+a+drum+lampshade+DIY+kit",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Esnemeyen çok kalın döşemelik kumaş seçip kenarları metalin altına kıvıramamak.",
      "Kumaşı ütülemeden folyoya yapıştırıp ışık yanınca tüm kırışıklıkların ortaya çıkması.",
      "Ek yerinde bant yerine sıvı yapıştırıcı kullanıp kumaşın ön yüzüne leke geçirmek."
    ],
    "quit_reasons": [
      {
        "reason": "Kumaşın folyoya eğri yapışıp silindirin konikleşmesi.",
        "solution": "Folyoyu açmadan önce kumaşın kenarına mezurayla düz bir kurşun kalem çizgisi çiz ve o çizgiyi rehber al."
      },
      {
        "reason": "Köşedeki tel desteğinin kenar kıvrımında zorlaması.",
        "solution": "Payı tel desteğine denk gelen yerlerde makasla küçük bir V kesik atarak kolayca etrafından döndür."
      },
      {
        "reason": "Sadece silindir modellerin monoton gelmesi.",
        "solution": "Kumaşı üzerine şablon baskı yapabilir, pileli kağıt kullanabilir veya iskeleti kalın pamuk iple sarabilirsin."
      }
    ]
  },
  "geometrik-yuzey-desenleri": {
    "shortDescription": "Maskeleme bandı, şablonlar ve iki üç uyumlu akrilik renkle düz bir duvarı, tepsiyi ya da saksıyı anında modern bir grafik sanat eserine dönüştürürsün. Ölçülü çizgilerin birleşip ritmik bir desen oluşturmasını izlemek zihnini inanılmaz toparlar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.75,
      "creativity": 0.9,
      "physical_movement": 0.4,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "Hassas yüzey maskeleme bandı (2 rulo: 18 mm ve 25 mm)",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Klasik kağıt bant yerine mor/mavi düşük yapışkanlı bantlar boya sızdırmaz."
        },
        {
          "item": "3 adet mat akrilik boya (100 ml, birbiriyle uyumlu tonlar)",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Ahşap, tuval, saksı veya küçük duvar panellerinde kullanıma uygundur."
        },
        {
          "item": "Küçük sünger rulo veya düz kesik fırça seti",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Bant kenarlarına boya kaçırmamak için az boyalı rulolar idealdir."
        },
        {
          "item": "Lazer su terazisi veya uzun cetvel ve pergel",
          "is_mandatory": false,
          "approx_cost": 150,
          "note": "Kemer ve büyük daire/açı çizimlerinde kusursuz simetri için."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Jilet Gibi Keskin Hatlı Geometrik Ahşap Pano veya Tepsi",
      "duration_minutes": 25,
      "materials_needed": "Küçük ahşap plaka/kalın karton veya tuval, hassas maskeleme bandı, 3 renk akrilik boya, küçük rulo/fırça, cetvel",
      "home_alternative": "Ahşap plakan yoksa kalın bir mukavva veya defter kapağı üzerinde suluboya ya da guaj boyayla bant kilitleme (bleed-lock) yöntemini test et.",
      "steps": [
        "Yüzeyi zemin rengine boyayıp tamamen kurumasını bekle.",
        "Maskeleme bandını çapraz açılarla yapıştırarak 5-6 geometrik bölgeye ayır ve bant kenarlarını plastik kartla bastır.",
        "Sırrı uygula: Bantların kenarından geçecek şekilde çok ince bir kat zemin rengi sür ve 10 dakika kurut.",
        "Seçtiğin 2 kontrast rengi farklı bölgelere ince katlar halinde sür (banda doğru değil, banttan dışa doğru fırça çek).",
        "Boya henüz hafif nemliyken bandı kendi üzerine katlar gibi 45 derece açıyla yavaşça soy."
      ],
      "success_criterion": "Renk geçiş çizgileri sızma veya tırtık olmadan jilet gibi keskin çıktı.",
      "expected_outcome": "Profesyonel baskı gibi görünen keskin hatlı ilk geometrik tablonu ya da tepsini tek oturumda tamamlarsın.",
      "safety_note": "Sprey veya solvent bazlı boya yerine kokusuz su bazlı akrilik boya kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sızdırmaz Bant Tekniği",
        "goal": "Zemin rengiyle bant kilitlemeyi öğrenmek",
        "duration_minutes": 20,
        "activity": "Küçük bir kartonda veya ahşap parçada iki renkli keskin bant denemesi yap."
      },
      {
        "day": 2,
        "title": "Renk Bloklama (Color Blocking) Saksı",
        "goal": "Kavisli yüzeyde bant kontrolü kazanmak",
        "duration_minutes": 20,
        "activity": "Düz bir toprak ya da plastik saksıyı çapraz bantlayıp iki tonlu modern geometrik saksıya çevir."
      },
      {
        "day": 3,
        "title": "İzometrik Küp Yanılsaması",
        "goal": "Üç tonla 3 boyutlu derinlik yaratmak",
        "duration_minutes": 25,
        "activity": "Aynı rengin açık, orta ve koyu tonunu kullanarak kağıt veya ahşap panelde 3D küp deseni çalış."
      },
      {
        "day": 4,
        "title": "Yarım Daire ve Kemer Formları",
        "goal": "İp ve kalemle kusursuz kavis çizmek",
        "duration_minutes": 20,
        "activity": "İp pergel yöntemiyle yuvarlak kemer çizip ince uçlu fırçayla kontur boyama pratiği yap."
      },
      {
        "day": 5,
        "title": "Şablon (Stencil) Kesimi ve Baskı",
        "goal": "Tekrarlayan mozaik deseni çıkarmak",
        "duration_minutes": 25,
        "activity": "Asetattan basit bir yarım ay veya üçgen şablon kes, kuru sünger fırçayla tekrarlı yüzey deseni bas."
      },
      {
        "day": 6,
        "title": "Ahşap Tepsi veya Raf Önü Projesi",
        "goal": "İşlevsel bir ev objesini dönüştürmek",
        "duration_minutes": 25,
        "activity": "Öğrendiğin geometrik deseni evdeki küçük bir tepsi veya kutu kapağına uygula."
      },
      {
        "day": 7,
        "title": "Koruyucu Vernik ve Galeri",
        "goal": "Desenleri kalıcı hale getirmek",
        "duration_minutes": 15,
        "activity": "Çalışmaların üzerine mat su bazlı vernik geç ve uyumlu köşende sergile."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Maskeleme bandı ile geometrik duvar boyama tekniği",
        "url": "https://www.youtube.com/results?search_query=Maskeleme+band%C4%B1+ile+geometrik+duvar+boyama+tekni%C4%9Fi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Geometric accent wall crisp paint lines tape trick",
        "url": "https://www.youtube.com/results?search_query=Geometric+accent+wall+crisp+paint+lines+tape+trick",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sünger ruloya fazla boya yükleyip bastırarak boyayı bandın altına itmek.",
      "Kalitesiz genel amaçlı kağıt bant kullanıp alttaki sıva veya boyayı kaldırmak.",
      "Büyük bir duvar projesiyle başlayıp açı hesapları kayınca yarıda bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Bant kaldırıldığında kenarların pürüzlü ve sızmış çıkması.",
        "solution": "Zemin rengiyle bant kilitleme (paint-seal) hilesini bir kez uyguladığında sorun yüzde 100 çözülür."
      },
      {
        "reason": "Ölçü ve açıların duvarda yamuk durması.",
        "solution": "Büyük alanlar yerine önce ahşap paneller, tuvaller ve küçük mobilya çekmeceleri üzerinde çalış."
      },
      {
        "reason": "Renklerin birbiriyle uyumsuz görünmesi.",
        "solution": "Bir ana rengin beyaz ve siyahla açılıp koyulaştırılmış monokrom 3 tonunu seçmek her zaman şık durur."
      }
    ]
  },
  "golge-kutusu-tasarimi": {
    "shortDescription": "Derin bir çerçeve içine katman katman kestiğin kağıtları, hatıra objelerini ya da minik ışık kaynaklarını yerleştirerek üç boyutlu küçük dünyalar kurarsın. Kağıt katmanlarının arasındaki gölgeler canlandığında düz bir çerçeveden çok daha fazlasını elde edersin.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.95,
      "physical_movement": 0.2,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.85,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 180,
      "starter_kit": [
        {
          "item": "20x20 cm derin ahşap çerçeve (en az 3-4 cm iç derinlik)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Katmanların arasına mesafe koymak ve ışığı gizlemek için derin çerçeve şarttır."
        },
        {
          "item": "160-220 gr kalın resim/fon kağıdı paketi (beyaz ve pastel tonlar)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "İnce kağıtlar ışığı fazla geçirip eğrilir; kalın kağıt formunu korur."
        },
        {
          "item": "Maket bıçağı/bistüri, kesim matı ve çift taraflı kalın köpük bant",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Köpük bant katmanlar arasında gölge boşluğu oluşturur."
        },
        {
          "item": "Pilli mini peri LED ışık şeridi (sıcak sarı, 1-2 m)",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "En arka katmana yerleştirildiğinde derinlik etkisini iki katına çıkarır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 Katmanlı Işıklı Gece Ormanı Kâğıt Gölge Kutusu",
      "duration_minutes": 25,
      "materials_needed": "Derin çerçeve (veya karton kutu), 4 adet 15x15 cm kalın beyaz kağıt, bistüri, kesim matı, çift taraflı köpük bant, mini LED ışık",
      "home_alternative": "Henüz derin çerçeven yoksa bir ayakkabı kutusunun kapağını çerçeve gibi kesip içine 4 kağıt katmanı koyarak telefon feneriyle arkadan ışıklandır.",
      "steps": [
        "4 kalın kağıdı da çerçevenin iç ölçüsüne göre kare şeklinde kes.",
        "Birinci (en ön) katmana ortası büyük açık bir çerçeve ve köşeden sarkan ağaç dalı çizip içini bistüriyle oy.",
        "İkinci katmana daha dar bir tepe silüeti, üçüncü katmana uzaktaki çam ağaçları ve dolunay boşluğu kes; dördüncüyü düz arka fon bırak.",
        "Her katmanın arka köşelerine ve kenarlarına 3 mm kalınlığında köpük bant yapıştırıp hizalayarak üst üste oturt.",
        "Son iki katman arasına mini LED ışığı sabitleyip tüm bloğu derin çerçeveye yerleştir ve ışığı aç."
      ],
      "success_criterion": "Önden bakıldığında 4 katman arasında belirgin derinlik ve ışık-gölge geçişi oluştu.",
      "expected_outcome": "Gündüz sade bir kağıt heykel, akşam düğmesine bastığında ise masalsı bir gece lambası olan 3D tasarım üretirsin.",
      "safety_note": "Bistüri kullanırken parmaklarını bıçak yönünün arkasında tut ve kesim matı üzerinde çalış."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Katman Mantığı ve Eskiz",
        "goal": "Ön-orta-arka plan hiyerarşisi kurmak",
        "duration_minutes": 25,
        "activity": "4 katmanlı bir sahne (doğa, şehir veya deniz altı) planla, her katmanda nelerin kesileceğini kurşun kalemle çiz."
      },
      {
        "day": 2,
        "title": "Hassas Kâğıt Kesimi (İlk 2 Katman)",
        "goal": "Pürüzsüz eğrisel kesim kontrolü kazanmak",
        "duration_minutes": 30,
        "activity": "Keskin bıçakla en ön ve ikinci katmanların boşluklarını dikkatlice kes."
      },
      {
        "day": 3,
        "title": "Arka Katmanlar ve Köpük Yükseltme",
        "goal": "Katmanlar arası mesafe dengesini kurmak",
        "duration_minutes": 30,
        "activity": "Üçüncü katmanı kes, köpük bantlar veya katlanmış kağıt şeritlerle (spacer) her katmanı eşit yükselt."
      },
      {
        "day": 4,
        "title": "LED Işık ve Pil Kutusu Gizleme",
        "goal": "Görünmez ve sıcak bir aydınlatma eklemek",
        "duration_minutes": 25,
        "activity": "Peri LED'i arka katman arasına yerleştir, pil kutusunu çerçevenin arka yüzüne temizce sabitle."
      },
      {
        "day": 5,
        "title": "Renkli Kâğıt ve Obje Entegrasyonu",
        "goal": "Hatıra nesnelerini sahneye katmak",
        "duration_minutes": 25,
        "activity": "İkinci bir kutu denemesi için seyahat bileti, deniz kabuğu veya kurutulmuş bir yaprağı katmanlarla birleştir."
      },
      {
        "day": 6,
        "title": "Çerçeve İçi Temizlik",
        "goal": "Toz ve parmak izi olmadan kapatmak",
        "duration_minutes": 20,
        "activity": "Çerçeve camının içini sil, kağıt tozlarını üfleme pompasıyla temizle ve arka kapağı kapat."
      },
      {
        "day": 7,
        "title": "Akşam Testi ve Sergileme",
        "goal": "Işık ambiyansını tamamlayıp sergilemek",
        "duration_minutes": 25,
        "activity": "Gölge kutunu kitaplığa veya komodine yerleştirip akşam ışığında gölge geçişlerini kontrol et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Kâğıttan ışıklı gölge kutusu shadow box yapımı",
        "url": "https://www.youtube.com/results?search_query=K%C3%A2%C4%9F%C4%B1ttan+%C4%B1%C5%9F%C4%B1kl%C4%B1+g%C3%B6lge+kutusu+shadow+box+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: Layered paper shadow box light tutorial",
        "url": "https://www.youtube.com/results?search_query=Layered+paper+shadow+box+light+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Katmanlar arasında boşluk bırakmayı unutup derinlik ve gölge etkisini kaybetmek.",
      "İnce A4 fotokopi kağıdı kullanıp ışığın her katmanı delip detayları silikleştirmesine yol açmak.",
      "Köşelere yetersiz destek koyup kağıtların zamanla orta kısımdan eğilmesine neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Karmaşık el kesimlerinin eli ağrıtması ve uzun sürmesi.",
        "solution": "Silüetleri sadeleştir; büyük cesur şekiller çoğu zaman aşırı detaylı minik yapraklardan daha güçlü gölge verir."
      },
      {
        "reason": "Köpük bandın kalınlığının yetmemesi.",
        "solution": "Köpük bant yerine 5 mm'lik fotoblok (foam board) şeritleri keserek istediğin kalınlıkta sağlam ara destek yapabilirsin."
      },
      {
        "reason": "Derin çerçeve bulmanın zor veya maliyetli gelmesi.",
        "solution": "Kalın mukavvadan kendi 4 cm derinliğinde kutu çerçeveni yapabilir veya standart kutu çerçeveleri kullanabilirsin."
      }
    ]
  },
  "diorama-yapimi": {
    "shortDescription": "Bir avuç köpük, karton ve boyayla masanın üzerinde küçük bir sokağı ya da orman köşesini canlandırırsın. Işık ve gölgeyi ayarladığında sahne gerçek bir anı dondurmuş gibi görünür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.8,
      "creativity": 0.95,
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
          "item": "XPS köpük plaka veya kalın mukavva taban",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "İlk sahne için 15x15 cm bir parça yeterli olur."
        },
        {
          "item": "Maket bıçağı ve metal cetvel",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Temiz ve düz kesimler için kilidi sağlam bir bıçak seç."
        },
        {
          "item": "Beyaz tutkal ve temel akrilik boya seti",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Toprak, taş ve yosun tonları başlangıçta tüm dokuları çözer."
        },
        {
          "item": "Statik çim tozu ve kuru dal parçaları",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Doğadan topladığın kuru dallar ve çay posası ücretsiz alternatif sunar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Avuç içi kadar taş kaldırım köşesi kur",
      "duration_minutes": 20,
      "materials_needed": "10x10 cm kalın karton veya XPS köpük, maket bıçağı, kurşun kalem, akrilik boya ve fırça.",
      "home_alternative": "Köpük yoksa kalın kargo kolisini iki kat yapıştırıp aynı taş çizgilerini tükenmez kalemle bastırarak çizebilirsin.",
      "steps": [
        "Tabanı 10x10 cm ölçüp metal cetvelle düz kes.",
        "Yüzeye ucu küt bir kalemle irili ufaklı kaldırım taşları çizip derzleri bastır.",
        "Taşların arasına koyu gri ya da siyah sulandırılmış boya sürüp fazlasını peçeteyle al.",
        "Fırçanın ucundaki boyayı peçeteye silip açık griyle taş yüzeylerini hafifçe süpür."
      ],
      "success_criterion": "Derzler koyu kalırken taşların üst kenarları ışık yakalayıp derinlik kazanmış görünüyor.",
      "expected_outcome": "Üzerine küçük bir sokak lambası veya bank koyabileceğin dokulu mini zemin.",
      "safety_note": "Maket bıçağını keserken her zaman vücudundan dışarı doğru çek ve köpüğü zımparalarken toz yutmamaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Mini zemin dokusu",
        "goal": "İlk dokulu kaldırım karesini hazırla",
        "duration_minutes": 25,
        "activity": "10x10 cm tabana taş dokusunu kazı ve iki tonlu gri boyama ile derinlik ver."
      },
      {
        "day": 2,
        "title": "Sahne taslağı",
        "goal": "Hikâyesi olan bir köşe planla",
        "duration_minutes": 25,
        "activity": "Kâğıda tek bir odak noktası çiz: örneğin eski bir çeşme, tren durağı ya da kamp ateşi."
      },
      {
        "day": 3,
        "title": "Duvar ve yükselti",
        "goal": "Sahnede ikinci katmanı kur",
        "duration_minutes": 35,
        "activity": "Tabanın arkasına alçak bir duvar veya kaya basamağı kesip tutkal ile sabitle."
      },
      {
        "day": 4,
        "title": "Doğa ve zemin örtüsü",
        "goal": "Toprak ve yosun geçişi ekle",
        "duration_minutes": 30,
        "activity": "Elinden geçen elenmiş toprak, çay posası ya da yeşil sünger kırıntısını tutkallı köşelere serp."
      },
      {
        "day": 5,
        "title": "Ana obje yapımı",
        "goal": "Odak nesnesini ortaya çıkar",
        "duration_minutes": 40,
        "activity": "Kürdan ve ince karton kullanarak sahneye bir bank, ahşap tabela veya kapı inşa et."
      },
      {
        "day": 6,
        "title": "Eskitme ve gölge",
        "goal": "Bütün parçaları tek ışık altında birleştir",
        "duration_minutes": 35,
        "activity": "Köşelere ve duvar diplerine sulandırılmış koyu kahverengi yıkama uygulayıp gerçekçiliği artır."
      },
      {
        "day": 7,
        "title": "Fotoğraf ve sergi",
        "goal": "Sahneyi doğru açıdan yakala",
        "duration_minutes": 30,
        "activity": "Sahneye tek yandan masa lambası tut, göz hizasına inip iki fotoğraf çek ve bir sonraki sahne fikrini not et."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için diorama yapımı",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+diorama+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner diorama foam terrain tutorial",
        "url": "https://www.youtube.com/results?search_query=beginner+diorama+foam+terrain+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk projede dev bir şehir maketine kalkışıp yarım bırakmak.",
      "Boyadan önce köpük yüzeyini beyaz tutkalla mühürlemeden sprey boya sıkıp eritmek.",
      "Ölçeği tutturamadığın için ağaçların kapılardan küçük kalması."
    ],
    "quit_reasons": [
      {
        "reason": "Özel malzemeler çok pahalı görünüyor.",
        "solution": "Kargo kolisi, yumurta viyolü, kurutulmuş çay ve ince dallarla ilk beş dioramayı neredeyse sıfır ek masrafla kur."
      },
      {
        "reason": "Ortaya çıkan sahne yeterince gerçekçi durmuyor.",
        "solution": "Parlak renkleri azaltıp son dokunuşta koyu yıkama ve kuru fırça tekniğini ekleyince gerçekçilik bir anda sıçrar."
      },
      {
        "reason": "Masa her seferinde çok dağılıyor.",
        "solution": "A3 boyutunda tek bir kesim matı veya tepsi üzerinde çalışıp boya kaplarını tek kutuda topla."
      }
    ]
  },
  "model-demiryolu": {
    "shortDescription": "Küçük bir lokomotifi raylara oturtup hız kolunu çevirdiğinde minyatür bir hat canlılık kazanır. Ray geometrisini planlamakla çevre düzenlemesini birleştiren sabırlı bir dünyadır.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.9,
      "creativity": 0.85,
      "physical_movement": 0.1,
      "discovery_curation": 0.75,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.3
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "HO veya N ölçek başlangıç ray ve lokomotif seti",
          "is_mandatory": true,
          "approx_cost": 4800,
          "note": "İlk adım için küçük bir oval hat ve güç adaptörü içeren giriş seti yeterlidir."
        },
        {
          "item": "Ray temizleme silgisi ve ince uçlu tornavida",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Temassızlık kesintilerini hızla gidermek için gerekir."
        },
        {
          "item": "Mantar şerit veya ince kontrplak taban",
          "is_mandatory": false,
          "approx_cost": 420,
          "note": "Ray sesini azaltır ve hattı masadan kolayca kaldırmanı sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Temiz temaslı ilk oval hattı kur ve test et",
      "duration_minutes": 20,
      "materials_needed": "Başlangıç oval ray seti, güç kontrol ünitesi, tek lokomotif ve kuru mikrofiber bez.",
      "home_alternative": "Henüz set almadıysan büyük bir kâğıt üzerine 1:87 HO veya 1:160 N ölçeğinde bir istasyon ve viraj planını ölçekli çizerek masa alanını test edebilirsin.",
      "steps": [
        "Yumuşak ve düz bir zemin seçip ray parçalarını tık sesi gelene kadar birbirine geçir.",
        "Besleme kablosunu güç rayına tak ve kontrol düğmesinin sıfırda olduğunu kontrol et.",
        "Lokomotifin tüm tekerleklerini ray oluklarına dikkatlice oturt.",
        "Hız kolunu yavaşça açıp trenin her birleşim noktasından takılmadan geçişini izle."
      ],
      "success_criterion": "Lokomotif güç kesilmeden ve raydan çıkmadan art arda üç tam tur atıyor.",
      "expected_outcome": "Sorunsuz elektrik temasına sahip çalışan bir temel hat.",
      "safety_note": "Güç adaptörü kablolarını sıkıştırma ve rayların üzerinde metal alet unutarak kısa devreye yol açma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk tur ve bağlantı",
        "goal": "Temel hattı sorunsuz çalıştır",
        "duration_minutes": 30,
        "activity": "Oval rayı kur, birleşim yerlerini kontrol et ve lokomotifle yavaş hız testi yap."
      },
      {
        "day": 2,
        "title": "Ölçek ve planlama",
        "goal": "Alanına uygun istasyon yerleşimi çiz",
        "duration_minutes": 25,
        "activity": "Kullanabileceğin masayı ölçüp kâğıda bir yan hat veya yükleme rampası eklenmiş hat planı çiz."
      },
      {
        "day": 3,
        "title": "Ray temizliği ve bakım",
        "goal": "Kesintisiz sürüş alışkanlığı kazan",
        "duration_minutes": 25,
        "activity": "Ray yüzeylerini ve lokomotif tekerleklerini temizleyip en düşük hızda akıcılık testi yap."
      },
      {
        "day": 4,
        "title": "Karton peron maketi",
        "goal": "İlk istasyon yapısını oluştur",
        "duration_minutes": 35,
        "activity": "Kalın kartondan vagon boyuna uygun bir peron kesip ray kenarındaki geçiş payını ölç."
      },
      {
        "day": 5,
        "title": "Yükleme senaryosu",
        "goal": "Manevra oyunu kurgula",
        "duration_minutes": 30,
        "activity": "Vagonları farklı istasyon noktalarına yerleştirip en az hamlede sıraya sokma alıştırması yap."
      },
      {
        "day": 6,
        "title": "Zemin ve balast denemesi",
        "goal": "Ray kenarına doğal doku ver",
        "duration_minutes": 40,
        "activity": "Küçük bir karton şerit üzerinde ince kum veya çakıl ile balast görünümü denemesi yap."
      },
      {
        "day": 7,
        "title": "Çalışan mini sahne",
        "goal": "İlk haftayı tam sürüşle tamamla",
        "duration_minutes": 30,
        "activity": "Karton peronu ve test zeminini ray kenarına yerleştirip treni gerçekçi düşük hızda çalıştır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: model tren başlangıç seti kurulumu",
        "url": "https://www.youtube.com/results?search_query=model+tren+ba%C5%9Flang%C4%B1%C3%A7+seti+kurulumu",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner model railroad layout setup",
        "url": "https://www.youtube.com/results?search_query=beginner+model+railroad+layout+setup",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ölçeksiz ve çok dar viraj yarıçapı seçip büyük vagonların raydan çıkmasına neden olmak.",
      "Rayları doğrudan halı üzerinde çalıştırıp tekerlek dişlilerine tüy ve toz dolmasına yol açmak.",
      "Plan yapmadan tüm bütçeyi tek seferde ray ve aksesuara harcamak."
    ],
    "quit_reasons": [
      {
        "reason": "Sürekli temassızlık yüzünden tren duruyor.",
        "solution": "Ray ek yerlerindeki metal klipsleri penseyle hafifçe sık ve tekerlekleri pamuklu çubukla düzenli temizle."
      },
      {
        "reason": "Kalıcı masa ayıramadığım için toplayıp kurmak zor geliyor.",
        "solution": "Rayları ince bir sunta plakaya sabitleyip işin bitince dolap arkasına veya yatak altına dik kaldır."
      },
      {
        "reason": "Dev setlere bakınca benim küçük hattım yetersiz geliyor.",
        "solution": "Mikro düzeneklerle küçük bir liman veya dağ istasyonu sahnesi kurmaya odaklan."
      }
    ]
  },
  "model-gemicilik": {
    "shortDescription": "İnce ahşap çıtaları büküp omurga üzerine dizdikçe masanda tarihi bir teknenin gövdesi şekillenir. Sabır isteyen kaplama ve arma işleri zihnini tek bir düğüme odaklar.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.95,
      "creativity": 0.75,
      "physical_movement": 0.05,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.1
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Başlangıç seviyesi lazer kesim ahşap tekne kiti",
          "is_mandatory": true,
          "approx_cost": 1350,
          "note": "İlk model olarak tek direkli küçük bir balıkçı teknesi veya taka seç."
        },
        {
          "item": "İnce uçlu cımbız ve küçük mandallar",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Kaplama çıtalarını tutkal kururken sabit tutmak için şarttır."
        },
        {
          "item": "Hızlı ahşap tutkalı ve 180-320 kum zımpara",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Birleşimleri sağlamlaştırıp gövdeyi pürüzsüzleştirir."
        },
        {
          "item": "Küçük ahşap tezgâh mengenesi",
          "is_mandatory": false,
          "approx_cost": 340,
          "note": "İki elin serbest kalmasını sağlayarak omurga dizilimini kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Omurga ve postaları gönyeli kuru montajla oturt",
      "duration_minutes": 20,
      "materials_needed": "Ahşap tekne kitinin omurga ve posta parçaları, ince zımpara, küçük gönye veya LEGO bloğu.",
      "home_alternative": "Kitin henüz elinde değilse karton kutudan bir omurga ve üç yarım daire posta kesip gönyeli geçme pratiği yapabilirsin.",
      "steps": [
        "Omurga ve ilk dört posta parçasının lazer kesim yanık çapaklarını ince zımparayla temizle.",
        "Parçaları tutkal sürmeden geçme kanallarına yerleştir.",
        "Postaların omurgaya tam 90 derece dik durduğunu küçük bir gönye ya da LEGO parçasıyla kontrol et.",
        "Sıkı veya gevşek kalan yuvaları kurşun kalemle işaretleyip zımparayla ince ayar yap."
      ],
      "success_criterion": "Omurgayı eline aldığında tüm postalar sallanmadan ve eğilmeden dik açıyla duruyor.",
      "expected_outcome": "Yapıştırılmaya hazır, simetrik bir tekne iskeleti.",
      "safety_note": "Küçük ahşap kıymıklarını elinle süpürme ve kesici aletleri kesim matı üzerinde kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İskelet ve kuru prova",
        "goal": "Omurga ve postaları hizala",
        "duration_minutes": 35,
        "activity": "Parçaları çerçeveden ayır, çapakları al ve yapıştırmadan tam gönye provası yap."
      },
      {
        "day": 2,
        "title": "İskelet montajı",
        "goal": "Omurgayı sağlamca yapıştır",
        "duration_minutes": 35,
        "activity": "Postaları sırayla tutkallayıp kururken dönmemeleri için destek bloklarıyla sabitle."
      },
      {
        "day": 3,
        "title": "Pah kırma (Beveling)",
        "goal": "Kaplama çıtasının basacağı açıyı ver",
        "duration_minutes": 40,
        "activity": "İnce zımpara takozuyla baş ve kıç postalarının kenarlarını çıtanın tam oturacağı biçimde yuvarla."
      },
      {
        "day": 4,
        "title": "Güverte döşemesi",
        "goal": "İlk ahşap kaplama hissini yakala",
        "duration_minutes": 40,
        "activity": "Kontrplak alt güverteyi oturtup kalas çizgilerini kurşun kalemle veya ince çıtalarla belirginleştir."
      },
      {
        "day": 5,
        "title": "İlk çıta bükme",
        "goal": "Çıtayı kırmadan form ver",
        "duration_minutes": 35,
        "activity": "İki kaplama çıtasını ıslatıp burun kavisini alacak şekilde mandallarla kuru olarak şekle sok."
      },
      {
        "day": 6,
        "title": "Simetrik kaplama başlangıcı",
        "goal": "Her iki yanın üst sıralarını kapat",
        "duration_minutes": 45,
        "activity": "Şekli oturan çıtaları bir iskele bir sancak sırasıyla güverte hizasına tutkallayıp sabitle."
      },
      {
        "day": 7,
        "title": "Zımpara ve kontrol",
        "goal": "Hafta sonu gövde hatlarını gözden geçir",
        "duration_minutes": 30,
        "activity": "Takılan çıtaların basamaklarını hafifçe zımparala ve bir sonraki sıra için boşluk ölçümü yap."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: ahşap gemi maketi yapımı başlangıç",
        "url": "https://www.youtube.com/results?search_query=ah%C5%9Fap+gemi+maketi+yap%C4%B1m%C4%B1+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: wooden ship model planking beginners",
        "url": "https://www.youtube.com/results?search_query=wooden+ship+model+planking+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk gemi olarak üç direkli ve yüzlerce toplu dev kalyon seçip sıkılmak.",
      "Posta kenarlarına pah kırmadan kaplama çıtalarını yapıştırmaya çalışmak.",
      "Tutkal taşmalarını yaşken silmeyip boya ve vernik aşamasında leke görmek."
    ],
    "quit_reasons": [
      {
        "reason": "Gövde kaplaması çok zor ve boşluklu oluyor.",
        "solution": "Tek kat yerine çift kaplamalı bir başlangıç kiti seç; alt kattaki hataları macun ve zımparayla kolayca örtersin."
      },
      {
        "reason": "Aylar sürüyor, bitişi göremiyorum.",
        "solution": "Her akşam yalnızca iki çıta yapıştırma hedefi koy ve ilerlemeyi haftalık fotoğrafla takip et."
      },
      {
        "reason": "İngilizce veya karmaşık planları okuyamıyorum.",
        "solution": "Fotoğraflı adım adım kılavuzu olan yerli veya başlangıç odaklı kitlerle başla."
      }
    ]
  },
  "plastik-maketcilik": {
    "shortDescription": "Çerçeveden çıkardığın onlarca parçayı titizlikle birleştirip kendi ellerinle ölçekli bir uçak, tank ya da klasik araba kurarsın. Boya ve eskitme dokunuşları maketi müze parçasına yaklaştırır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.9,
      "creativity": 0.8,
      "physical_movement": 0.05,
      "discovery_curation": 0.65,
      "digital_making": 0,
      "relaxation": 0.8,
      "social_connection": 0.15
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "1/72 veya 1/48 ölçek başlangıç plastik maket kiti",
          "is_mandatory": true,
          "approx_cost": 750,
          "note": "İlk model için az parçalı klasik bir pervaneli uçak veya sivil araç seç."
        },
        {
          "item": "Yan keski (sprue cutter) ve maket bıçağı",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Parçaları bükmeden temiz kesmek kırılmaları önler."
        },
        {
          "item": "İğne uçlu veya ekstra ince plastik maket yapıştırıcısı",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Plastiği eriterek kaynattığı için çok az sürmek yeter."
        },
        {
          "item": "Su bazlı model boyası ve ince fırça seti",
          "is_mandatory": false,
          "approx_cost": 480,
          "note": "Su bazlı akrilik boyalar kokusuzdur ve fırçayı suyla temizlemeni sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İlk alt montaj grubunu çapak almadan birleştir",
      "duration_minutes": 15,
      "materials_needed": "Maket kitinin ilk sayfasındaki parçalar, yan keski, tırnak törpüsü veya ince zımpara, yapıştırıcı.",
      "home_alternative": "Kit henüz gelmediyse eski bir yoğurt kabını ince şeritler kesip 90 derece köşe birleştirme ve zımpara düzleme pratiği yapabilirsin.",
      "steps": [
        "Montaj kılavuzunun 1. adımındaki parça numaralarını çerçevede bul.",
        "Parçaları çerçeveye bağlayan çubuklardan 1 mm pay bırakarak kes, sonra dibinden sıfırla.",
        "Kalıp birleşim çizgilerini ince zımparayla nazikçe sil.",
        "Parçaları kuru olarak birbirine oturt ve oturuyorsa ek yerine damla yapıştırıcı değdir."
      ],
      "success_criterion": "İlk alt grup aralık kalmadan oturmuş ve parmak izi ya da taşmış tutkal lekesi oluşmamış.",
      "expected_outcome": "Gövdenin içine yerleşmeye hazır temiz bir kokpit veya motor bölümü.",
      "safety_note": "Plastik yapıştırıcıyı mutlaka açık pencere yanında kullan ve doğrudan soluma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kutu açılışı ve plan",
        "goal": "Parçaları tanı ve ilk alt grubu kur",
        "duration_minutes": 25,
        "activity": "Kılavuzu baştan sona incele, kokpit veya iç kabin parçalarını kesip çapaklarını al."
      },
      {
        "day": 2,
        "title": "İç detay boyama",
        "goal": "Gövde kapanmadan iç parçaları boya",
        "duration_minutes": 30,
        "activity": "Koltuk ve gösterge panelini ince kat boya ile renklendir, kuruduktan sonra yapıştır."
      },
      {
        "day": 3,
        "title": "Ana gövde birleşimi",
        "goal": "Sağ ve sol gövdeyi hizala",
        "duration_minutes": 35,
        "activity": "Gövde yarımlarını kuru prova yapıp kağıt bantla sıkarak düzgünce yapıştır."
      },
      {
        "day": 4,
        "title": "Ek yeri temizliği",
        "goal": "Birleşim çizgilerini görünmez yap",
        "duration_minutes": 30,
        "activity": "Kuruyan gövde birleşim hattını kademeli zımpara ile düzle."
      },
      {
        "day": 5,
        "title": "Kanat ve ek parçalar",
        "goal": "Ana formu tamamla",
        "duration_minutes": 35,
        "activity": "Kanatları, kuyruğu veya tekerlek akslarını simetriye bakarak monte et."
      },
      {
        "day": 6,
        "title": "İlk ince boya katları",
        "goal": "Fırça izi bırakmadan renklendir",
        "duration_minutes": 35,
        "activity": "Camları kağıt bantla maskele ve inceltilmiş boyayla ilk kaplama katını geç."
      },
      {
        "day": 7,
        "title": "Çıkartma ve sergileme",
        "goal": "Modeli kimliğine kavuştur",
        "duration_minutes": 30,
        "activity": "İniş takımlarını ve kırılgan antenleri tak, iki temel su çıkartmasını uygulayıp rafa kaldır."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: plastik maket nasıl yapılır başlangıç",
        "url": "https://www.youtube.com/results?search_query=plastik+maket+nas%C4%B1l+yap%C4%B1l%C4%B1r+ba%C5%9Flang%C4%B1%C3%A7",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: scale model building for beginners brush painting",
        "url": "https://www.youtube.com/results?search_query=scale+model+building+for+beginners+brush+painting",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Parçaları çerçeveden elinle bükerek koparıp gövdede çukur bırakmak.",
      "İç parçaları boyamadan gövdeyi kapatıp sonradan erişememek.",
      "Boya kutusundan doğrudan inceltmeden kalın kat sürerek panel çizgilerini doldurmak."
    ],
    "quit_reasons": [
      {
        "reason": "Airbrush olmadan profesyonel görünmüyor.",
        "solution": "İyi inceltilmiş akrilik boya ve geniş yumuşak bir düz fırçayla hiç airbrush kullanmadan pürüzsüz yüzey elde edersin."
      },
      {
        "reason": "Küçük parçalar cımbızdan fırlayıp halıda kayboluyor.",
        "solution": "Kesimi derin bir kutu içinde veya dizinin üstüne serili açık renkli bez üzerinde yap."
      },
      {
        "reason": "Kimyasal kokular evde rahatsızlık veriyor.",
        "solution": "Tamamen kokusuz su bazlı akrilik boyalara ve turunçgil bazlı maket yapıştırıcılarına geç."
      }
    ]
  },
  "bebek-evi-minyaturleri": {
    "shortDescription": "Kibrit kutusu büyüklüğünde bir koltuk, minicik kitaplar ve pencereli bir oda kurarken evdeki sıradan artıkları sıcak bir yaşam alanına çevirirsin. Her ayrıntı parmak uçlarında ayrı bir hikâye taşır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.75,
      "creativity": 0.95,
      "physical_movement": 0.05,
      "discovery_curation": 0.55,
      "digital_making": 0,
      "relaxation": 0.9,
      "social_connection": 0.2
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Balsa ahşap çıta ve mukavva paketi",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Maket bıçağıyla bile kolayca kesildiği için testere gerektirmez."
        },
        {
          "item": "Hızlı kuruyan beyaz hobi tutkalı",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Kağıt, ahşap ve kumaşı iz bırakmadan tutar."
        },
        {
          "item": "Maket bıçağı, kesim matı ve metal cetvel",
          "is_mandatory": true,
          "approx_cost": 290,
          "note": "1/12 ölçekte düzgün mobilya köşeleri için hassas kesim sağlar."
        },
        {
          "item": "Artık kumaş parçaları ve düğmeler",
          "is_mandatory": false,
          "approx_cost": 0,
          "note": "Evdeki eski gömlek kumaşı minder kılıfına, gazoz kapağı tepsiye dönüşür."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç renkli minyatür ciltli kitap seti yap",
      "duration_minutes": 15,
      "materials_needed": "İnce karton, beyaz kâğıt şeritler, makas, tutkal ve renkli keçeli kalem veya boya.",
      "home_alternative": "Doğrudan evdeki süt kutusu kartonu ve not kâğıtlarıyla malzeme almadan uygulayabilirsin.",
      "steps": [
        "Beyaz kâğıttan 1.5x2 cm ölçülerinde 10 küçük dikdörtgen kes ve kenardan tutkallayıp kitap bloğu yap.",
        "Renkli ince kartondan 2.2x3.5 cm bir kapak kesip sırt payını cetvelle iki yerinden çizip katla.",
        "Sayfa bloğunun sırtına ince tutkal sürüp kapağın ortasına yerleştir.",
        "Kapağın sırtına ince çizgiler çizerek cilt süsü ver ve kuruyana kadar mandalla tuttur."
      ],
      "success_criterion": "Sayfaları açılabilen, sırtı düzgün katlanmış üç adet 1/12 ölçekli kitap elinde duruyor.",
      "expected_outcome": "Minyatür masaya veya rafa konabilecek sevimli kitap koleksiyonu.",
      "safety_note": "Kesim sırasında metal cetveli parmak uçlarından biraz geride tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk mini kitaplar",
        "goal": "1/12 ölçeğini parmaklarında hisset",
        "duration_minutes": 20,
        "activity": "Farklı kapak renklerinde 3 adet minyatür ciltli kitap yap."
      },
      {
        "day": 2,
        "title": "Oda kutusu",
        "goal": "Tek köşeli bir oda sahnesi kur",
        "duration_minutes": 30,
        "activity": "Kalın mukavvadan iki duvar ve bir zeminden oluşan L şeklinde 20x20 cm köşe oluştur."
      },
      {
        "day": 3,
        "title": "Parke ve duvar kâğıdı",
        "goal": "Odaya sıcaklık kat",
        "duration_minutes": 25,
        "activity": "Dil çubukları veya ahşap çıtalardan parke döşe, duvara desenli kâğıt kapla."
      },
      {
        "day": 4,
        "title": "Basit çalışma masası",
        "goal": "İlk ahşap mobilyanı inşa et",
        "duration_minutes": 35,
        "activity": "Balsa veya kalın mukavvadan 4 bacaklı sade bir çalışma masası kesip gönyeli yapıştır."
      },
      {
        "day": 5,
        "title": "Tabure ve minder",
        "goal": "Kumaş ve ahşabı buluştur",
        "duration_minutes": 25,
        "activity": "Masaya uygun bir tabure yap ve üstüne artık kumaştan içi pamuklu küçük minder ekle."
      },
      {
        "day": 6,
        "title": "Pencere veya duvar tablosu",
        "goal": "Duvara derinlik kazandır",
        "duration_minutes": 25,
        "activity": "Çerçeveli mini tablo ya da asetatlı küçük bir pencere yapıp duvarı süsle."
      },
      {
        "day": 7,
        "title": "Odayı yerleştir",
        "goal": "İlk mini köşeni tamamla",
        "duration_minutes": 20,
        "activity": "Kitapları masaya diz, minik bir kahve fincanı ekle ve odayı gün ışığında fotoğrafla."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: minyatür bebek evi eşyası yapımı",
        "url": "https://www.youtube.com/results?search_query=minyat%C3%BCr+bebek+evi+e%C5%9Fyas%C4%B1+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: DIY 1:12 dollhouse miniature room box",
        "url": "https://www.youtube.com/results?search_query=DIY+1%3A12+dollhouse+miniature+room+box",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tek seferde üç katlı kocaman bir bebek evine başlayıp duvar aşamasında yorulmak.",
      "Parçaları kâğıt tutkalıyla değil sıcak silikonla yapıştırıp kalın ve kaba ek yerleri bırakmak.",
      "Mobilya boyutlarını göz kararı kesip koltuğu kapıdan büyük yapmak."
    ],
    "quit_reasons": [
      {
        "reason": "Koca bir evi koyacak yerim yok.",
        "solution": "Ev yerine kitaplık rafına sığan tek odalı 'roombox' veya 'book nook' sahneleri yap."
      },
      {
        "reason": "Hazır kitler çok pahalı.",
        "solution": "İlaç kutuları, dondurma çubukları, şişe kapakları ve dergi kesikleriyle sıfırdan kendin üret."
      },
      {
        "reason": "İnce işlerde parmaklarım yoruluyor.",
        "solution": "Küçük parçaları cımbızla tut ve bir oturuşta tek bir eşyaya odaklan."
      }
    ]
  },
  "mekanik-otomat-yapimi": {
    "shortDescription": "Bir kolu çevirdiğinde kamlar ve miller dönerek üstteki figürü kanat çırptırır ya da dans ettirir. Basit mekanik ilkeleri eğlenceli bir hikâyeye dönüştürürsün.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.85,
      "creativity": 0.95,
      "physical_movement": 0.1,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.7,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kalın oluklu mukavva ve 4 mm ahşap çöp şişler",
          "is_mandatory": true,
          "approx_cost": 90,
          "note": "İlk kam ve mil mekanizmaları için karton ve bambu çubuk yeterlidir."
        },
        {
          "item": "Maket bıçağı, delici biz ve hızlı hobi tutkalı",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Düzgün aks delikleri açmak sürtünmeyi azaltır."
        },
        {
          "item": "Hazır lazer kesim ahşap otomat kiti",
          "is_mandatory": false,
          "approx_cost": 650,
          "note": "Kendi tasarımına geçmeden önce dişli ve kam mantığını görmek istersen alabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek kamlı zıplayan karton mekanizması kur",
      "duration_minutes": 20,
      "materials_needed": "Küçük karton kutu, 2 adet çöp şiş, kartondan kesilmiş 2 daire, pipet parçası ve tutkal.",
      "home_alternative": "Evdeki boş bir diş macunu ya da çay kutusunu gövde olarak kullanabilirsin.",
      "steps": [
        "Kutunun iki yan duvarının ortasına yatay mil için delikler aç ve çöp şişi geçir.",
        "Kartondan 4 cm çapında bir daire kes, tam ortasından değil kenarına yakın bir yerden delip yatay mile sabitle.",
        "Kutunun üstüne dikey çubuk için delik aç ve kılavuz olarak 2 cm pipet parçası yapıştır.",
        "İkinci çöp şişin altına 2 cm'lik disk yapıştırıp pipetten geçir, kolu çevirerek yukarı-aşağı hareketi gözlemle."
      ],
      "success_criterion": "Kolu çevirdiğinde dikey çubuk takılmadan ritmik biçimde yükselip alçalıyor.",
      "expected_outcome": "Üzerine kuş, gemi veya karakter takabileceğin çalışan ilk mekanik kutu.",
      "safety_note": "Sivri çöp şiş uçlarını körelt ve delikleri sertçe zorlamadan döndürerek aç."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Eksantrik kam testi",
        "goal": "Dönme hareketini dikey harekete çevir",
        "duration_minutes": 25,
        "activity": "İlk karton kutu üzerinde tek kamlı yükselen çubuk mekanizmasını çalıştır."
      },
      {
        "day": 2,
        "title": "Dönme hareketi ekle",
        "goal": "Takipçi çubuğun kendi ekseninde dönmesini sağla",
        "duration_minutes": 25,
        "activity": "Dikey çubuğun alt diskini merkezden hafifçe kaydırıp kamla sürtündüğünde nasıl döndüğünü test et."
      },
      {
        "day": 3,
        "title": "Salyangoz kam şekli",
        "goal": "Ani düşüş hareketi üret",
        "duration_minutes": 25,
        "activity": "Yuvarlak yerine salyangoz kabuğu formunda bir kam kesip zıplama efektini dene."
      },
      {
        "day": 4,
        "title": "İkili mil düzeni",
        "goal": "İki figürü zıt zamanlı oynat",
        "duration_minutes": 30,
        "activity": "Aynı yatay mile birbirine 180 derece ters iki kam yerleştirip iki çubuğu sırayla hareket ettir."
      },
      {
        "day": 5,
        "title": "Karakter tasarımı",
        "goal": "Mekanizmaya hikâye giydir",
        "duration_minutes": 25,
        "activity": "Karton ve boyayla hareket eden çubukların ucuna dalgada zıplayan tekne veya kanat çırpan kuş yap."
      },
      {
        "day": 6,
        "title": "Sürtünme giderme",
        "goal": "Mekanizmayı tek parmakla döner hâle getir",
        "duration_minutes": 20,
        "activity": "Takılan kenarları zımparala, temas noktalarına kuru mum veya sabun sürerek akıcılığı artır."
      },
      {
        "day": 7,
        "title": "Kutuyu kapat ve sergile",
        "goal": "İlk otomatını tamamla",
        "duration_minutes": 20,
        "activity": "Ön yüzü açık veya boyalı çerçeveyle süsle, çevirme koluna ahşap boncuk takıp videoya al."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kartondan mekanik otomat yapımı",
        "url": "https://www.youtube.com/results?search_query=kartondan+mekanik+otomat+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cardboard automata cam mechanism tutorial",
        "url": "https://www.youtube.com/results?search_query=cardboard+automata+cam+mechanism+tutorial",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "İlk projede aynı anda dört farklı dişli ve manivela bağlamaya çalışmak.",
      "Dikey çubuğu doğrudan ince kartondan geçirip eğilince kilitlenmesine sebep olmak.",
      "Kam temas yüzeylerini zımparalamadan pürüzlü bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "Kolu çevirince mekanizma hep bir yerde kilitleniyor.",
        "solution": "Sorunu bulmak için üst figürü çıkar, yalnızca kam ve takipçiyi çevirerek hangi noktada takıldığını gör."
      },
      {
        "reason": "Ahşap işleme atölyem yok.",
        "solution": "Çift kat oluklu mukavva, pipet ve çöp şişlerle atölyesiz onlarca mekanizma kurabilirsin."
      },
      {
        "reason": "Yeni hareket fikirleri bulmakta zorlanıyorum.",
        "solution": "Mevcut kam şeklini üçgen, elips veya dalga biçiminde değiştirmen bambaşka bir hareket doğurur."
      }
    ]
  },
  "bilye-parkuru-tasarimi": {
    "shortDescription": "Yer çekimini ve eğimleri kullanarak cam bir bilyeyi oluklardan, virajlardan ve küçük asansörlerden geçirirsin. Küçük bir rampa açısını değiştirmek bile parkurun ritmini tamamen yeniler.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.8,
      "creativity": 0.9,
      "physical_movement": 0.15,
      "discovery_curation": 0.3,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Standart cam bilye paketi (20'li)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Aynı ağırlık ve çapta bilyeler testlerin tutarlı olmasını sağlar."
        },
        {
          "item": "Kalın karton, kağıt bant ve rulo borular",
          "is_mandatory": true,
          "approx_cost": 80,
          "note": "Kağıt bant iz bırakmadığı için duvar ve kapı yanlarında da güvenle kullanılır."
        },
        {
          "item": "Ahşap veya modüler bilye parkuru seti",
          "is_mandatory": false,
          "approx_cost": 850,
          "note": "Kendi karton parkurunu kurduktan sonra kalıcı parça istersen düşünebilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç katlı zikzak karton bilye rampası kur",
      "duration_minutes": 15,
      "materials_needed": "Kargo kutusu kapağı veya büyük karton, 3 cm eninde üç karton şerit, kağıt bant, bir cam bilye.",
      "home_alternative": "Cam bilye yoksa nohut, küçük metal somun veya alüminyum folyodan sıkıca yuvarlanmış top ile hemen deneyebilirsin.",
      "steps": [
        "Büyük kartonu duvara ya da sandalye sırtına hafif eğimli yasla.",
        "Üç karton şeridi boylamasına hafifçe V ya da L formunda kıvırarak oluk oluştur.",
        "İlk oluğu üst sol köşeden sağa doğru hafif eğimle kağıt bantla yapıştır.",
        "Diğer iki oluğu ters eğimlerle altına yerleştir ve bilyeyi tepeden bırakıp düşüşünü test et."
      ],
      "success_criterion": "Bilye üç rampayı da dışarı taşmadan ve takılmadan inip en alta ulaşıyor.",
      "expected_outcome": "Üzerine huni ve zil ekleyebileceğin ilk çalışan dikey parkur.",
      "safety_note": "Küçük bilyeleri evdeki küçük çocukların ve evcil hayvanların erişemeyeceği bir kutuda sakla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Üçlü zikzak",
        "goal": "Temel rampa eğimini öğren",
        "duration_minutes": 20,
        "activity": "Büyük bir karton üzerinde 3 basamaklı ilk zikzak inişini kur ve bilye hızını ölç."
      },
      {
        "day": 2,
        "title": "Kâğıt huni ekle",
        "goal": "Dönel hızlanma bölümü kur",
        "duration_minutes": 15,
        "activity": "Kâğıttan geniş bir koni yapıp altını bilye geçecek kadar kes, parkurun ortasına yerleştir."
      },
      {
        "day": 3,
        "title": "Sıçrama rampası",
        "goal": "Boşluktan yakalama ayarla",
        "duration_minutes": 20,
        "activity": "Bilyenin küçük bir boşluktan atlayıp yumuşak mendil kaplı sepete düşeceği açı ayarla."
      },
      {
        "day": 4,
        "title": "Ayırıcı mandal",
        "goal": "İki bilyeyi farklı yollara gönder",
        "duration_minutes": 20,
        "activity": "Kürdan ve kartonla tek yönlü dönen bir kapak yap; ilk bilye sağa, ikincisi sola gitsin."
      },
      {
        "day": 5,
        "title": "Ses basamakları",
        "goal": "Parkura ritim ve ses kat",
        "duration_minutes": 15,
        "activity": "İniş yoluna tahta kaşık, metal kapak veya kalem dizerek bilye geçerken melodi üret."
      },
      {
        "day": 6,
        "title": "Serbest ayaklı kule",
        "goal": "Duvara yaslamadan 3 boyutlu kule kur",
        "duration_minutes": 20,
        "activity": "Tuvalet kağıdı rulolarını sütun yapıp etrafına döner spiral bir karton oluk sar."
      },
      {
        "day": 7,
        "title": "Süre rekoru",
        "goal": "En yavaş inişi tasarla",
        "duration_minutes": 15,
        "activity": "Bilyenin parkuru olabildiğince yavaş ama durmadan tamamlaması için eğimleri incelt ve süreyi ölç."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: kartondan bilye parkuru yapımı",
        "url": "https://www.youtube.com/results?search_query=kartondan+bilye+parkuru+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: cardboard marble run DIY tricks",
        "url": "https://www.youtube.com/results?search_query=cardboard+marble+run+DIY+tricks",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Rampaları çok dik kurup bilyenin bir saniyede biten kontrolsüz hızla fırlamasına yol açmak.",
      "Parçaları kalıcı tutkalla yapıştırıp hata düzeltmeyi zorlaştırmak.",
      "Yüksekten düşen bilyenin alt rampayı eğmesini engelleyecek destek koymamak."
    ],
    "quit_reasons": [
      {
        "reason": "Kurduğum parkur odada çok yer kaplıyor.",
        "solution": "Tek bir büyük buzdolabı veya TV kolisi kapağını dikey pano yapıp işin bitince dolap yanına kaldır."
      },
      {
        "reason": "Bilye sürekli aynı yerde takılıyor.",
        "solution": "Sorunlu yere küçük bir kurşun kalem altına destek koyup eğimi 2 derece artırman hemen çözer."
      },
      {
        "reason": "Her deneme birkaç saniyede bitiyor.",
        "solution": "Amacı hız değil 'en uzun süren iniş' yap; zikzakları ve engelleri yavaşlatma aracı olarak kullan."
      }
    ]
  },
  "zincirleme-duzenekler": {
    "shortDescription": "Domino taşları, kaşıklar, ipler ve kitaplarla sıradan bir işi en dolambaçlı ama en eğlenceli yoldan çözen düzenekler kurarsın. Her tetiklemenin kusursuz çalışıp sonuca ulaştığı an büyük bir keyif verir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.85,
      "creativity": 1,
      "physical_movement": 0.25,
      "discovery_curation": 0.35,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.5
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Evdeki günlük nesneler (kitap, kaşık, ip, rulo, top)",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Bu hobi tamamen etrafındaki eşyalara yeni görevler vermek üzerine kuruludur."
        },
        {
          "item": "Kağıt bant ve makas",
          "is_mandatory": true,
          "approx_cost": 0,
          "note": "Çoğu evde bulunan bant düzenek parçalarını yerinden kaymaktan korur."
        },
        {
          "item": "Ahşap domino veya denge bloğu seti",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "İleride daha uzun hatlar kurmak istersen kitapların yerine geçebilir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 adımlı masa üstü bardak çalma düzeneği",
      "duration_minutes": 15,
      "materials_needed": "5 adet ince kitap veya karton kutu, bir cetvel, küçük bir top, boş metal veya cam bardak ve bir tahta kaşık.",
      "home_alternative": "Tamamı evdeki mevcut mutfak ve çalışma masası eşyalarıyla sıfır masrafla kurulur.",
      "steps": [
        "Masada yan yana 5 kitabı aralarında kitap boyunun yarısı kadar mesafe bırakarak dik diz.",
        "Kitapların başına bir cetvelden hafif eğimli rampa yap ve topu en tepeden test et.",
        "Son kitabın önüne ucu bardağın kenarına uzanacak bir tahta kaşık tahterevalli gibi koy.",
        "Güvenlik boşluğunu kapatıp topu bırak; kitaplar devrilip kaşığa vursun ve kaşık bardağa çın sesi çıkarsın."
      ],
      "success_criterion": "İlk dokunuştan sonra tüm adımlar müdahalesiz ilerliyor ve bardaktan net bir çın sesi geliyor.",
      "expected_outcome": "Evdeki sıradan nesnelerle çalışan ilk Rube Goldberg düzeneğin.",
      "safety_note": "Kırılacak cam veya ağır eşyaları masa kenarından uzak tut ve yüksekten düşecek ağır nesneler kullanma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Dört adımlı tetik",
        "goal": "İlk zincirleme reaksiyonu çalıştır",
        "duration_minutes": 15,
        "activity": "Kitaplar, top ve kaşıkla bardağa dokunan 4 adımlı düzeneği kurup tek denemede çalıştır."
      },
      {
        "day": 2,
        "title": "Tahterevalli mancınık",
        "goal": "Aşağı düşen ağırlıkla yukarı hareket üret",
        "duration_minutes": 15,
        "activity": "Kalemin üzerine koyduğun cetvelin bir ucuna ağırlık düşürüp diğer uçtaki kâğıt topu bardağa fırlat."
      },
      {
        "day": 3,
        "title": "İp ve makara aktarması",
        "goal": "Enerjiyi yüksekten uzağa taşı",
        "duration_minutes": 20,
        "activity": "Sandalye arkasına bağladığın ipten sarkan bir ağırlığın başka bir kapı kolunu veya kutuyu çekmesini sağla."
      },
      {
        "day": 4,
        "title": "Sarkaç vuruşu",
        "goal": "Asılı nesneyle yön değiştir",
        "duration_minutes": 15,
        "activity": "İpe bağlı bir mandal veya silgiyi serbest bırakıp aşağıda bekleyen karton kulesini devir."
      },
      {
        "day": 5,
        "title": "İki katlı masa",
        "goal": "Yerden masaya veya masadan yere in",
        "duration_minutes": 20,
        "activity": "Bir rampa ve ip tetiklemesini birleştirerek yüksekliği değişen iki yüzey arasında geçiş kur."
      },
      {
        "day": 6,
        "title": "Altı adımlı final",
        "goal": "Hafta boyunca öğrendiğin tüm parçaları birleştir",
        "duration_minutes": 20,
        "activity": "Rampa, domino, sarkaç ve ip aktarmasını birleştirip masa lambası düğmesini kapatan veya bayrak açan bir son ekle."
      },
      {
        "day": 7,
        "title": "Tek çekim kaydı",
        "goal": "Başarılı çalışmayı belgele",
        "duration_minutes": 15,
        "activity": "Düzeneği üç kez üst üste hatasız çalıştırana kadar ince ayar yap ve hatasız turu kaydet."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: evde Rube Goldberg düzeneği yapımı",
        "url": "https://www.youtube.com/results?search_query=evde+Rube+Goldberg+d%C3%BCzene%C4%9Fi+yap%C4%B1m%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: simple Rube Goldberg machine household items",
        "url": "https://www.youtube.com/results?search_query=simple+Rube+Goldberg+machine+household+items",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Çok hassas ve dengesiz nesneler seçip odadaki hava akımıyla bile yıkılmasına neden olmak.",
      "Baştan sona aynı anda kurup her hatada tüm hattı yeniden dizmek.",
      "Kaygan zeminde topların veya kitapların yana kaymasını bantla önlememek."
    ],
    "quit_reasons": [
      {
        "reason": "Her seferinde son adımda takılıyor ve baştan dizmek yoruyor.",
        "solution": "Aşamaları 3'er adımlık bölümlere ayır, sadece aradaki tek bir tetikleyiciyi kaldırarak test et."
      },
      {
        "reason": "Evi dağıttığım için ailemden tepki alıyorum.",
        "solution": "Tüm düzeneği tek bir çalışma masası veya büyük bir tepsi sınırında kurmayı dene."
      },
      {
        "reason": "Yeterli domino taşım yok.",
        "solution": "Domino yerine kalın kapaklı kitaplar, kaset kutuları, mandallar veya boş ilaç kutuları harika çalışır."
      }
    ]
  },
  "lego-ile-ozgun-tasarim": {
    "shortDescription": "Kutudan çıkan kılavuzu bir kenara bırakıp kendi parçalarınla özgün binalar, yaratıklar veya mekanik araçlar tasarlarsın. Sınırlı sayıdaki tuğlayla çözüm aramak yaratıcılığını keskinleştirir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 1,
      "mental_focus": 0.75,
      "creativity": 1,
      "physical_movement": 0.05,
      "discovery_curation": 0.5,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "LEGO Classic orta boy yaratıcı yapım kutusu",
          "is_mandatory": true,
          "approx_cost": 1350,
          "note": "Temel tuğlalar, pencereler ve tekerleklerle ilk özgün modelleri kurmaya yeter."
        },
        {
          "item": "Parça ayırıcı (brick separator)",
          "is_mandatory": false,
          "approx_cost": 120,
          "note": "İnce plakaları tırnağını zorlamadan ayırmak için çok kullanışlıdır."
        },
        {
          "item": "Bölmeli şeffaf parça düzenleme kutusu",
          "is_mandatory": false,
          "approx_cost": 240,
          "note": "Küçük parçaları türe göre ayırmak tasarım hızını ikiye katlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Sadece 20 parçayla masa üstü mikro robot yap",
      "duration_minutes": 15,
      "materials_needed": "Karışık 20 adet tuğla, plaka ve eğimli parça.",
      "home_alternative": "Evde eski bir kutu veya çocuğundan kalma karışık yapı blokları varsa tek kuruş harcamadan aynı 20 parça kuralıyla başlayabilirsin.",
      "steps": [
        "Gözünle seçmeden eline gelen 20 farklı LEGO parçasını masaya ayır.",
        "En büyük iki parçayı gövde ve ayak tabanı olarak belirle.",
        "Eğimli veya yuvarlak parçaları kafa, anten ya da kol eklemi gibi kullan.",
        "Kalan son 3 parçayı sırt çantası veya detay dokusu olarak ekle ve ayakta durmasını sağla."
      ],
      "success_criterion": "Seçtiğin 20 parçanın tamamı kullanılmış ve robot desteksiz ayakta duruyor.",
      "expected_outcome": "Kılavuzsuz kurduğun ilk özgün karakter (MOC).",
      "safety_note": "Küçük parçaları yerdeki halıda bırakma; çalışmayı bitirince tepsiye topla."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "20 parça meydan okuması",
        "goal": "Kılavuzsuz ilk modeli üret",
        "duration_minutes": 20,
        "activity": "Rastgele seçtiğin 20 parçayla ayakta duran bir mikro robot veya uzay aracı kur."
      },
      {
        "day": 2,
        "title": "Tek renk egzersizi",
        "goal": "Form ve gölgeye odaklan",
        "duration_minutes": 25,
        "activity": "Yalnızca tek bir renk grubundaki parçaları kullanarak küçük bir hayvan figürü oluştur."
      },
      {
        "day": 3,
        "title": "Duvar ve doku",
        "goal": "Tuğla kaydırma ve girinti tekniğini dene",
        "duration_minutes": 25,
        "activity": "Düz bir duvar yerine tuğlaları yarım birim geri çekip çıkararak taş dokulu eski bir kapı yap."
      },
      {
        "day": 4,
        "title": "Yana bakan çıkıntılar",
        "goal": "Yön değiştiren montaj (SNOT) öğren",
        "duration_minutes": 25,
        "activity": "Yanında düğme olan parçalarla düz plakaları dikey yerleştirip sade bir masa saati veya sokak tabelası yap."
      },
      {
        "day": 5,
        "title": "Mikro ölçek sahne",
        "goal": "Küçük alanda büyük ölçek hissi ver",
        "duration_minutes": 30,
        "activity": "8x8 taban üzerine 3 minyatür ev ve 2 ağaçtan oluşan kuş bakışı bir mahalle kur."
      },
      {
        "day": 6,
        "title": "Fonksiyonel parça",
        "goal": "Açılan veya dönen parça ekle",
        "duration_minutes": 25,
        "activity": "Menteşe ya da aks kullanarak kapısı açılan bir garaj veya döner vinç kolu tasarla."
      },
      {
        "day": 7,
        "title": "Haftanın sergisi",
        "goal": "En beğendiğin fikri geliştir",
        "duration_minutes": 25,
        "activity": "Hafta içi kurduğun bir fikri seçip detaylarını cilala, fotoğrafla ve parçaları ayırarak yeni haftaya yer aç."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: lego özgün tasarım moc teknikleri",
        "url": "https://www.youtube.com/results?search_query=lego+%C3%B6zg%C3%BCn+tasar%C4%B1m+moc+teknikleri",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: lego building techniques SNOT beginners",
        "url": "https://www.youtube.com/results?search_query=lego+building+techniques+SNOT+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Parçaları renge göre ayırıp aradığın küçük gri parçayı bulamamak (türe göre ayırmak çok daha hızlıdır).",
      "İlk tasarımda devasa boyutlara çıkıp yarım yolda parça yetmezliği yaşamak.",
      "Tuğlaları kilitlemeden üst üste dizip modelin elde dağılmasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Elimdeki setin parçaları çok kısıtlı hissediyorum.",
        "solution": "Mikro ölçekte (8x8 veya 16x16 taban) çalış; az parçayla şaşırtıcı derecede detaylı sahneler çıkar."
      },
      {
        "reason": "Aklımdaki şekli tuğlalara dökemiyorum.",
        "solution": "Modeli tamamen parçalamadan yalnızca gözüne batmayan en zayıf köşeyi söküp yeniden kurarak ilerle."
      },
      {
        "reason": "Parçaları aramak yapmaktan uzun sürüyor.",
        "solution": "Tuğlalar, plakalar ve küçük detaylar için 3 ayrı küçük kâse bile arama süreni yarıya indirir."
      }
    ]
  },
  "ucurtma-yapimi-ve-ucurma": {
    "shortDescription": "İki hafif çıta, gergin bir yelken ve doğru terazi ipiyle gökyüzüne kendi elinden çıkan bir kanadı salarsın. Rüzgârın ipi çekişini avucunda hissettiğin an tüm yorgunluğun dağılır.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.65,
      "creativity": 0.8,
      "physical_movement": 0.65,
      "discovery_curation": 0.25,
      "digital_making": 0,
      "relaxation": 0.85,
      "social_connection": 0.55
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Hafif ahşap çıta veya bambu çubuklar",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Eşit ağırlık ve esneklik için düğümsüz düz çıta seç."
        },
        {
          "item": "Sağlam naylon veya yırtılmaz kâğıt yelken",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "Büyük boy kalın çöp poşeti de hafif ve suya dayanıklı başlangıç yelkeni olur."
        },
        {
          "item": "Makara sarılı sağlam uçurtma ipi (50–100 m)",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Ellerini kesmemesi için biraz kalın örgü ip ve tutma makarası tercih et."
        },
        {
          "item": "Kuyruk için hafif kurdele veya kumaş şerit",
          "is_mandatory": false,
          "approx_cost": 50,
          "note": "Eski bir tişörtü veya naylon poşeti şeritler hâlinde keserek hazırlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Çıtasız kâğıt sled mini uçurtmayı 15 dakikada uçur",
      "duration_minutes": 15,
      "materials_needed": "1 adet A4 veya A3 kâğıt, makas, şeffaf bant, iki pipet ve ince dikiş/uçurtma ipi.",
      "home_alternative": "Tamamı evdeki kâğıt, bant ve iple masrafsız hazırlanır.",
      "steps": [
        "Kâğıdı uzun kenarından ortadan ikiye katla ve katlı kenardan üst dış köşeye doğru bir kızak kanat profili çizip kes.",
        "İki yan kanat katlanma hattına destek için birer pipet ya da ince kâğıt şerit bantla.",
        "İki yan çıkıntı köşesine bantla güçlendirip delik aç, ikisine eşit uzunlukta V şeklinde terazi ipi bağla.",
        "Terazi ipinin tam ortasına ana ipi düğümle ve hafif rüzgârlı bir parkta sırtını rüzgâra verip ipi sal."
      ],
      "success_criterion": "Kâğıt uçurtma koşmana gerek kalmadan hafif esintide ipin ucunda dengeli süzülüyor.",
      "expected_outcome": "Rüzgârı hemen yakalayan, cebine sığan ilk uçurtman.",
      "safety_note": "Elektrik hatlarından, ağaçlardan ve yollardan uzak geniş açık alan seç; fırtınalı veya şimşekli havada uçurma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kâğıt sled uçurtma",
        "goal": "Çıtasız tasarımla rüzgâr hissini yakala",
        "duration_minutes": 20,
        "activity": "Mini kâğıt sled uçurtmayı kesip bantla, parkta hafif esintide uçuş dengesini test et."
      },
      {
        "day": 2,
        "title": "Çıtalı elmas iskelet",
        "goal": "Klasik haç iskeleti dengeli kur",
        "duration_minutes": 20,
        "activity": "İki çıtayı dik açıyla ve üstten üçte bir oranında iple çapraz bağlayıp iki yanının ağırlığını eşitle."
      },
      {
        "day": 3,
        "title": "Yelken kesimi",
        "goal": "Gergin ve hafif yelken hazırla",
        "duration_minutes": 20,
        "activity": "İskeletin etrafına çerçeve ipi geçir, poşet ya da hafif naylonu pay bırakarak kesip katlayarak bantla."
      },
      {
        "day": 4,
        "title": "Terazi ipi ve kuyruk",
        "goal": "Uçuş açısı ve dengeyi ayarla",
        "duration_minutes": 15,
        "activity": "Üst ve alt düğümleri içeren terazi ipini kur, gövde boyunun en az üç katı uzunlukta hafif bir kuyruk bağla."
      },
      {
        "day": 5,
        "title": "İlk saha uçuşu",
        "goal": "Çıtalı uçurtmayı gökyüzüne çıkar",
        "duration_minutes": 20,
        "activity": "Rüzgâra sırtını dönüp ipi kısa mesafeden sal, uçurtma yükselirken kuyruk ve terazi ayarı yap."
      },
      {
        "day": 6,
        "title": "İnce ayar günü",
        "goal": "Salınımı gider ve yüksekliğe çık",
        "duration_minutes": 15,
        "activity": "Yalpalama varsa kuyruğa ek şerit bağla, rüzgâr sertse terazi düğümünü yarım santim yukarı kaydır."
      },
      {
        "day": 7,
        "title": "Keyif uçuşu",
        "goal": "Rüzgârı okuyarak uzun süre havada tut",
        "duration_minutes": 20,
        "activity": "İpi tam açıp uçurtmayı rüzgâr akımına oturt, makarayı sabit tutup gökyüzündeki dengesini izle."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: el yapımı çıtalı uçurtma ve terazi ayarı",
        "url": "https://www.youtube.com/results?search_query=el+yap%C4%B1m%C4%B1+%C3%A7%C4%B1tal%C4%B1+u%C3%A7urtma+ve+terazi+ayar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: how to make a diamond kite and tie bridle",
        "url": "https://www.youtube.com/results?search_query=how+to+make+a+diamond+kite+and+tie+bridle",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Terazi ipi bağlamadan ana ipi tek noktadan bağlayıp uçurtmanın takla atmasına neden olmak.",
      "İskelet çıtalarını çok ağır seçip uçurtmanın havalanmasını imkânsız kılmak.",
      "Rüzgâr yokken sürekli koşarak uçurmaya çalışmak (koşarken uçan uçurtma durunca düşer)."
    ],
    "quit_reasons": [
      {
        "reason": "Her yaptığımda fırıldak gibi dönüp yere düşüyor.",
        "solution": "Kuyruk uzunluğunu iki katına çıkar ve yatay çıtanın tam ortasından bağlı olup olmadığını kontrol et."
      },
      {
        "reason": "Yaşadığım yerde rüzgâr çok düzensiz.",
        "solution": "Bina araları yerine tepe üstü, sahil veya geniş park kenarlarını günün öğleden sonra saatlerinde dene."
      },
      {
        "reason": "Uçurtma ağaçlara veya tellere takılıyor.",
        "solution": "Önce kısa 15 metrelik iple tamamen açık çim alanda ustalaş, ipi sonra uzat."
      }
    ]
  },
  "model-planor": {
    "shortDescription": "Motorsuz ve pilsiz, yalnızca hafif balsa ahşabın kaldırma kuvvetiyle havada süzülen zarif bir kanat inşa edersin. Burun ağırlığındaki minik bir dokunuşun uçuş mesafesini nasıl uzattığını görmek şaşırtıcıdır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.75,
      "physical_movement": 0.45,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.75,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Balsa ahşap serbest uçuş planör kiti",
          "is_mandatory": true,
          "approx_cost": 550,
          "note": "Başlangıçta motor ve radyo kontrolsüz basit elden atış (chuck glider) kiti seç."
        },
        {
          "item": "Hızlı balsa tutkalı ve ince zımpara takozu",
          "is_mandatory": true,
          "approx_cost": 170,
          "note": "Kanat hücum kenarını yuvarlamak süzülme mesafesini belirgin artırır."
        },
        {
          "item": "Burun ayarı için oyun hamuru",
          "is_mandatory": false,
          "approx_cost": 40,
          "note": "Ağırlık merkezini kolayca öne ya da arkaya kaydırmak için kullanılır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Ağırlık merkezi dengeli ilk süzülme testini yap",
      "duration_minutes": 15,
      "materials_needed": "Hazır basit balsa planör veya kalın karton kanatlı kâğıt-balsa gövde, ataş veya küçük hamur parçası.",
      "home_alternative": "Kit gelene kadar eski bir pizza kutusu kartonundan 25 cm kanatlı bir el planörü kesip burun ucuna ataş takarak süzülme fiziğini test edebilirsin.",
      "steps": [
        "Kanat ve kuyruğun gövdeye tam dik ve ortalanmış oturduğunu kontrol et.",
        "İşaret parmaklarını kanadın hücum kenarından üçte bir geriye koyup planörü dengele.",
        "Burun hafifçe aşağı eğilene kadar uca küçük bir oyun hamuru ya da ataş ekle.",
        "Açık çim alanda rüzgâra karşı yüzünü dön, planörü omuz hizasından yere paralel şekilde nazikçe ileri it."
      ],
      "success_criterion": "Planör dalgalanmadan düz bir hat çizerek 8–10 metre yumuşak iniş yapıyor.",
      "expected_outcome": "Ağırlık merkezi ayarıyla havada asılı kalan ilk model planörün.",
      "safety_note": "Çevredekilerin yüz hizasına doğru atış yapma ve ince balsa tozunu zımparalarken maske veya açık hava tercih et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Karton süzülme testi",
        "goal": "Ağırlık merkezi mantığını kavra",
        "duration_minutes": 20,
        "activity": "Karton veya köpük tabaktan minik bir test planörü kesip ataş ağırlığıyla burun dengesini test et."
      },
      {
        "day": 2,
        "title": "Balsa kanat zımparası",
        "goal": "Kanada aerodinamik profil ver",
        "duration_minutes": 30,
        "activity": "Balsa kitin kanat ön kenarını yuvarlatıp arka kenarını incelterek airfoil biçimi çıkar."
      },
      {
        "day": 3,
        "title": "Kanat açısı ve gövde",
        "goal": "Denge sağlayan V açısını kur",
        "duration_minutes": 25,
        "activity": "Kanat uçlarını eşit dihedral açısıyla tutkallayıp düz masa üzerinde kurut."
      },
      {
        "day": 4,
        "title": "Kuyruk montajı",
        "goal": "Yatay ve dikey dengeyi hizala",
        "duration_minutes": 25,
        "activity": "Kuyruk takımlarını gövdeye tam 90 dereceyle sabitle ve kanatla paralelliğini gözden geçir."
      },
      {
        "day": 5,
        "title": "Sakin hava trim testi",
        "goal": "İlk saha süzülüşünü ayarla",
        "duration_minutes": 25,
        "activity": "Rüzgârın durgun olduğu sabah ya da akşam saatinde çim alanda kısa itişlerle ağırlık ayarı yap."
      },
      {
        "day": 6,
        "title": "Kuyruk dümeni ayarı",
        "goal": "Düz gidiş veya geniş daire seç",
        "duration_minutes": 25,
        "activity": "Dikey kuyruğu hafifçe nefes buharıyla bükerek planörün geniş, zarif bir yay çizip geri dönmesini ayarla."
      },
      {
        "day": 7,
        "title": "Mancınık veya tam atış",
        "goal": "En uzun uçuş süreni kaydet",
        "duration_minutes": 25,
        "activity": "Hafif bir başlangıç hızıyla süzülüş süresini kronometreyle ölç ve başarılı uçuş notlarını yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: balsa model planör yapımı ve ağırlık merkezi",
        "url": "https://www.youtube.com/results?search_query=balsa+model+plan%C3%B6r+yap%C4%B1m%C4%B1+ve+a%C4%9F%C4%B1rl%C4%B1k+merkezi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: balsa wood glider trimming center of gravity",
        "url": "https://www.youtube.com/results?search_query=balsa+wood+glider+trimming+center+of+gravity",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Planörü mızrak gibi gökyüzüne dik fırlatıp hızla düşüp burnunu kırmasına neden olmak.",
      "Kanatları zımparalamadan düz tahta gibi bırakmak.",
      "Ağırlık merkezini kontrol etmeden saha testine çıkmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk birkaç atışta kanat kırılıyor.",
        "solution": "Kırılan yeri ahşap tutkalı ve ince bir kâğıt şeritle sararak kolayca onar ve ilk denemeleri yüksek çimde yap."
      },
      {
        "reason": "Açık arazi bulmakta zorlanıyorum.",
        "solution": "Küçük 30 cm kanat açıklıklı mikro balsa planörler basketbol sahası veya küçük parklarda bile rahatça süzülür."
      },
      {
        "reason": "Rüzgâr yüzünden uçuşu ayarlayamıyorum.",
        "solution": "Trim ayarlarını kapalı bir spor salonunda ya da rüzgârın düştüğü gün batımı saatinde yap."
      }
    ]
  },
  "uzaktan-kumandali-otomobil": {
    "shortDescription": "Sürüş reflekslerinle mekanik bakımı birleştiren hızlı bir hobi alanı kurarsın. Viraj çizgisini yakalayıp sürüş sonrası temizlik ve ayar yaptığında aracının karakterini avucunun içi gibi tanırsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.65,
      "mental_focus": 0.8,
      "creativity": 0.55,
      "physical_movement": 0.35,
      "discovery_curation": 0.6,
      "digital_making": 0,
      "relaxation": 0.55,
      "social_connection": 0.6
    },
    "budget_fix": {
      "monthly_recurring_min": 150,
      "starter_kit": [
        {
          "item": "1/16 veya 1/14 ölçek hobi RC araç (pil ve kumanda dahil)",
          "is_mandatory": true,
          "approx_cost": 3600,
          "note": "Yedek parçası kolay bulunan oransal gaz ve direksiyonlu bir giriş modeli seç."
        },
        {
          "item": "İnce allen anahtar ve yıldız tornavida seti",
          "is_mandatory": true,
          "approx_cost": 250,
          "note": "Sürüş sonrası gevşeyen vidaları sıkmak için gereklidir."
        },
        {
          "item": "Yedek batarya ve yanmaz LiPo şarj torbası",
          "is_mandatory": false,
          "approx_cost": 750,
          "note": "Sürüş süresini iki katına çıkarır ve şarj güvenliği sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İki kupa arasında pürüzsüz 8 çizme ve fren testi",
      "duration_minutes": 15,
      "materials_needed": "RC araç, kumanda, dolu batarya ve parkur işareti olarak 2 adet plastik bardak veya su şişesi.",
      "home_alternative": "Henüz hobi RC aracın yoksa evde basit bir oyuncak araçla veya yerde iki işaret arasında yürüttüğün hatla viraj öncesi yavaşlama çizgisini çalışabilirsin.",
      "steps": [
        "Önce kumandayı aç, ardından aracın anahtarını çevir ve düz gidiş trim ayarını kontrol et.",
        "İki şişeyi düz zeminde aralarında yaklaşık 3 metre mesafe olacak şekilde yerleştir.",
        "Hız sınırlamayı ortaya getirip şişelerin etrafında kaydırmadan akıcı bir 8 çiz.",
        "Düzlükte hızlanıp virajdan önce gazı bırakarak yumuşak frenleme mesafeni ölç."
      ],
      "success_criterion": "Şişelere değmeden ve patinaj çekmeden art arda üç tam 8 çizdin.",
      "expected_outcome": "Hassas direksiyon ve oransal gaz kontrolüne ilk ısınma.",
      "safety_note": "Araç bataryasını gözetimsiz şarjda bırakma, su sıçramalarından sonra fişi hemen çıkar ve yayaların arasında yüksek hız yapma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Trim ve ilk 8 turu",
        "goal": "Düz gidiş ve yumuşak gaz kontrolü kazan",
        "duration_minutes": 25,
        "activity": "Hızı %50'de tutarak direksiyon trimini sıfırla ve iki işaret arasında 8 çizme çalış."
      },
      {
        "day": 2,
        "title": "Sürüş sonrası temizlik",
        "goal": "İlk mekanik kontrol alışkanlığını kur",
        "duration_minutes": 20,
        "activity": "Kepini çıkar, tekerlek çevresindeki toz ve otları fırçayla temizleyip bijonları kontrol et."
      },
      {
        "day": 3,
        "title": "Ters açı kontrolü",
        "goal": "Araç sana doğru gelirken yönü şaşırma",
        "duration_minutes": 25,
        "activity": "Aracı kendinden uzağa ve kendine doğru sürerek zıt direksiyon refleksini çalıştır."
      },
      {
        "day": 4,
        "title": "Viraj çizgisi parkuru",
        "goal": "Dış-iç-dış dönüş çizgisini uygula",
        "duration_minutes": 25,
        "activity": "4 işaretle küçük bir oval pist kur ve her turu aynı çizgiden pürüzsüz dönmeye çalış."
      },
      {
        "day": 5,
        "title": "Süspansiyon ve şasi bakımı",
        "goal": "Amortisörleri ve vidaları tanı",
        "duration_minutes": 25,
        "activity": "Amortisör yay gerginliğini incele, tüm şasi vidalarının sıkılığını tornavidayla kontrol et."
      },
      {
        "day": 6,
        "title": "Zemin değiştir",
        "goal": "Asfalt ve toprak farkını hisset",
        "duration_minutes": 25,
        "activity": "Kısa çim veya sıkıştırılmış toprak alanda aracın kayma karakterini ve fren mesafesini test et."
      },
      {
        "day": 7,
        "title": "Zamanlı 5 tur",
        "goal": "Hatasız istikrar yakala",
        "duration_minutes": 25,
        "activity": "Kurduğun küçük pistte çarpmadan 5 tur atıp süreyi ölç, sürüş sonunda bataryayı saklama moduna al."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: yeni başlayanlar için rc araba bakımı ve sürüş",
        "url": "https://www.youtube.com/results?search_query=yeni+ba%C5%9Flayanlar+i%C3%A7in+rc+araba+bak%C4%B1m%C4%B1+ve+s%C3%BCr%C3%BC%C5%9F",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: beginner RC car maintenance and driving tips",
        "url": "https://www.youtube.com/results?search_query=beginner+RC+car+maintenance+and+driving+tips",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Oyuncak sınıfı parça bulunmayan modelleri alıp ilk kırılmada tamir edememek.",
      "LiPo/Li-ion bataryayı tamamen bitmiş veya tam dolu hâlde haftalarca saklamak.",
      "Önce aracın şalterini açıp kumanda sinyali olmadan ani fırlama riski yaratmak."
    ],
    "quit_reasons": [
      {
        "reason": "Her çarpışmada yeni parça masrafı çıkıyor.",
        "solution": "Açık otopark veya geniş toprak alanda sür ve ilk aylarda hız sınırını %60'ta tut."
      },
      {
        "reason": "Batarya 15 dakikada bitiyor.",
        "solution": "15 dakikalık sürüşten sonra 10 dakika soğuma molası zaten motor ömrünü korur; ek bir yedek pil süreyi rahatça uzatır."
      },
      {
        "reason": "Söktüğüm parçayı geri takarken vida yerlerini karıştırıyorum.",
        "solution": "Söktüğün her vidanın üzerine telefonunla fotoğraf çek ve vidaları mıknatıslı bir kâseye koy."
      }
    ]
  },
  "model-roket-simulasyonu": {
    "shortDescription": "Ölçekli bir roket gövdesi ve kanatçıkları tasarlayıp ağırlık merkezi, aerodinamik denge ve paraşüt açılma davranışını güvenli masa üstü testleriyle simüle edersin. Gerçek ateşleme gerektirmeden roket mühendisliğinin temel fiziğini çözersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.95,
      "creativity": 0.8,
      "physical_movement": 0.2,
      "discovery_curation": 0.55,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 0,
      "starter_kit": [
        {
          "item": "Kalın karton rulo, ince mukavva ve balsa kanatçık şeridi",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Ölçekli gövde ve kanatçık geometrisi kurmak için kullanılır."
        },
        {
          "item": "Maket bıçağı, metal cetvel, iletki ve yapıştırıcı",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Kanatçıkların 120 derece simetriyle takılmasını sağlar."
        },
        {
          "item": "Hafif poşet ve pamuk ip (kurtarma paraşütü testi için)",
          "is_mandatory": true,
          "approx_cost": 60,
          "note": "İniş hızı ve paraşüt açılma simülasyonu için idealdir."
        },
        {
          "item": "Gram hassasiyetli dijital mutfak terazisi",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Ağırlık merkezi (CG) ve basınç merkezi (CP) hesabını hassaslaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "İple savurma (swing test) aerodinamik denge kontrolü",
      "duration_minutes": 15,
      "materials_needed": "Kâğıt rulo gövde, 3 adet karton üçgen kanatçık, kâğıttan burun konisi, bant, oyun hamuru ve 1.5 m ip.",
      "home_alternative": "Evdeki boş kâğıt havlu rulosu, karton ve ip ile başka hiçbir ekipmana ihtiyaç duymadan uygulanır.",
      "steps": [
        "Rulo ucuna kâğıttan sivri bir burun konisi yapıştır ve alt ucuna eşit aralıklı 3 karton kanatçık bantla.",
        "Modeli parmağının üzerinde yatay dengede tutup ağırlık merkezini (CG) kalemle işaretle.",
        "İpi tam bu ağırlık merkezi noktasına kaymayacak şekilde gevşek bir ilmekle bağla.",
        "Geniş bir alanda ipi başının üzerinde değil yanında dairesel çevirerek roketin burnunun öne dönük uçup uçmadığını izle."
      ],
      "success_criterion": "Model savrulurken yana yatmadan burnunu daima gidiş yönüne çevirip sabit kalıyor.",
      "expected_outcome": "Kararlı aerodinamik dengeye sahip ilk ölçek roket gövden.",
      "safety_note": "Savurma testini çevrede eşya ve insan olmayan açık alanda yap ve asla yakıcı ya da patlayıcı maddeyle deney yapma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Denge ve savurma testi",
        "goal": "CG ve CP ilişkisini gözle gör",
        "duration_minutes": 25,
        "activity": "İlk karton roketi kur, ağırlık merkezini işaretle ve iple savurma testinde burun ağırlığını ayarla."
      },
      {
        "day": 2,
        "title": "Kanatçık kesimi ve simetri",
        "goal": "120 derece eşit kanatçık yerleşimi yap",
        "duration_minutes": 25,
        "activity": "Kâğıt şerit şablonuyla gövdeyi üçe böl ve yamulmayan keskin kenarlı kanatçıklar monte et."
      },
      {
        "day": 3,
        "title": "Burun konisi formları",
        "goal": "Farklı burun geometrileri üret",
        "duration_minutes": 25,
        "activity": "Konik ve parabolik iki farklı kâğıt burun konisi hazırlayıp ağırlık farklarını kıyasla."
      },
      {
        "day": 4,
        "title": "Kurtarma paraşütü yapımı",
        "goal": "Altıgen paraşüt ve eşit askı ipleri kur",
        "duration_minutes": 25,
        "activity": "Hafif poşetten 30 cm çapında altıgen paraşüt kesip köşelerine altı eşit ip bağla."
      },
      {
        "day": 5,
        "title": "Düşüş hızı ölçümü",
        "goal": "İniş simülasyonu yap",
        "duration_minutes": 25,
        "activity": "Paraşütü model ağırlığına bağla, merdiven boşluğundan veya yüksekten bırakıp kronometreyle iniş hızını hesapla."
      },
      {
        "day": 6,
        "title": "Burun ağırlığı hassas ayarı",
        "goal": "Stabilite payını kalibrasyonla ölç",
        "duration_minutes": 20,
        "activity": "Gövde çapının en az bir katı kadar denge payı kalacak şekilde ağırlık merkezini milimetrik ayarla."
      },
      {
        "day": 7,
        "title": "Taslak uçuş dosyası",
        "goal": "Tüm ölçümleri mühendislik kartında topla",
        "duration_minutes": 25,
        "activity": "Boy, kütle, ağırlık merkezi, paraşüt çapı ve düşüş hızını tek bir veri kartına yaz."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: model roket ağırlık merkezi basınç merkezi",
        "url": "https://www.youtube.com/results?search_query=model+roket+a%C4%9F%C4%B1rl%C4%B1k+merkezi+bas%C4%B1n%C3%A7+merkezi",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: model rocket swing test center of pressure",
        "url": "https://www.youtube.com/results?search_query=model+rocket+swing+test+center+of+pressure",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Kanatçıkları fazla küçük kesip basınç merkezini ağırlık merkezinin önüne kaydırmak.",
      "Paraşüt iplerini farklı uzunluklarda kesip inişte tek tarafa devrilmeye yol açmak.",
      "Ev ortamında kontrolsüz kimyasal ya da basınçlı deneylere kalkışmak."
    ],
    "quit_reasons": [
      {
        "reason": "Gerçek roket motoru olmadan sıkıcı olacağını sanıyorum.",
        "solution": "Kanatçık geometrisi, paraşüt açılma mekanizması ve basınçlı hava/su ya da iple denge testleri başlı başına derin bir tasarım alanıdır."
      },
      {
        "reason": "Fizik formülleri gözümü korkutuyor.",
        "solution": "Formüllere girmeden doğrudan parmak dengesi (CG) ve iple savurma testiyle tüm aerodinamik dengeyi gözünle doğrulayabilirsin."
      },
      {
        "reason": "Gövde ve kanatçıklar yamuk yapışıyor.",
        "solution": "Kartondan dik açılı bir V-oluk kılavuz yapıp her kanatçığı onun içinde sabitle."
      }
    ]
  },
  "bisiklet-bakim-ve-restorasyonu": {
    "shortDescription": "Paslı bir zinciri parlatıp vites tellerini milimetrik ayarladığında eski veya bakımsız bir bisiklet yeniden yağ gibi akmaya başlar. Kendi bisikletinin tamircisi olmak hem özgürlük hem de somut bir mekanik tatmin verir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.45,
      "physical_movement": 0.55,
      "discovery_curation": 0.4,
      "digital_making": 0,
      "relaxation": 0.65,
      "social_connection": 0.25
    },
    "budget_fix": {
      "monthly_recurring_min": 100,
      "starter_kit": [
        {
          "item": "4-5-6 mm allen anahtar takımı ve yama seti",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Bisikletteki civataların neredeyse tamamını bu üç ölçü söker."
        },
        {
          "item": "Bisiklet zincir yağı ve yağ sökücü sprey",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Motor yağı veya WD-40 yerine gerçek bisiklet zincir yağı kullan."
        },
        {
          "item": "Plastik lastik levyesi ve basınç göstergeli pompa",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "İç lastik yamarken janta zarar vermemek için plastik levye şarttır."
        },
        {
          "item": "Zincir aşınma ölçer ve tamir sehpası",
          "is_mandatory": false,
          "approx_cost": 1200,
          "note": "Başlangıçta bisikleti sele ve gidon üstüne ters çevirerek veya asarak da çalışabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Zincir temizliği ve sessiz aktarma ayarı",
      "duration_minutes": 20,
      "materials_needed": "Bisiklet, iki eski pamuklu bez, eski diş fırçası, yağ sökücü (veya bulaşık deterjanlı su) ve zincir yağı.",
      "home_alternative": "Bisikletin evde yoksa aynakol-zincir kontrolü yerine tek bir düz fren veya vites kablosu ya da eski bir pedalı temizleyip gresleme pratiği yapabilirsin.",
      "steps": [
        "Bisikleti güvenli bir duvara yasla veya sele-gidon üstüne ters çevirip altına karton ser.",
        "Bez ve diş fırçasıyla zincirdeki ve arka aktarıcı makaralarındaki siyah kiri temizle, kurula.",
        "Pedalı geriye çevirirken her zincir baklasına tam bir damla zincir yağı damlat.",
        "Beş dakika bekledikten sonra kuru bir bezle zinciri kavrayıp dış yüzeydeki fazla yağı tamamen sil."
      ],
      "success_criterion": "Pedalı çevirdiğinde gıcırtı kesilmiş ve zincire parmağını değdirdiğinde bulaşan kalın çamur kalmamış.",
      "expected_outcome": "Daha hafif dönen, sessiz ve temiz bir aktarma sistemi.",
      "safety_note": "Disk frenli bisikletlerde disk rotoruna ve balatalara asla yağ bulaştırma; ellerini yağlıyken frene dokunma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Zincir ve makara temizliği",
        "goal": "Sessiz çalışan aktarma elde et",
        "duration_minutes": 25,
        "activity": "Zinciri ve aktarıcı makaralarını fırçayla temizle, tek damla yöntemiyle yağlayıp dışını kurula."
      },
      {
        "day": 2,
        "title": "Güvenlik ve vida kontrolü",
        "goal": "M-check ile tüm bisikleti tara",
        "duration_minutes": 20,
        "activity": "Ön tekerden başlayıp gidon, sele, orta göbek ve arka tekere uzanan M harfi sırasıyla gevşek civata ve lastik basıncını kontrol et."
      },
      {
        "day": 3,
        "title": "İç lastik sökme provası",
        "goal": "Yolda kalma korkusunu yen",
        "duration_minutes": 30,
        "activity": "Evde rahat ortamda arka değil ön tekeri sök, levye ile lastiği açıp çıkar ve sibobu düzgün oturtarak geri tak."
      },
      {
        "day": 4,
        "title": "Fren pabuç hizalaması",
        "goal": "Sürtme sesini kes",
        "duration_minutes": 25,
        "activity": "Fren pabuçlarının janta veya kalipere eşit mesafede bastığını kontrol et ve gergi vidasını ince ayarla."
      },
      {
        "day": 5,
        "title": "Arka vites ince ayarı",
        "goal": "Tıkırtısız vites geçişi yakala",
        "duration_minutes": 30,
        "activity": "Kablo gerginlik ayar vidasını (barrel adjuster) çeyrek turlarla çevirerek her dişliye tek tıkta geçiş sağla."
      },
      {
        "day": 6,
        "title": "Kadro parlatma ve pas",
        "goal": "Görsel restorasyon dokunuşu yap",
        "duration_minutes": 25,
        "activity": "Kadro üzerindeki inatçı lekeleri ve yüzeysel civata paslarını ince tel veya limonlu bezle temizle, kadroyu sil."
      },
      {
        "day": 7,
        "title": "Test sürüşü ve not",
        "goal": "Bakım sonucunu yolda doğrula",
        "duration_minutes": 25,
        "activity": "Kısa bir sürüş yapıp vites, fren ve sele yüksekliğini test et; değişmesi gereken aşınmış parçaları listele."
      }
    ],
    "learning_resources": [
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: bisiklet zincir temizliği ve vites ayarı",
        "url": "https://www.youtube.com/results?search_query=bisiklet+zincir+temizli%C4%9Fi+ve+vites+ayar%C4%B1",
        "language": "TR",
        "is_search": true,
        "verified": true
      },
      {
        "type": "youtube_search",
        "title": "YouTube'da ara: basic bicycle maintenance tune up beginners",
        "url": "https://www.youtube.com/results?search_query=basic+bicycle+maintenance+tune+up+beginners",
        "language": "EN",
        "is_search": true,
        "verified": true
      }
    ],
    "common_mistakes": [
      "Zincir yağı yerine pas sökücü sprey sıkıp yağlamayı tamamladığını sanmak.",
      "Vites limit vidalarını (H-L) gereksiz yere kurcalayıp zincirin janta düşmesine sebep olmak.",
      "Fren ve jant yüzeyini yağlı bezle silip fren tutuşunu kaybetmek."
    ],
    "quit_reasons": [
      {
        "reason": "Özel bisiklet tamir aletleri çok pahalı.",
        "solution": "İlk altı ay işlerin %80'ini basit bir allen takımı, levye, bez ve yağla halledebilirsin; özel anahtarları yalnızca gerçekten gerektikçe al."
      },
      {
        "reason": "Evde halılar veya ellerim çok kirleniyor.",
        "solution": "Balkonda veya kapı önünde altına eski bir karton ser ve kutuda tek kullanımlık nitril eldiven bulundur."
      },
      {
        "reason": "Bozarsam toplayamam diye korkuyorum.",
        "solution": "Bir cıvatayı sökmeden önce konumunu fotoğrafla ve yalnızca bir bölgeye dokunarak adım adım ilerle."
      }
    ]
  },
  "taze-makarna-yapimi": {
    "shortDescription": "Sadece un ve yumurtayı yoğurup incecik açarak dakikalar içinde pişen ipeksi tagliatelle, pappardelle veya ravioli hazırlayabilirsin. Kurutulmuş paket makarnadan bambaşka bir dokuya sahip bu el emeği hamuru yoğurmak günün stresini de alıp götürür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.65,
      "creativity": 0.6,
      "physical_movement": 0.3,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "İnce irmik unu (Semolina) veya Tip 00 un + taze yumurta",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "İlk denemede klasik 100 gr un başına 1 orta boy yumurta oranıyla başla."
        },
        {
          "item": "Ahşap merdane veya oklava + hamur kesme kartı",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Başlangıç için makarna makinesi gerekmez; ince bir oklava ve geniş bir masa yeter."
        },
        {
          "item": "Kollu manuel makarna açma makinesi",
          "is_mandatory": false,
          "approx_cost": 1350,
          "note": "Hamuru kağıt inceliğinde eşit açmayı çok hızlandırır; hobiye alıştıktan sonra alabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Porsiyon El Kesimi Taze Tagliatelle",
      "duration_minutes": 30,
      "materials_needed": "100 gr un (tercihen yüksek proteinli ekmeklik veya Tip 00), 1 büyük yumurta, bir tutam tuz, oklava/merdane, keskin bıçak",
      "home_alternative": "Evde özel İtalyan unu yoksa mutfaktaki normal çok amaçlı buğday unuyla da birebir aynı adımlarla yumuşacık taze makarna yapabilirsin.",
      "steps": [
        "Temiz tezgaha 100 gr unu tepe yapıp ortasını geniş bir çukur şeklinde aç ve içine 1 yumurta ile bir tutam tuz koy.",
        "Çatalla yumurtayı çırpıp kenarlardan yavaş yavaş unu içeri alarak topakla, ardından avuç içinle katlayıp bastırarak 8 dakika yoğur.",
        "Hamuru streç filme sarıp 20-30 dakika dinlendir; sonra oklavayla 1-2 mm incelikte (arkasından elinin gölgesi seçilene dek) aç.",
        "Üstünü hafifçe unlayıp gevşek bir rulo yap ve bıçakla 7-8 mm şeritler halinde kesip şeritleri havalandırarak aç.",
        "Kaynayan tuzlu suda sadece 2-3 dakika haşlayıp tereyağı ve karabiberle servis et."
      ],
      "success_criterion": "Haşlandığında dağılmayan, hafif diri (al dente) ve ipeksi dokulu taze makarna şeritleri elde etmek.",
      "expected_outcome": "Sadece 2 malzemeyle marketten alınandan çok daha lezzetli bir makarnayı yarım saatte çıkarabileceğini göreceksin.",
      "safety_note": "Kesme aşamasında parmak boğumlarını içe kıvır ve kaynar tencere buharına karşı kepçe veya maşa kullan."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Klasik Yumurta Hamuru Yoğurma",
        "goal": "Doğru sertlikte pürüzsüz hamur kıvamını elle tanımak",
        "duration_minutes": 30,
        "activity": "100 gr un + 1 yumurta ile ilk tagliatelle şeritlerini kesip haşla."
      },
      {
        "day": 2,
        "title": "Sos Emülsiyonu ve Makarna Suyu",
        "goal": "Nişastalı haşlama suyunu sosla bağlamayı öğrenmek",
        "duration_minutes": 25,
        "activity": "Taze makarnayı süzgeçten süzmek yerine tavadaki tereyağı veya domates sosunun içine doğrudan haşlama suyuyla alıp bağla."
      },
      {
        "day": 3,
        "title": "Yumurtasız Semolina Hamuru (Orecchiette)",
        "goal": "Sadece irmik unu ve sıcak suyla şekilli makarna yapmak",
        "duration_minutes": 25,
        "activity": "100 gr irmik unu ve 50 ml ılık suyla hamur yapıp bıçak sırtıyla küçük kulakçıklar (orecchiette) çek."
      },
      {
        "day": 4,
        "title": "El İle Pici veya Cavatelli Şekillendirme",
        "goal": "Merdane kullanmadan elle doku vermek",
        "duration_minutes": 25,
        "activity": "Hamuru kalem kalınlığında yuvarlayıp çatalın tersinde veya rendede çizgili cavatelli şekli ver."
      },
      {
        "day": 5,
        "title": "Renkli Sebzeli Hamur Denemesi",
        "goal": "Ispanak püresi veya pancarla doğal renk katmak",
        "duration_minutes": 25,
        "activity": "Haşlanıp sıkılmış ıspanak püresini yumurtayla harmanlayıp yeşil fettuccine aç."
      },
      {
        "day": 6,
        "title": "Dolgulu Makarna: Basit Ravioli",
        "goal": "İki kat hamuru hava bırakmadan kapatmak",
        "duration_minutes": 30,
        "activity": "Lor peyniri ve fesleğen harcıyla 6-8 adet kare ravioli kesip kapatma pratiği yap."
      },
      {
        "day": 7,
        "title": "Aile veya Arkadaş Sofrası",
        "goal": "Hafta boyunca öğrendiğin tarifle keyifli bir akşam sunmak",
        "duration_minutes": 30,
        "activity": "İki kişilik taze tagliatelle açıp kendi sosunla servis et."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde el yapımı taze makarna tarifi ve teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20el%20yapimi%20taze%20makarna%20tarifi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to make fresh pasta by hand without machine (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20make%20fresh%20pasta%20by%20hand%20without%20machine",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hamuru yeterince yoğurmadan ve dinlendirmeden açmaya çalışıp hamurun sürekli geri çekmesi.",
      "Taze makarnayı kuru makarna gibi 10 dakika kaynatıp lapaya çevirmek (2–4 dakika yeterlidir).",
      "Makarna hamurunun içine zeytinyağı koyarken ölçüyü kaçırıp sosun hamura tutunmasını zorlaştırmak."
    ],
    "quit_reasons": [
      {
        "reason": "Oklavayla hamuru yeterince ince açamayıp kalın ve hamurumsu sonuçlar almak.",
        "solution": "Hamuru açarken büyük bir bezeler halinde değil, avuç içi kadar küçük parçalara bölerek açarsan çok daha kolay incelir."
      },
      {
        "reason": "Tezgahın ve mutfağın her yerinin un olmasından yorulmak.",
        "solution": "Büyük bir silikon hamur matı kullanıp tek hamlede katlayarak tezgah temizliğini 2 dakikaya indirebilirsin."
      },
      {
        "reason": "Makarna makinesi olmadan çeşit yapamayacağını düşünmek.",
        "solution": "Gnocchi, orecchiette, garganelli ve trofie gibi onlarca geleneksel şekil zaten makine olmadan tamamen elle yapılır."
      }
    ]
  },
  "pasta-susleme": {
    "shortDescription": "Sıkma torbaları, yıldız duylar ve pürüzsüz krema sıvamalarıyla sıradan bir keki göz alıcı bir sanat eserine dönüştürebilirsin. Renk uyumu, katman dengesi ve sabırlı el hareketleriyle özel günlerin en sevilen lezzetlerini kendi imzanla tasarlarsın.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.75,
      "creativity": 0.9,
      "physical_movement": 0.2,
      "discovery_curation": 0.35,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Döner pasta standı ve açılı palet spatula",
          "is_mandatory": true,
          "approx_cost": 290,
          "note": "Kremayı tek seferde düz sıvamak için dönen tabla el hareketini sabit tutmanı sağlar."
        },
        {
          "item": "Temel paslanmaz duy seti (1M yıldız, yuvarlak, yaprak) ve sıkma torbaları",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "1M yıldız duy ile hem rozet hem de klasik kenar süslemeleri kolayca yapılır."
        },
        {
          "item": "Pasta sıyırıcı (kazıyıcı) tarak veya düz scraper",
          "is_mandatory": true,
          "approx_cost": 110,
          "note": "Pastanın yan duvarlarını pürüzsüz dikey düzleme getirir."
        },
        {
          "item": "Jel gıda boyası başlangıç seti (kırmızı, sarı, mavi)",
          "is_mandatory": false,
          "approx_cost": 210,
          "note": "Sıvı boya kremayı cıvıklaştırır; bu yüzden daima yoğun jel boya tercih et."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Pişirme Kağıdı Üzerinde Krema Basınç Kontrolü ve Rozet Tekniği",
      "duration_minutes": 20,
      "materials_needed": "Sıkma torbası, 1M yıldız duy (veya ucu kesilmiş buzdolabı poşeti), 1 paket çırpılmış krem şanti veya sade pratik krema, pişirme kağıdı",
      "home_alternative": "Henüz pasta yapmadan pratik yapmak istersen 1 yemek kaşığı tereyağı/margarin ile 3 yemek kaşığı pudra şekerini çırpıp çalışma kreması hazırlayabilir, denedikten sonra sıyırıp torbaya geri doldurarak tekrar çalışabilirsin.",
      "steps": [
        "Sıkma torbasının ucuna duyu tak, torbayı uzun bir bardağa oturtup kremayı yarısına kadar doldur ve üstünü burk.",
        "Tepsiye pişirme kağıdı ser; torbayı dik (90 derece) tutarak uç kağıda yarım cm mesafedeyken sabit basınçla yıldızlar sık.",
        "Her yıldızın sonunda sıkmayı tamamen durdurup ucu yukarı çek ki sivri tepe oluşsun.",
        "Ardından orta noktadan başlayıp saat yönünde tek tur dönerek gül rozeti sık ve aynı hareketi 10 kez tekrarla."
      ],
      "success_criterion": "Sarkmayan, kenarları keskin yıldız hatlarına sahip eşit boyutta 6 rozet çıkarmak.",
      "expected_outcome": "Sıkma işinin el yeteneğinden çok eşit basınç ve sıkmayı zamanında bırakma refleksi olduğunu hissedeceksin.",
      "safety_note": "Mutfakta sıcak fırın veya mikser kullanırken kabloları kremadan uzak tut; gıda boyası kullanıyorsan yalnızca gıdaya uygun yenilebilir boyaları tercih et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Torba Tutuşu ve Basınç Alıştırması",
        "goal": "Eşit boyda nokta, yıldız ve rozet sıkmayı oturtmak",
        "duration_minutes": 25,
        "activity": "Pişirme kağıdında sadece pratik krema ile yıldız, kabuk kenar ve rozet sıraları çalış."
      },
      {
        "day": 2,
        "title": "Renk Karıştırma ve Tonlama",
        "goal": "Üç ana renkle pastel ve zarif tonlar yakalamak",
        "duration_minutes": 20,
        "activity": "Kürdan ucuyla jel boya ekleyip kremayı kesmeden soft tonlar ve çift renkli (ombre) torba dolgusu dene."
      },
      {
        "day": 3,
        "title": "Düz Kek Kesimi ve Katmanlama",
        "goal": "Eğri olmayan dengeli pasta gövdesi kurmak",
        "duration_minutes": 30,
        "activity": "Hazır veya evde pişirdiğin tek kat keki düzleyip eşit dilimleme ve şerbetleme pratiği yap."
      },
      {
        "day": 4,
        "title": "Kırıntı Kilitleme (Crumb Coat)",
        "goal": "Temiz dış sıvamanın sırrını uygulamak",
        "duration_minutes": 25,
        "activity": "Kekin veya ters çevrilmiş tencerenin etrafına ince ilk kat kremayı sıyırıcıyla pürüzsüz çek."
      },
      {
        "day": 5,
        "title": "Döner Tablada Pürüzsüz Sıvama",
        "goal": "Kazıyıcıyı sabit tutup tablayı döndürerek keskin kenar çıkarmak",
        "duration_minutes": 30,
        "activity": "Kremalanmış tabanı soğutup son katı 90 derece tutulan scraper ile tek seferde düzle."
      },
      {
        "day": 6,
        "title": "Çikolata Ganaj ve Damla (Drip) Efekti",
        "goal": "Pastanın kenarlarından kontrollü sos akıtmak",
        "duration_minutes": 25,
        "activity": "Soğuk pasta kenarına kaşıkla kıvamlı ganaj damlatma hızını ve sıcaklığını test et."
      },
      {
        "day": 7,
        "title": "İlk Tam Mini Pasta Tasarımı",
        "goal": "Tüm teknikleri 15 cm'lik bir mini pastada birleştirmek",
        "duration_minutes": 35,
        "activity": "Pastel sıvanmış, kenar drip'li ve üstü rozet süslemeli ilk pastanı tamamlayıp fotoğrafla."
      }
    ],
    "learning_resources": [
      {
        "title": "Pasta sıvama ve krema sıkma teknikleri başlangıç (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=pasta%20sivama%20krema%20sikma%20teknikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Cake decorating piping and smooth frosting for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=cake%20decorating%20piping%20smooth%20frosting%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Fırından yeni çıkmış ılık keki kremalayıp bütün pastanın eriyip çökmesine sebep olmak.",
      "Sıkma torbasının ucunu çok büyük kesip duyun torbadan dışarı fırlamasına yol açmak.",
      "Kremayı sıvarken kazıyıcıyı değil sürekli kendi bileğini hareket ettirip dalgalı yüzey oluşturmak."
    ],
    "quit_reasons": [
      {
        "reason": "Her deneme için sıfırdan kek pişirmenin zahmetli ve maliyetli gelmesi.",
        "solution": "Teknik çalışmak için strafor pasta maketi veya ters çevrilmiş soğuk bir pasta kalıbı üzerinde aynı kremayı defalarca sıyırıp tekrar kullanabilirsin."
      },
      {
        "reason": "İlk pastanın sosyal medyadaki profesyonel pastalar kadar keskin kenarlı olmaması.",
        "solution": "Rustik spatula dokuları, taze meyveler ve yenilebilir çiçeklerle küçük sıvama kusurlarını şık tasarımlara dönüştür."
      },
      {
        "reason": "Mutfakta çok fazla bulaşık ve yağlı kap birikmesi.",
        "solution": "Tek kullanımlık sıkma torbaları kullanıp yağlı spatulaları önce sıcak suyla durulayarak temizliği hızlandır."
      }
    ]
  },
  "evde-pizza-yapimi": {
    "shortDescription": "Doğru su oranı, soğuk fermantasyon ve yüksek ısı hileleriyle ev fırınında bile kenarları kabarık, çıtır ve hafif leopar benekli pizzalar pişirebilirsin. Hamurun maya kokusunu ve açılırken ellerinin altında esnemesini hissetmek mutfağı favori atölyene çevirir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.65,
      "creativity": 0.7,
      "physical_movement": 0.3,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.85
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Yüksek proteinli pizza unu (Tip 00 veya güçlü ekmek unu) + instant maya",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Yüksek protein oranı hamurun yırtılmadan incecik açılmasını ve kenarların kabarmasını sağlar."
        },
        {
          "item": "Dijital mutfak terazisi",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Pizza yapımında bardak ölçüsü değil gram ve su oranı (%60-65 hidrasyon) tutarlı sonuç verir."
        },
        {
          "item": "Mayalanma kabı ve ince irmik/mısır unu (açma ve kaydırma için)",
          "is_mandatory": true,
          "approx_cost": 100,
          "note": "Altını yakmadan fırına veya tavaya kaydırmak için ince irmik harikadır."
        },
        {
          "item": "Pişirme çeliği (Baking Steel) veya pizza taşı",
          "is_mandatory": false,
          "approx_cost": 1450,
          "note": "Ev fırınında tabanı saniyeler içinde çıtırlaştırmak için ileride harika bir yatırımdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Döküm veya Yanmaz Tavada Çıtır Tabanlı Ev Pizzası",
      "duration_minutes": 30,
      "materials_needed": "250 gr un, 160 ml soğuk su, 1 gr instant maya (çay kaşığının ucu), 5 gr tuz, domates sosu, mozzarella veya kaşar, fırına girebilen tava",
      "home_alternative": "Döküm tavan ve soğuk fermantasyon vaktin yoksa aynı hamuru 3 gr mayayla 2 saat mayalandırıp yağlı kağıt üstünde önceden 250°C'de 30 dakika ısınmış ters fırın tepsisinin üstüne atarak da pişirebilirsin.",
      "steps": [
        "Terazide 250 gr un ve 160 ml suyu 1 gr maya ve 5 gr tuzla karıştırıp pürüzsüz olana kadar 6-7 dakika yoğur ve iki bezeye bölüp kapalı kapta dinlendir.",
        "Fırının üst ızgara (grill) modunu en yüksek ayara getir ve fırına girebilen tavayı ocakta orta-yüksek ateşte 3 dakika ısıt.",
        "Bezeyi oklavasız parmak uçlarınla ortadan kenara doğru bastırarak tava çapında aç; kenarını 1 cm kalın bırak.",
        "Hamuru sıcak tavaya dikkatlice oturt, üstüne 2 yemek kaşığı ince domates sosu ve peyniri diz; tabanı beneklenene dek 2 dakika ocakta tut.",
        "Tavayı hemen sıcak fırının en üst ızgara rafının altına al ve üst kenarlar kızarıp peynir köpürene kadar 3–4 dakika pişir."
      ],
      "success_criterion": "Altı yanmadan çıtır benekli, kenarları ise içi hava kabarcıklı ve yumuşak bir pizza dilimi çıkarmak.",
      "expected_outcome": "Ev fırınının 250°C sınırını ocak + üst ızgara birleşimiyle aşarak pizzacı kıvamını evde yakalayacaksın.",
      "safety_note": "Tava sapı 250°C fırından çıkarken aşırı sıcak olur; mutlaka kalın kuru fırın eldiveni kullan ve sapı ocaktan çıkarır çıkarmaz elinle tutma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "İlk %64 Hidrasyonlu Hamur",
        "goal": "Su-un oranını tartarak ideal hamur yapısını öğrenmek",
        "duration_minutes": 25,
        "activity": "2 bezelik hamuru yoğurup kapalı kutuda buzdolabına (soğuk fermantasyona) kaldır."
      },
      {
        "day": 2,
        "title": "Parmakla Hamur Açma ve Tava Pişirimi",
        "goal": "Oklava olmadan kenar havasını koruyarak açmak",
        "duration_minutes": 30,
        "activity": "24 saat dinlenmiş ilk bezeyi parmak uçlarınla açıp tava+ızgara yöntemiyle Margarita pişir."
      },
      {
        "day": 3,
        "title": "48 Saatlik Soğuk Mayalanma Farkı",
        "goal": "Uzun fermantasyonun hamur esnekliği ve kokusuna etkisini görmek",
        "duration_minutes": 25,
        "activity": "Dolaptaki ikinci bezeyi 48. saatte çıkarıp ilk günkü pizzayla doku ve lezzet açısından kıyasla."
      },
      {
        "day": 4,
        "title": "Çiğ Domates Sosu Dengesi",
        "goal": "Pişirmeden hazırlanan ferah İtalyan sosu yapmak",
        "duration_minutes": 15,
        "activity": "Ezilmiş domates, tuz, sızma zeytinyağı ve taze fesleğeni pişirmeden sadece karıştırarak test et."
      },
      {
        "day": 5,
        "title": "Yüksek Hidrasyon ve Katlama (Stretch & Fold)",
        "goal": "%68 su oranlı daha hafif hamuru yoğurmadan güçlendirmek",
        "duration_minutes": 25,
        "activity": "Yeni hamurda 15 dakika arayla 3 kez bohça katlama tekniğini uygula."
      },
      {
        "day": 6,
        "title": "Ters Tepsi ile Fırın Isı Testi",
        "goal": "Tava kullanmadan kürekle büyük pizza pişirmeyi denemek",
        "duration_minutes": 30,
        "activity": "Ters çevrilmiş tepsiyi 40 dakika ısıtıp pişirme kağıdı yardımıyla geniş pizza kaydır."
      },
      {
        "day": 7,
        "title": "Pizza Gecesi Sunumu",
        "goal": "İki farklı sos ve malzeme kombinasyonunu aynı akşam pişirmek",
        "duration_minutes": 30,
        "activity": "Klasik kırmızı soslu ve beyaz peynirli (bianca) iki farklı pizzayı sırayla çıkarıp paylaş."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde fırında napoliten pizza hamuru ve tava tekniği (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20napoliten%20pizza%20hamuru%20tava%20teknigi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Home oven pizza skillet broiler method dough (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=home%20oven%20pizza%20skillet%20broiler%20method",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hamuru buzdolabından çıkarır çıkarmaz soğukken açmaya çalışıp hamurun lastik gibi geri toplanması (en az 2 saat oda sıcaklığına gelmeli).",
      "Tek seferde bir paket (10 gr) maya koyup hamurun ekşi maya kokulu ve kalın ekmek gibi kabarması.",
      "Fırın ısınmadan (10 dakikada) pizzayı içeri atıp taş gibi sert taban elde etmek."
    ],
    "quit_reasons": [
      {
        "reason": "Hamurun tezgaha veya küreğe yapışıp şeklinin bozulması ve malzemelerin fırın tabanına dökülmesi.",
        "solution": "Hamuru açarken altında ince irmik veya mısır unu kullan ve sosu sürdükten sonra 2 dakikadan fazla beklemeden fırına ver."
      },
      {
        "reason": "Özel pizza fırını olmadan güzel olmayacağını düşünüp vazgeçmek.",
        "solution": "Döküm tava + üst ızgara veya 8 mm'lik bir pişirme çeliği, ev fırınında bile 400 derecelik taş fırına çok yakın çıtırlık verir."
      },
      {
        "reason": "Hamur yoğurmanın zahmetli ve yapış yapış gelmesi.",
        "solution": "Yoğurmak yerine 'karıştır, 20 dakika bekle, 3 kez katla' yöntemini uygula; ellerin bile kirlenmeden ipeksi hamur elde edersin."
      }
    ]
  },
  "manti-ve-dolgulu-hamurlar": {
    "shortDescription": "Sert ve elastik hamuru incecik açıp içine harç doldurarak hem Anadolu mantısını hem de dünya mutfağının dolgulu hamurlarını kendi ellerinle üretebilirsin. Tekrarlayan katlama ritmi zihnini dinlendirirken sofraya emeğinin karşılığını çıkarır.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.75,
      "creativity": 0.65,
      "physical_movement": 0.35,
      "discovery_curation": 0.55,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "İnce kayın veya gürgen oklava",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Orta kalınlıkta düz bir oklava hamuru eşit inceltmeni kolaylaştırır."
        },
        {
          "item": "Hamur kesme ruleti veya pasta kesici",
          "is_mandatory": true,
          "approx_cost": 140,
          "note": "Kareleri hızlı ve düzgün ölçülerde bölmek için pratiktir."
        },
        {
          "item": "Başlangıç malzemeleri (baklavalık/börelik un, yumurta, kıyma ve soğan)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Yüksek proteinli un hamurun yırtılmadan açılmasını sağlar."
        },
        {
          "item": "Silikon hamur açma matı",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Tezgâha yapışmayı azaltır ve temizliği hızlandırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "16 Parçalık İlk El Yapımı Kayseri Mantısı",
      "duration_minutes": 30,
      "materials_needed": "200 g un, 1 yumurta, yarım çay bardağı su, tuz, 100 g kıyma, rendelenmiş yarım soğan, oklava",
      "home_alternative": "Oklavan yoksa temiz bir cam şişeyi veya merdaneyi hamur açmak için kullanabilir, kareleri bıçakla kesebilirsin.",
      "steps": [
        "Un, tuz, yumurta ve suyu sert kıvamlı pürüzsüz bir top elde edene kadar yoğur.",
        "Hamuru streç filmle sarıp 15 dakika oda sıcaklığında dinlendir.",
        "Soğan suyunu sıkıp kıyma, tuz ve karabiberle harcı hazırla.",
        "Hamuru hafif unlu tezgahta yaklaşık 2 mm kalınlığında açıp 3x3 cm kareler kes.",
        "Ortalarına nohut büyüklüğünde harç koy, dört köşeyi ortada birleştirip bohça gibi kapat ve kaynar tuzlu suda 8 dakika haşla."
      ],
      "success_criterion": "Haşlama sonunda mantıların dağılmadan formunu koruması ve hamurun diri kalması.",
      "expected_outcome": "Sarımsaklı yoğurt ve tereyağlı pul biberle servis edebileceğin bir porsiyon ev yapımı mantı.",
      "safety_note": "Haşlama suyuna mantıları atarken sıçramaya karşı kevgir kullan ve bıçakla kare keserken parmaklarına dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Sert Hamur Matematiği",
        "goal": "Su-un-yumurta dengesini ve dinlendirme etkisini görmek",
        "duration_minutes": 25,
        "activity": "Küçük bir beze yoğurup dinlenmeden ve dinlendikten sonraki açılma farkını test et."
      },
      {
        "day": 2,
        "title": "Eşit Kalınlıkta Açma",
        "goal": "Hamuru yırtmadan her noktada aynı inceliğe getirmek",
        "duration_minutes": 30,
        "activity": "Tek bir bezeyi dairesel çevirerek aç ve kesme ruletiyle düzgün kareler çıkar."
      },
      {
        "day": 3,
        "title": "Klasik Bohça Kapama",
        "goal": "Parmak hızını ve dikiş sağlamlığını geliştirmek",
        "duration_minutes": 30,
        "activity": "20 adet boş veya peynirli mantıyı aynı boyda katlayıp diz."
      },
      {
        "day": 4,
        "title": "İç Harç Nem Kontrolü",
        "goal": "Haşlarken hamuru ıslatmayan dengeli harç hazırlamak",
        "duration_minutes": 25,
        "activity": "Kıymalı ve baharatlı klasik harç ile patatesli alternatif bir harç dene."
      },
      {
        "day": 5,
        "title": "Büyük Dolgulu Formlar: Ravioli",
        "goal": "Hava boşluğu bırakmadan iki kat hamuru mühürlemek",
        "duration_minutes": 30,
        "activity": "Ispanak-lor dolgulu 8 büyük kare ravioli hazırlayıp tereyağında çevir."
      },
      {
        "day": 6,
        "title": "Buharda Pileli Gyoza",
        "goal": "Yuvarlak hamura yarım ay pile katlama tekniğini uygulamak",
        "duration_minutes": 30,
        "activity": "Tavada altı kızarıp buharda pişen 10 adet pileli hamur kapat."
      },
      {
        "day": 7,
        "title": "Dondurucu Stoğu ve Sunum",
        "goal": "Toplu üretim yapıp kurutma/dondurma sürecini tamamlamak",
        "duration_minutes": 35,
        "activity": "İki bezelik mantı açıp bir tepsisini dondurucuya kaldır, bir porsiyonunu sosla servis et."
      }
    ],
    "learning_resources": [
      {
        "title": "El açması mantı hamuru ve kapama teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=el%20a%C3%A7mas%C4%B1%20mant%C4%B1%20hamuru%20yap%C4%B1m%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Handmade dumplings and ravioli shaping guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=handmade%20stuffed%20pasta%20dumpling%20shaping%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hamuru fazla yumuşak yoğurup açarken tezgâha yapıştırmak.",
      "İç harca suyunu sıkmadan soğan ekleyip kapatma yerlerini gevşetmek.",
      "Mantıları kaynamayan ılık suya atıp hamurlaşmasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Tek başına yüzlerce küçük mantı kapatmanın aşırı uzun ve yorucu gelmesi.",
        "solution": "İlk denemelerde büyük boy üçgen veya yarım ay şekilleri seçerek süreyi yarıya indir."
      },
      {
        "reason": "Hamurun kalın kalıp pişerken içinin sert veya hamursu çıkması.",
        "solution": "Hamuru açarken 15 dakika ekstra dinlendir ki oklavayla zahmetsizce incelebilsin."
      },
      {
        "reason": "Mutfakta her yerin un olması yüzünden temizlik gözünü korkutması.",
        "solution": "Tek seferde büyük bir masa örtüsü veya silikon mat üzerinde çalışıp unu tek hamlede topla."
      }
    ]
  },
  "susi-yapimi": {
    "shortDescription": "Sirkeli pirincin dengeli kıvamını yakalayıp taze sebze ve balıklarla kendi rulo suşilerini sarabilirsin. Keskin bıçak darbeleri ve katman uyumu mutfağını sakin bir Japon tezgâhına dönüştürür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.8,
      "creativity": 0.75,
      "physical_movement": 0.2,
      "discovery_curation": 0.7,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 650,
      "starter_kit": [
        {
          "item": "Bambu suşi sarma hasırı (makisu)",
          "is_mandatory": true,
          "approx_cost": 120,
          "note": "Hasırı streç filmle kaplarsan pirinç aralarına girmez ve temizlemesi kolaylaşır."
        },
        {
          "item": "Suşi pirinci (500 g), pirinç sirkesi ve nori yosun paketi",
          "is_mandatory": true,
          "approx_cost": 480,
          "note": "Kısa taneli pirinç ve gerçek pirinç sirkesi tutuculuk için şarttır."
        },
        {
          "item": "İnce ve keskin dilimleme bıçağı",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Ruloyu ezmeden tek hamlede kesebilmek için keskin bir şef bıçağı gerekir."
        },
        {
          "item": "Soya sosu, turşu zencefil ve wasabi başlangıç seti",
          "is_mandatory": false,
          "approx_cost": 260,
          "note": "Tadım dengesini tamamlamak için küçük şişelerle başlayabilirsin."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Salatalıklı ve Avokadolu İlk Hoso Maki Rulosu",
      "duration_minutes": 30,
      "materials_needed": "1 su bardağı pişmiş sirkeli suşi pirinci, 2 nori yaprağı, yarım salatalık, yarım avokado, bambu hasır",
      "home_alternative": "Bambu hasırın yoksa yağlı kâğıt veya kalın bir buzdolabı poşeti yardımıyla da sıkı bir rulo sarabilirsin.",
      "steps": [
        "Norinin parlak yüzünü streçle sarılmış bambu hasırın üzerine alta gelecek şekilde yerleştir.",
        "Islak parmaklarla pirinci norinin üzerine, üst kenarda 2 cm boşluk kalacak biçimde incecik yay.",
        "Orta hatta şerit halinde doğranmış salatalık ve avokado dilimlerini diz.",
        "Hasırı başparmaklarınla kaldırıp malzemeyi kapatarak sıkıca ileri doğru yuvarla ve boş kenarı hafifçe ıslatıp mühürle.",
        "Islak ve keskin bıçakla ruloyu önce ortadan ikiye, sonra her parçayı üçe bölerek 6 eşit dilim çıkar."
      ],
      "success_criterion": "Dilimlerin dağılmadan dik durması ve iç malzemenin tam merkezde görünmesi.",
      "expected_outcome": "Düzgün kesitli, taze sebzeli ve parlak yosunlu 6 parça ev yapımı maki suşi.",
      "safety_note": "Çiğ balık kullanacaksan mutlaka dondurulmuş 'sashimi grade' güvenilir ürün tercih et; bıçağı ıslak elle tutarken kaydırmamaya dikkat et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Suşi Pirinci (Shari) Kusursuzluğu",
        "goal": "Tane tane ama birbirini tutan sirkeli pirinç pişirmek",
        "duration_minutes": 30,
        "activity": "Pirinci yıkayıp demle, şeker-tuz-pirinç sirkesi karışımıyla havalandırarak soğut."
      },
      {
        "day": 2,
        "title": "İnce Rulo: Kappa Maki",
        "goal": "Pirinci ince yayma ve tek malzemeli sıkı rulo sarma",
        "duration_minutes": 25,
        "activity": "Sadece salatalık kullanarak iki adet ince maki rulosu sar ve dilimle."
      },
      {
        "day": 3,
        "title": "Kalın Rulo: Futomaki Dengesi",
        "goal": "Renkli iç malzemeleri merkezde hizalamak",
        "duration_minutes": 30,
        "activity": "Yumurta şeridi (tamago), avokado ve havuçla 4 renkli kalın rulo hazırla."
      },
      {
        "day": 4,
        "title": "Ters Rulo: Uramaki (California)",
        "goal": "Pirinç dışta kalacak şekilde streçli hasırla sarmak",
        "duration_minutes": 30,
        "activity": "Dışı susamlı, içi surimi ve avokadolu iki ters rulo sar."
      },
      {
        "day": 5,
        "title": "El Şekillendirme: Nigiri ve Onigiri",
        "goal": "Hasır olmadan avuç içi basıncıyla form vermek",
        "duration_minutes": 25,
        "activity": "Avucunla 6 adet oval nigiri tabanı şekillendirip üzerine ince avokado veya somon yerleştir."
      },
      {
        "day": 6,
        "title": "Külah Suşi: Temaki",
        "goal": "Çıtır nori içinde hızlı el külahı sarmak",
        "duration_minutes": 20,
        "activity": "Yarım nori yapraklarından 4 adet çıtır temaki külahı oluştur."
      },
      {
        "day": 7,
        "title": "Evde Suşi Tabağı Sunumu",
        "goal": "Farklı teknikleri tek bir tadım tabağında birleştirmek",
        "duration_minutes": 35,
        "activity": "Maki, uramaki ve nigiri çeşitlerinden oluşan renkli bir sunum tabağı hazırla."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde suşi yapımı ve pirinç hazırlama (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20su%C5%9Fi%20yap%C4%B1m%C4%B1%20pirin%C3%A7%20haz%C4%B1rlama",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Sushi making basics for beginners (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=sushi%20making%20basics%20for%20beginners%20rice%20rolling",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Pirinç sıcakken norinin üzerine yayıp yosunu buharla buruşturmak.",
      "Norinin üzerine gereğinden kalın pirinç tabakası koyup rulo kapanmasını imkânsız hale getirmek.",
      "Kör veya kuru bıçakla ruloyu bastırıp kesit şeklini bozmak."
    ],
    "quit_reasons": [
      {
        "reason": "Özel malzemelerin pahalı veya bulunması zor görünmesi.",
        "solution": "İlk haftalarda çiğ balık yerine füme somon, ton balığı, avokado, salatalık ve krem peynirle başla."
      },
      {
        "reason": "İlk ruloların gevşek olup yerken dağılması.",
        "solution": "Hasırı sararken orta aşamada iki elinle hafifçe sıkıştırıp sabitlemeyi uygula."
      },
      {
        "reason": "Pirinç pişirme sürecinin zahmetli gelmesi.",
        "solution": "Pirinci bir kez bolca pişirip iki gün boyunca farklı soğuk kâse (poke) ve rulo tariflerinde değerlendir."
      }
    ]
  },
  "dondurma-yapimi": {
    "shortDescription": "Doğal meyveler, gerçek vanilya ve tam yağlı sütle buz kristali olmayan kadifemsi dondurmalar üretebilirsin. Sıcak-soğuk dengesi ve çırpma zamanlaması sana mutfak kimyasının en tatlı yüzünü gösterir.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.65,
      "creativity": 0.8,
      "physical_movement": 0.25,
      "discovery_curation": 0.7,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.7
    },
    "budget_fix": {
      "monthly_recurring_min": 400,
      "starter_kit": [
        {
          "item": "Dijital gıda prob termometresi",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Yumurtalı krema bazını kesmeden tam 82°C'de durdurmak için çok işe yarar."
        },
        {
          "item": "Başlangıç baz paketi (tam yağlı süt, krema, şeker, doğal salep/vanilya)",
          "is_mandatory": true,
          "approx_cost": 300,
          "note": "Yağ ve şeker oranı donma noktasını ve yumuşaklığı doğrudan belirler."
        },
        {
          "item": "Kapaklı metal/cam dondurucu kabı ve silikon spatula",
          "is_mandatory": true,
          "approx_cost": 230,
          "note": "Metal kap karışımı daha hızlı soğutarak buz kristallerini küçültür."
        },
        {
          "item": "Hazneli ev tipi dondurma makinesi",
          "is_mandatory": false,
          "approx_cost": 2200,
          "note": "El çırpma zahmeti olmadan profesyonel hava hacmi kazandırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Makinesiz İki Malzemeli Vanilyalı Çırpılmış Dondurma",
      "duration_minutes": 25,
      "materials_needed": "200 ml soğuk süt kreması, 150 g yoğunlaştırılmış süt (veya süt reçeli), yarım çay kaşığı vanilya özütü, mikser",
      "home_alternative": "Mikserin yoksa dondurulmuş muz dilimlerini blenderdan geçirip kakao ekleyerek 5 dakikada kremamsı bir alternatif yapabilirsin.",
      "steps": [
        "Metal kâseyi ve mikser uçlarını 10 dakika buzlukta soğut.",
        "Soğuk kremayı mikserle yumuşak tepecikler oluşana kadar yüksek devirde çırp.",
        "Yoğunlaştırılmış süt ve vanilyayı ekleyip spatula ile alttan üste havasını söndürmeden karıştır.",
        "Karışımı metal veya cam kaba dök, yüzeyine değecek şekilde streç film kapat.",
        "Derin dondurucuda en az 5 saat beklettikten sonra oda sıcaklığında 5 dakika bekletip top çıkar."
      ],
      "success_criterion": "Kaşıkla aldığında buz kıtırı olmadan pürüzsüz ve kremsi bir doku elde etmek.",
      "expected_outcome": "Katkısız, kolay porsiyonlanan ve dengeli tatlılıkta ev yapımı vanilyalı dondurma.",
      "safety_note": "Çiğ yumurta sarısı içeren tariflerde mutlaka pastörize sıcaklık kontrolü yap ve mikser çalışırken kâseye kaşık sokma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Hızlı Sorbe ve Meyve Bazı",
        "goal": "Sütsüz meyve-şeker şurubu dengesini kavramak",
        "duration_minutes": 25,
        "activity": "Şeker şurubu kaynatıp limon ve çilek püresiyle taze bir sorbe bazı hazırla."
      },
      {
        "day": 2,
        "title": "Buz Kristali Kontrolü",
        "goal": "Aralıklı çırpma ile dokuyu yumuşatmak",
        "duration_minutes": 25,
        "activity": "Dondurucudaki sorbeyi üç kez çıkarıp çırparak hava kabarcığı kazandır."
      },
      {
        "day": 3,
        "title": "Salep Kıvamlı Klasik Sütlü Baz",
        "goal": "Gerçek salep ile uzayan kıvamı yakalamak",
        "duration_minutes": 35,
        "activity": "Süt, şeker ve hakiki salebi kısık ateşte kıvam alana kadar pişirip soğut."
      },
      {
        "day": 4,
        "title": "İtalyan Usulü Krem Anglez",
        "goal": "Yumurta sarısı ve termometre ile kadifemsi temel oluşturmak",
        "duration_minutes": 35,
        "activity": "Süt, krema ve yumurta sarısını 82°C'ye çıkarıp buz banyosunda hızla soğut."
      },
      {
        "day": 5,
        "title": "Çikolata ve Kuruyemiş Katmanları",
        "goal": "Pütürsüz erimiş çikolata ve çıtır eklemeler yapmak",
        "duration_minutes": 25,
        "activity": "Hazırladığın bazın yarısına bitter çikolata ve kavrulmuş fındık kırığı ekle."
      },
      {
        "day": 6,
        "title": "Sos ve Mermerleme (Swirl)",
        "goal": "Dondurma içinde akışkan sos şeritleri bırakmak",
        "duration_minutes": 20,
        "activity": "Vişne sosu veya tuzlu karameli yarı donmuş dondurmaya kat kat döküp karıştır."
      },
      {
        "day": 7,
        "title": "Tadım ve Külah Servisi",
        "goal": "Farklı bazların doku ve erime hızını kıyaslamak",
        "duration_minutes": 25,
        "activity": "Sütlü, yumurtalı ve meyveli üç çeşidi top halinde servis edip notlarını kaydet."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde hakiki dondurma yapımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20hakiki%20dondurma%20yap%C4%B1m%C4%B1%20salep%20k%C4%B1vam%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Homemade ice cream science and churn techniques (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=homemade%20ice%20cream%20custard%20base%20no%20ice%20crystals",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sıcak veya ılık karışımı doğrudan buzluğa koyup büyük buz kristalleri oluşturmak.",
      "Dondurmayı korumak için yüzeye temas eden kapak veya streç kullanmayıp buz yanığına yol açmak.",
      "Yüksek şeker veya süt yağı yerine sadece su-süt karışımıyla diyet dondurma deneyip taş gibi sonuç almak."
    ],
    "quit_reasons": [
      {
        "reason": "Dondurma makinesi olmadan el çırpma işleminin zahmetli gelmesi.",
        "solution": "Haftada bir sadece yoğunlaştırılmış süt-krema bazlı çırpmasız tarifleri kullanarak zahmetsiz başla."
      },
      {
        "reason": "Buzlukta bekledikten sonra dondurmanın aşırı sertleşmesi.",
        "solution": "Bazın içine 1 yemek kaşığı glikoz şurubu veya bal ekleyerek donma noktasını yumuşat."
      },
      {
        "reason": "Malzeme maliyetinin hazır dondurmaya yakın görünmesi.",
        "solution": "Mevsim meyveleriyle sorbe ve yoğurtlu bazlara odaklanarak hem daha ucuz hem katkı maddesiz porsiyonlar çıkar."
      }
    ]
  },
  "recel-yapimi": {
    "shortDescription": "Mevsim meyvelerinin rengini ve kokusunu cam kavanozlara hapsedip kahvaltı sofralarına kendi imzanı atabilirsin. Kıvam yakalamanın ve vakumlamanın temelini öğrendiğinde yıl boyu tüketebileceğin doğal stoklar hazırlarsın.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.55,
      "creativity": 0.65,
      "physical_movement": 0.25,
      "discovery_curation": 0.65,
      "digital_making": 0.0,
      "relaxation": 0.8,
      "social_connection": 0.6
    },
    "budget_fix": {
      "monthly_recurring_min": 300,
      "starter_kit": [
        {
          "item": "Cam kavanoz ve sıfır metal kapak seti (6 adet)",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Vakumun tutması için eski kapaklar yerine mutlaka yeni kapak kullan."
        },
        {
          "item": "Mevsim meyvesi (2 kg), toz şeker ve taze limon",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Sert ve tam olgunlaşmış ama ezilmemiş meyveler parlak sonuç verir."
        },
        {
          "item": "Geniş ağızlı reçel hunisi ve tahta karıştırma kaşığı",
          "is_mandatory": true,
          "approx_cost": 150,
          "note": "Kavanoz ağızlarını kirletmeden sıcak dolum yapmanı sağlar."
        },
        {
          "item": "Şeker termometresi ve doğal elma pektini",
          "is_mandatory": false,
          "approx_cost": 280,
          "note": "Az şekerli tariflerde jelleşmeyi kolaylaştırır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Tek Kavanozluk Hızlı Çilek veya Vişne Reçeli",
      "duration_minutes": 30,
      "materials_needed": "500 g temizlenmiş meyve, 350 g toz şeker, 1 yemek kaşığı limon suyu, geniş tencere, soğuk çay tabağı",
      "home_alternative": "Özel reçel hunin yoksa temiz bir cezve veya kepçe ile de kavanoza dikkatlice doldurabilirsin.",
      "steps": [
        "Yıkanıp sapları temizlenmiş meyveleri tencerede şekerle karıştırıp suyunu salana kadar beklet (hızlı deneme için yarım çay bardağı su ekleyebilirsin).",
        "Orta-yüksek ateşte kaynamaya al ve üzerinde biriken beyaz köpüğü bir çay kaşığı tereyağı veya kevgirle temizle.",
        "Orta ateşte 15 dakika kaynattıktan sonra buzluktan çıkardığın soğuk tabağa 2 damla damlat.",
        "Tabağı eğdiğinde damla yavaşça akıyor ve parmakla çizdiğinde iz birleşmiyorsa limon suyunu ekleyip 2 dakika daha kaynat.",
        "Sıcak reçeli steril kavanoza dök, ağzını silip yeni kapağı sıkıca kapat."
      ],
      "success_criterion": "Soğuduğunda renginin parlak kalması ve ekmeğe sürüldüğünde akıp gitmeyen jölemsi kıvamı.",
      "expected_outcome": "Tam kıvamında, katkısız ve kokulu bir kavanoz ev yapımı reçel.",
      "safety_note": "Kaynayan şekerli şurup 105°C üzerine çıkar; sıçramalara karşı kollarını koru ve sıcak kavanozu el beziyle tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Köpük ve Kıvam Testi",
        "goal": "105°C jelleşme noktasını soğuk tabakla tanımak",
        "duration_minutes": 25,
        "activity": "Küçük bir porsiyon çilek veya portakal reçeli pişirip soğuk tabak testini uygula."
      },
      {
        "day": 2,
        "title": "Kavanoz Sterilizasyonu",
        "goal": "Uzun ömürlü saklama ve kapak vakumlama pratiği",
        "duration_minutes": 15,
        "activity": "Kavanozları sıcak suyla sterilize et, yeni kapakla sıcak dolum sonrası vakum sesini dinle."
      },
      {
        "day": 3,
        "title": "Marmelat Tekniği",
        "goal": "Kabuklu meyvelerde acılığı alıp pürüzsüz doku yakalamak",
        "duration_minutes": 25,
        "activity": "İki portakalın kabuğunu haşlayıp suyunu değiştirerek hızlı bir turunç marmelatı hazırla."
      },
      {
        "day": 4,
        "title": "Şekersiz Chia Reçeli",
        "goal": "Doğal kıvam artırıcılarla hızlı taze reçel yapmak",
        "duration_minutes": 15,
        "activity": "Böğürtlen veya frambuazı az bal ve chia tohumuyla 10 dakikada kahvaltılık reçele dönüştür."
      },
      {
        "day": 5,
        "title": "Baharatlı İmza Karışımı",
        "goal": "Tarçın, karanfil, biberiye veya kakule ile aroma katmak",
        "duration_minutes": 20,
        "activity": "Kayısı veya şeftali reçelini bir dal biberiye ya da kakule ile demle."
      },
      {
        "day": 6,
        "title": "Kireçsiz Çıtır Kabak/Ayva Denemesi",
        "goal": "Sert meyve dokusunu dağılmadan şeffaflaştırmak",
        "duration_minutes": 25,
        "activity": "Ayva çekirdeklerinin doğal pektinini kullanarak yakut renkli ayva reçeli pişir."
      },
      {
        "day": 7,
        "title": "Etiketleme ve Tadım Defteri",
        "goal": "Şeker-meyve oranlarını kaydedip hediye kavanozu hazırlamak",
        "duration_minutes": 15,
        "activity": "Kavanozlara tarih ve içerik etiketi yapıştır, en iyi tarifi tarif defterine işle."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde tam kıvamında reçel yapımı püf noktaları (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=re%C3%A7el%20yap%C4%B1m%C4%B1%20p%C3%BCf%20noktalar%C4%B1%20k%C4%B1vam%20testi",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Homemade fruit jam pectin and canning basics (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=homemade%20fruit%20jam%20pectin%20set%20test%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Reçeli koyulaşsın diye gereğinden fazla kaynatıp karamelize olmuş, sertleşmiş ağda elde etmek.",
      "Dar ve derin tencere kullanıp buharın hızlı uçmasını engelleyerek meyveyi ezmek.",
      "Kullanılmış yamuk kapakları tekrar takıp kavanozun hava almasına sebep olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Reçellerin ya çok cıvık kalması ya da taş gibi sertleşmesi.",
        "solution": "Göz kararı yerine ilk denemelerde mutlaka soğuk tabak testini her 3 dakikada bir tekrarla."
      },
      {
        "reason": "Kilolarca meyve ayıklamanın yorucu gelmesi.",
        "solution": "Tek seferde 500 g–1 kg meyveyle tek kavanozluk mikro partiler yaparak keyifle ilerle."
      },
      {
        "reason": "Kavanozların bir süre sonra üstten küflenmesi.",
        "solution": "Kavanoz ağızlarını temiz peçeteyle silip her seferinde sıfır metal kapak kullan."
      }
    ]
  },
  "peynir-yapimi": {
    "shortDescription": "Sütün sıcaklığını, mayasını ve süzülme süresini yöneterek kendi mutfağında taze lor, beyaz peynir ve mozzarella üretebilirsin. Sabır ve hijyenle sütün katılaşıp pıhtıya dönüşmesini izlemek büyüleyicidir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.55,
      "physical_movement": 0.2,
      "discovery_curation": 0.8,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 500,
      "starter_kit": [
        {
          "item": "Sıvı peynir mayası (şirden/mikrobiyal) ve başlangıç kültürü",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Buzdolabında saklanan taze maya pıhtı tutma başarısını garantiler."
        },
        {
          "item": "Hassas sıvı/süt termometresi",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Peynircilikte 2 derecelik fark bile pıhtı yapısını değiştirir."
        },
        {
          "item": "Peynir süzme tülbenti ve delikli baskı kalıbı",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Sık dokulu tülbent telemenin taşmadan süzülmesini sağlar."
        },
        {
          "item": "Günlük pastörize veya çiğ tam yağlı süt (5 litre)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "UHT kutu sütlerle pıhtı oluşmaz; mutlaka günlük veya çiğ süt kullan."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mayasız İlk Taze Süt Loru ve Otlu Süzme Peynir",
      "duration_minutes": 30,
      "materials_needed": "2 litre günlük tam yağlı süt, 4 yemek kaşığı üzüm sirkesi veya limon suyu, yarım çay kaşığı kaya tuzu, tülbent, süzgeç",
      "home_alternative": "Peynir kalıbın yoksa temiz bir mutfak tülbendini kevgirin içine serip üzerine su dolu küçük bir tencere ağırlık olarak koyabilirsin.",
      "steps": [
        "Çelik tencerede sütü orta ateşte ara ara karıştırarak 88–90°C'ye (kenarları köpüklenmeye başladığı ana) ısıt.",
        "Ocağı kapatıp tuzu ve sirkeyi yavaşça ekleyerek tahta kaşıkla sadece 3–4 tur çevir.",
        "10 dakika boyunca yeşilimsi peynir altı suyunun ayrışmasını ve beyaz pıhtıların toplanmasını bekle.",
        "Pıhtıları tülbent serili süzgece kepçeyle alıp 15 dakika süzülmeye bırak.",
        "İstersen çörek otu veya taze kekik ekleyip soğuduktan sonra servis et."
      ],
      "success_criterion": "Sütün berrak sarı-yeşil suya ve beyaz, yumuşak, dağılmayan pıhtılara ayrılması.",
      "expected_outcome": "Kahvaltıda veya börekte kullanabileceğin 300–350 gram taze, tatlımsı ev yapımı lor.",
      "safety_note": "Çiğ süt kullanıyorsan sağlığa zararlı bakteriler için sütü önce 72°C'de 15 saniye pastörize edip soğut veya güvenilir günlük pastörize süt tercih et."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Asit Kesimi: Ricotta ve Lor",
        "goal": "Süt proteininin ısı ve asitle pıhtılaşmasını gözlemlemek",
        "duration_minutes": 30,
        "activity": "Günlük sütle limon/sirke kesimi yaparak taze lor çıkar ve kalan peynir altı suyunu sakla."
      },
      {
        "day": 2,
        "title": "Süt Sıcaklığı ve Sterilizasyon",
        "goal": "Termometre okumayı ve ekipman hijyenini oturtmak",
        "duration_minutes": 25,
        "activity": "Tencere, kepçe ve tülbenti kaynat, 35°C mayalama sıcaklığını sabit tutma pratiği yap."
      },
      {
        "day": 3,
        "title": "İlk Mayalı Teleme",
        "goal": "Şirden mayası ile jel kıvamlı pıhtı oluşturup kesmek",
        "duration_minutes": 45,
        "activity": "3 litre sütü 35°C'de mayala, 45 dakika sonra pıhtıyı 2 cm küpler halinde kes."
      },
      {
        "day": 4,
        "title": "Baskı ve Şekillendirme",
        "goal": "Ağırlık koyarak suyu kontrollü uzaklaştırmak",
        "duration_minutes": 35,
        "activity": "Kestiğin telemeyi kalıba al, ters yüz ederek kademeli ağırlıkla 4 saat baskı altında tut."
      },
      {
        "day": 5,
        "title": "Salamura Tuz Dengesi",
        "goal": "İyotsuz kaya tuzu ile peynir altı suyunda salamura kurmak",
        "duration_minutes": 25,
        "activity": "Baskıdan çıkan taze beyaz peyniri %12'lik tuzlu salamura suyuna yatır."
      },
      {
        "day": 6,
        "title": "Sıcak Suda Esnetme (Mozzarella)",
        "goal": "Asitlenmiş telemeyi 75°C suda yoğurup lifli yapı elde etmek",
        "duration_minutes": 40,
        "activity": "Sitrik asit ve mayayla hazırlanan hızlı mozzarella telemesini sıcak suda parlatıp top yap."
      },
      {
        "day": 7,
        "title": "Olgunlaştırma Takibi ve Tadım",
        "goal": "Tuz, nem ve sertlik sonuçlarını kıyaslamak",
        "duration_minutes": 30,
        "activity": "Hafta içi yaptığın lor, taze beyaz peynir ve mozzarellayı tadıp sıcaklık-süre notlarını çıkar."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde beyaz peynir ve lor yapımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20beyaz%20peynir%20yap%C4%B1m%C4%B1%20maya%20s%C4%B1cakl%C4%B1%C4%9F%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Home cheesemaking beginners guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=beginner%20cheesemaking%20at%20home%20curds%20and%20whey",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "UHT uzun ömürlü kutu süt kullanıp sütün neden mayalanmadığına şaşırmak.",
      "Pıhtı kesiminden sonra karıştırırken acele edip tüm proteini una dönüştürmek.",
      "Salamurada iyotlu sofra tuzu kullanıp peynirin dışının erimesine yol açmak."
    ],
    "quit_reasons": [
      {
        "reason": "5 litre sütten çıkan peynir miktarının beklenenden az görünmesi.",
        "solution": "Kalan besleyici peynir altı suyunu (whey) atma; ekmek hamuru veya lor üretiminde kullanarak verimi ikiye katla."
      },
      {
        "reason": "Olgunlaştırma için haftalarca beklemekten sıkılmak.",
        "solution": "İlk aylarda aynı gün veya 2 günde yenebilen lor, labne, hellim ve taze mozzarella çeşitlerine odaklan."
      },
      {
        "reason": "Mayalama sıcaklığını tutturamayıp tutarsız sonuçlar almak.",
        "solution": "Tencereyi kalın bir battaniyeye sararak 45 dakikalık mayalama süresince ısı kaybını önle."
      }
    ]
  },
  "lokum-yapimi": {
    "shortDescription": "Şeker şurubu ve nişasta jölesini sabırla pişirerek geleneksel gül, nar ve fıstıklı lokumları evinde hazırlayabilirsin. Doğru şurup sıcaklığını yakaladığında ipeksi, dişe yapışmayan profesyonel bir doku elde edersin.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.75,
      "creativity": 0.65,
      "physical_movement": 0.35,
      "discovery_curation": 0.55,
      "digital_making": 0.0,
      "relaxation": 0.55,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 280,
      "starter_kit": [
        {
          "item": "Şeker termometresi (yüksek ısı probu)",
          "is_mandatory": true,
          "approx_cost": 340,
          "note": "Şurubu tam 115–118°C aralığında yakalamak lokumun kıvam sırrıdır."
        },
        {
          "item": "Mısır nişastası, toz şeker, krem tartar ve gül/limon aroması",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Krem tartar veya limon tuzu şekerin kristalleşmesini önler."
        },
        {
          "item": "Kare cam veya yapışmaz döküm tepsisi (20x20 cm)",
          "is_mandatory": true,
          "approx_cost": 210,
          "note": "Tepsi tabanını incecik yağlamak ve nişasta serpmek çıkarmayı kolaylaştırır."
        },
        {
          "item": "Kavrulmuş Antep fıstığı, gül yaprağı ve Hindistan cevizi",
          "is_mandatory": false,
          "approx_cost": 320,
          "note": "Klasik lokumları çeşitlendirmek ve kaplamak için harikadır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Küçük Tepsi Nar Sulu ve Limonlu İlk Lokum",
      "duration_minutes": 30,
      "materials_needed": "1 su bardağı taze nar suyu, 1 su bardağı su, 1.5 su bardağı şeker, yarım su bardağı mısır nişastası, yarım çay kaşığı krem tartar, pudra şekeri",
      "home_alternative": "Kare kalıbın yoksa yağlı kâğıt serili küçük bir borcamı da aynı şekilde kullanabilirsin.",
      "steps": [
        "20x20 cm tepsiyi hafifçe sıvı yağla sil ve yağlı kâğıt yerleştirip üzerine nişasta serp.",
        "Bir tencerede şeker, nar suyu ve krem tartarı şeker eriyip şurup hafif koyulaşana dek kaynat.",
        "Ayrı bir kapta nişastayı suyla pürüzsüzce açıp şuruba ince ip gibi akıtarak hızla çırp.",
        "Ocağı en kısığa al ve karışım koyu, parlak, kaşıktan tek parça halinde düşen bir jöle olana kadar sürekli karıştırarak pişir.",
        "Tepsiye döküp üzerini düzle; tamamen soğuyunca nişasta-pudra şekeri serpilmiş tahtada küp küp kes."
      ],
      "success_criterion": "Küp lokumların parmakla bastırıldığında yaylanıp geri eski formuna dönmesi ve ele yapışmaması.",
      "expected_outcome": "Yakut renkli, esnek ve taze meyve aromalı bir kutu dolusu ev yapımı lokum.",
      "safety_note": "Koyu sıcak lokum kütlesi eline sıçrarsa deriye yapışır ve yakar; kalın saplı uzun bir tahta kaşıkla ve kısık ateşte karıştır."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Nişasta Peltesi ve Jelleşme",
        "goal": "Topaksız nişasta açma ve koyulaşma aşamasını tanımak",
        "duration_minutes": 20,
        "activity": "Küçük ölçekli meyveli pelte pişirip nişasta kokusunun ne zaman gittiğini gözlemle."
      },
      {
        "day": 2,
        "title": "Şurup Sıcaklığı (Soft-Ball)",
        "goal": "115°C şurup kıvamını termometre ve soğuk su damlasıyla ölçmek",
        "duration_minutes": 20,
        "activity": "Az miktarda şeker-su şurubunu kaynatıp soğuk suya damlatarak yumuşak top testini öğren."
      },
      {
        "day": 3,
        "title": "Klasik Güllü Lokum Bazı",
        "goal": "Berrak ve esnek sade lokum hamurunu pişirmek",
        "duration_minutes": 40,
        "activity": "Sade şeker şurubu ve nişastayı 40 dakika ağır ağır pişirip gül suyu ile aromalandır."
      },
      {
        "day": 4,
        "title": "Kesim ve Kaplama Tekniği",
        "goal": "Düzgün küpler kesmek ve nemden koruyan kaplama yapmak",
        "duration_minutes": 20,
        "activity": "Dinlenen lokumu nişasta-pudra şekeri karışımında kesip kenarlarını eşitçe kapla."
      },
      {
        "day": 5,
        "title": "Çifte Kavrulmuş Fıstıklı",
        "goal": "Yoğun kütle içine kuruyemişi eşit dağıtmak",
        "duration_minutes": 35,
        "activity": "Ocaktan almadan hemen önce kavrulmuş Antep fıstığı ekleyip rulo veya kare form ver."
      },
      {
        "day": 6,
        "title": "Sarma ve Fitil Lokum",
        "goal": "Lokumu ince tabaka açıp içine fındık ezmesi sararak dilimlemek",
        "duration_minutes": 25,
        "activity": "Nişastalı tezgahta yaydığın ılık lokum tabakasını rulo yapıp soğut."
      },
      {
        "day": 7,
        "title": "Hediye Kutusu ve Saklama",
        "goal": "Nem almadan tazeliğini koruyan sunum hazırlamak",
        "duration_minutes": 15,
        "activity": "Çeşitleri yağlı kâğıt bölmeli kapaklı kutuya dizip nem çekmemesi için serin ortamda sakla."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde gerçek lokum yapımı püf noktaları (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20ger%C3%A7ek%20lokum%20yap%C4%B1m%C4%B1%20p%C3%BCf%20noktalar%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Authentic Turkish delight recipe step by step (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=authentic%20turkish%20delight%20lokum%20recipe%20homemade",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sabırsızlanıp pişirmeyi erken bitirerek çiğ nişasta tadı ve cıvık doku bırakmak.",
      "Nişasta yerine sadece pudra şekeriyle kaplayıp lokumun terlemesine yol açmak.",
      "Yüksek ateşte pişirip tabanı yakmak ve rengi karartmak."
    ],
    "quit_reasons": [
      {
        "reason": "40 dakika boyunca tencerenin başında sürekli karıştırmanın kol yorması.",
        "solution": "Küçük ölçülerle ve yapışmaz tabanlı geniş tencerede çalışarak gereken kuvveti ve süreyi azalt."
      },
      {
        "reason": "Lokumun tepsiden çıkmayıp yırtılması.",
        "solution": "Tepsiye mutlaka pişirme kâğıdı ser ve tabanına bolca nişasta serp."
      },
      {
        "reason": "İkinci günde lokumların sulanıp yapışkanlaşması.",
        "solution": "Buzdolabında değil, 3 birim pudra şekeri + 1 birim nişasta karışımında hava almayan kutuda oda sıcaklığında sakla."
      }
    ]
  },
  "baklava-ve-yufka-acma": {
    "shortDescription": "Oklava ve nişasta uyumuyla arkasından gazete okunabilecek kadar incecik yufkalar açmayı öğrenebilirsin. Kat kat çıtır hamur, sade yağ ve şerbet dengesini yakalamak mutfaktaki en tatmin edici ustalık yolculuklarından biridir.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.95,
      "mental_focus": 0.85,
      "creativity": 0.6,
      "physical_movement": 0.5,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 600,
      "starter_kit": [
        {
          "item": "Uzun ve ince baklava oklavası (80–90 cm)",
          "is_mandatory": true,
          "approx_cost": 260,
          "note": "Kısa oklavayla büyük yufka açmak zordur; ince çap kontrolü artırır."
        },
        {
          "item": "Baklavalık yüksek proteinli un ve mısır/buğday nişastası",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Açma aşamasında un değil nişasta kullanmak yufkayı şeffaflaştırır."
        },
        {
          "item": "Sade yağ (veya tereyağı) ve ceviz/Antep fıstığı",
          "is_mandatory": true,
          "approx_cost": 650,
          "note": "Tereyağının suyunu ve köpüğünü ayırarak sade yağ yapmak hamurlaşmayı önler."
        },
        {
          "item": "Alüminyum veya kalın tabanlı baklava tepsisi",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Isıyı eşit ileten alüminyum tepsi alt katların da çıtır pişmesini sağlar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "4 Katlı Mini Fıstıklı veya Cevizli Bülbül Yuvası",
      "duration_minutes": 30,
      "materials_needed": "150 g un, 1 çay bardağı süt/su karışımı, 1 yemek kaşığı sıvı yağ, nişasta, 60 g sade yağ, yarım su bardağı ceviz, küçük fırın kabı",
      "home_alternative": "Büyük tepsin yoksa küçük bir borcamda sadece 4–5 minik beze açıp katlayarak büzme baklava yapabilirsin.",
      "steps": [
        "Un, su, sıvı yağ ve bir fiske tuzu pürüzsüz hamur olana dek 5 dakika yoğur ve 15 dakika dinlendir.",
        "Hamuru 4 küçük bezeye ayır, bol nişasta ile her birini tabak büyüklüğünde açıp aralarını nişastalayarak üst üste koy.",
        "Dört katı birden ince oklavayla tepsi boyuna gelene kadar ortadan kenarlara doğru bastırmadan büyüt.",
        "Tek bir yufkayı oklavaya sarıp hafifçe büzerek çıkar, içine ceviz serpip halka şeklinde küçük kalıba diz.",
        "Üzerine eritilmiş ılık sade yağ gezdirip 170°C'de altın rengini alana dek pişir ve soğutulmuş şerbeti gezdir."
      ],
      "success_criterion": "Katların birbirinden ayrılıp çıtırdaması ve içinde hamurlaşmış tabaka kalmaması.",
      "expected_outcome": "İncecik açılmış katmanlı, çıtır çıtır 4–6 adet mini ev yapımı baklava.",
      "safety_note": "Sıcak şerbet ve kızgın sade yağ dökme işlemlerinde buhar yanıklarına karşı mesafeli dur ve tepsiyi fırın eldiveniyle tut."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Elastik Hamur Yoğurma",
        "goal": "Gluten ağını geliştirip yırtılmayan beze elde etmek",
        "duration_minutes": 30,
        "activity": "Süt, yumurta ve bir damla sirke/limon suyu ile klasik baklava hamuru yoğurup bezelere ayır."
      },
      {
        "day": 2,
        "title": "Nişastalı Çoklu Açma",
        "goal": "3 bezeyi aynı anda birbirine yapıştırmadan büyütmek",
        "duration_minutes": 40,
        "activity": "Bezeleri aralarına bol nişasta serperek oklavaya sarıp çevirerek inceliğini test et."
      },
      {
        "day": 3,
        "title": "Sade Yağ Hazırlığı",
        "goal": "Tereyağından süt tortusunu ve suyu ayırmak",
        "duration_minutes": 25,
        "activity": "Tereyağını kısık ateşte erit, köpüğünü al ve dipte kalan beyaz suyu dökmeden sarı yağı süz."
      },
      {
        "day": 4,
        "title": "Tek Kat Şöbiyet Katlama",
        "goal": "Keskin kenarlı üçgen ve kare dilimleme pratiği",
        "duration_minutes": 35,
        "activity": "Açtığın yufkaları 8x8 cm karelere kesip içli üçgen şöbiyetler katla."
      },
      {
        "day": 5,
        "title": "Kıvamlı Şerbet Kaynatma",
        "goal": "Şekerlenmeyen ve tatlıyı yumuşatmayan şerbet yapmak",
        "duration_minutes": 25,
        "activity": "1 ölçü suya 1.2 ölçü şeker ve birkaç damla limon suyu ile 20 dakika kıvamlı şerbet kaynat."
      },
      {
        "day": 6,
        "title": "Küçük Tepsi Klasik Baklava",
        "goal": "20 katlı tepsi dizimi ve havuç/kare dilim kesimi",
        "duration_minutes": 50,
        "activity": "Küçük tepside alt ve üst katları eşit dizip keskin bıçakla düzgünce dilimle."
      },
      {
        "day": 7,
        "title": "Ağır Pişirme ve Şerbetleme",
        "goal": "İç katları tam kurutarak pişirip cızırdayan şerbeti vermek",
        "duration_minutes": 40,
        "activity": "165°C'de 50 dakika pişirilen tepsiyi fırından çıkar, sıcak-ılık dengesiyle şerbetle."
      }
    ],
    "learning_resources": [
      {
        "title": "El açması baklava yufkası nasıl açılır (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=el%20a%C3%A7mas%C4%B1%20baklava%20yufkas%C4%B1%20nas%C4%B1l%20a%C3%A7%C4%B1l%C4%B1r",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Homemade phyllo dough stretching technique (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=homemade%20phyllo%20dough%20baklava%20rolling%20technique",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Hamuru yeterince dinlendirmeden açmaya çalışıp lastik gibi geri çekmesine neden olmak.",
      "Tereyağını köpüğünü ve suyunu ayırmadan döküp fırında siyah yanık lekeler oluşturmak.",
      "Fırını yüksek ısıda tutup dışını yakarken iç katmanları çiğ bırakmak."
    ],
    "quit_reasons": [
      {
        "reason": "İlk denemelerde yufkanın yırtılması ve yuvarlak açılmaması.",
        "solution": "Baklava tepsisinde kenar artıkları zaten ara katlarda kullanıldığı için şekle değil sadece inceliğe odaklan."
      },
      {
        "reason": "40 kat açmanın bütün bir günü almasından çekinmek.",
        "solution": "Küçük tepside 5'er bezeyi aynı anda açarak veya tek katlı burma/bülbül yuvası yaparak 1 saatte bitir."
      },
      {
        "reason": "Şerbetten sonra çıtırlığın ertesi gün kaybolması.",
        "solution": "Tatlının üzerine asla kapak veya streç kapatma; hava alan bir kapta oda sıcaklığında beklet."
      }
    ]
  },
  "kurabiye-tasarimi": {
    "shortDescription": "Yayılma yapmayan tereyağlı kurabiye tabanlarının üzerine royal icing ile minyatür tablolar çizebilirsin. Kıvam kontrolü ve ince hat çalışması pastacılığı yenilebilir bir illüstrasyon sanatına dönüştürür.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.9,
      "mental_focus": 0.85,
      "creativity": 0.95,
      "physical_movement": 0.15,
      "discovery_curation": 0.45,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 350,
      "starter_kit": [
        {
          "item": "Pudra şekeri, yumurta akı tozu (meringue powder) ve jel gıda boyaları",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Sıvı yerine jel boya kullanmak icing kıvamının sulanmasını engeller."
        },
        {
          "item": "Tek kullanımlık sıkma torbaları ve ince metal duylar (No. 1–2)",
          "is_mandatory": true,
          "approx_cost": 220,
          "note": "Duy olmadan torba ucunu çok küçük keserek de başlayabilirsin."
        },
        {
          "item": "Paslanmaz kurabiye kalıpları ve kurabiye hamuru malzemeleri",
          "is_mandatory": true,
          "approx_cost": 320,
          "note": "Düz şekilli büyük kalıplar boyama alanı sağlar."
        },
        {
          "item": "Döner kurabiye tablası ve scriber (hava kabarcığı) iğnesi",
          "is_mandatory": false,
          "approx_cost": 250,
          "note": "Kürdan da scriber iğnesi yerine aynı işi görür."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Islak Üzerine Islak (Wet-on-Wet) Kalpli Kurabiye",
      "duration_minutes": 30,
      "materials_needed": "4 adet düz şekilli soğumuş şeker kurabiyesi, 200 g elenmiş pudra şekeri, 1 yemek kaşığı meringue tozu (veya pastörize yumurta akı), su, 2 jel boya, 2 sıkma torbası, kürdan",
      "home_alternative": "Kurabiye pişirmeye vaktin yoksa hazır sade pötibör bisküvilerin düz arka yüzünde icing kıvamı ve desen çalışması yapabilirsin.",
      "steps": [
        "Pudra şekeri, meringue tozu ve suyu kaşık kaşık ekleyerek 12 saniyede pürüzsüzleşen akışkan beyaz icing hazırla; küçük bir kısmını kırmızı veya pembe jel boya ile renklendir.",
        "Sıkma torbalarının ucunu 1–2 mm kes ve uçlarını mandalla kilitle.",
        "Beyaz icing ile kurabiyenin dış sınırından 2 mm içeride bir çerçeve çizip hemen içini doldur ve kurabiyeyi hafifçe sallayarak düzle.",
        "Dolgu henüz ıslakken renkli icingden çizgi boyunca küçük noktalar bırak.",
        "Kürdanı noktaların tam ortasından tek yöne çekerek kalp zinciri deseni oluştur ve açık havada kurumaya bırak."
      ],
      "success_criterion": "Yüzeyin parlak, taşmasız kuruması ve desen hatlarının pürüzsüz kalması.",
      "expected_outcome": "Özel gün hediyesi şıklığında 4 adet parlak yüzeyli desenli tasarım kurabiye.",
      "safety_note": "Çiğ yumurta akı yerine güvenli kullanım için meringue tozu veya pastörize yumurta akı tercih et; gıda boyası kuruduktan sonra yenilebilir."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Yayılmayan Kurabiye Hamuru",
        "goal": "Keskin kenarlı düz yüzeyli kurabiye pişirmek",
        "duration_minutes": 30,
        "activity": "Tereyağlı şeker kurabiye hamurunu iki yağlı kâğıt arasında 6 mm açıp soğutarak pişir."
      },
      {
        "day": 2,
        "title": "Icing Kıvam Testleri",
        "goal": "Saniye testiyle çerçeve (stiff) ve dolgu (flood) kıvamını ayırt etmek",
        "duration_minutes": 25,
        "activity": "Kâseye bıçakla çizgi çekip çizginin kaç saniyede kaybolduğunu ölçerek 2 farklı kıvam hazırla."
      },
      {
        "day": 3,
        "title": "Çizgi Kontrolü ve Yazı",
        "goal": "Torbayı havada tutarak düz çizgi ve kavis çekmek",
        "duration_minutes": 25,
        "activity": "Yağlı kâğıt şablonu üzerinde düz çizgiler, dalgalar ve harfler sıkma pratiği yap."
      },
      {
        "day": 4,
        "title": "Tek Renk Dolgu ve Kurutma",
        "goal": "Hava kabarcıksız, taşmayan pürüzsüz zemin oluşturmak",
        "duration_minutes": 25,
        "activity": "4 kurabiyeyi tek renkte kaplayıp kürdanla köşelere dağıtarak dümdüz zemin elde et."
      },
      {
        "day": 5,
        "title": "Islak Üzerine Islak Desenler",
        "goal": "Mermer efekti, puantiye ve çiçek dokusu vermek",
        "duration_minutes": 25,
        "activity": "Zemin kurumadan kontrast renklerle damla ve ebru desenleri çalış."
      },
      {
        "day": 6,
        "title": "Katmanlı Kabartma Detaylar",
        "goal": "Kuruyan zeminin üzerine boyutlu detay eklemek",
        "duration_minutes": 25,
        "activity": "Bir gün önce kuruttuğun kurabiyelerin üzerine yaprak, dantel veya harf kabartması yap."
      },
      {
        "day": 7,
        "title": "Temalı 4'lü Hediye Seti",
        "goal": "Renk paleti uyumlu küçük bir koleksiyon çıkarmak",
        "duration_minutes": 30,
        "activity": "Aynı renk tonlarında 4 kurabiye tasarlayıp kurutarak şeffaf poşetlerde paketle."
      }
    ],
    "learning_resources": [
      {
        "title": "Royal icing kurabiye süsleme başlangıç (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=royal%20icing%20kurabiye%20s%C3%BCsleme%20k%C4%B1vam%20ayar%C4%B1",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Royal icing cookie decorating consistency guide (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=royal%20icing%20consistency%20guide%20beginners%20cookies",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Pudra şekerini elemeden kullanıp sıkma torbasının ucunun sürekli tıkanmasına yol açmak.",
      "Kurabiyeler henüz ılıkken süslemeye başlayıp yağın icingi eritmesine sebep olmak.",
      "İç dolgunun üstü tamamen kabuk bağlamadan ikinci kat detayları sıkıp renklerin karışmasına yol açmak."
    ],
    "quit_reasons": [
      {
        "reason": "Icing kıvamını su eklerken sürekli fazla kaçırıp cıvık hale getirmek.",
        "solution": "Suyu bardaktan değil sprey şişesiyle veya çay kaşığı ucuyla damla damla ekle."
      },
      {
        "reason": "Tek bir parti için hem hamur yoğurup hem 5 renk hazırlamanın yorucu olması.",
        "solution": "Kurabiyeleri bir gün önce pişirip dondurucuya at; ertesi gün sadece 2 renkle süslemeye odaklan."
      },
      {
        "reason": "Ellerin titreyip düz çizgi çekememek.",
        "solution": "Torbanın ucunu kurabiyeye değdirmek yerine 1 cm yukarıda tutup elini masaya yaslayarak ipi serbest bırak."
      }
    ]
  },
  "alkolsuz-kokteyl-tasarimi": {
    "shortDescription": "Taze otlar, baharatlı ev yapımı şuruplar ve narenciye asiditesiyle karmaşık tat katmanlarına sahip alkolsüz kokteyller (mocktail) tasarlayabilirsin. Tatlı, ekşi, acı ve aromatik dengeyi bardakta kurmak misafir ağırlamayı şölene çevirir.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.8,
      "mental_focus": 0.55,
      "creativity": 0.9,
      "physical_movement": 0.25,
      "discovery_curation": 0.85,
      "digital_making": 0.0,
      "relaxation": 0.7,
      "social_connection": 0.9
    },
    "budget_fix": {
      "monthly_recurring_min": 450,
      "starter_kit": [
        {
          "item": "Paslanmaz kokteyl çalkalayıcı (shaker) ve ölçü kabı (jigger)",
          "is_mandatory": true,
          "approx_cost": 450,
          "note": "Ölçü kabı tutarlı tat dengesi yakalamanın en hızlı yoludur."
        },
        {
          "item": "Ahşap ezme tokmağı (muddler) ve uzun bar kaşığı",
          "is_mandatory": true,
          "approx_cost": 200,
          "note": "Nane, fesleğen ve meyvelerin aromasını ezmeden çıkarmak için gerekir."
        },
        {
          "item": "Taze lime, limon, nane, zencefil, maden suyu ve şeker",
          "is_mandatory": true,
          "approx_cost": 300,
          "note": "Asidik, tatlı ve aromatik temel paleti kurar."
        },
        {
          "item": "Büyük küp buz kalıbı ve ince tel süzgeç (fine strainer)",
          "is_mandatory": false,
          "approx_cost": 220,
          "note": "Büyük buz daha yavaş eriyerek içeceği sulandırmaz."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Salatalıklı ve Fesleğenli Ferahlatıcı Fizz",
      "duration_minutes": 15,
      "materials_needed": "3 ince dilim salatalık, 4 yaprak taze fesleğen, 20 ml taze lime/limon suyu, 15 ml şeker şurubu (veya bal), maden suyu, buz, shaker",
      "home_alternative": "Shaker'ın yoksa vidalı kapaklı temiz bir cam kavanozda çalkalayıp mutfak süzgecinden geçirebilirsin.",
      "steps": [
        "Shaker'ın içine salatalık dilimleri ve fesleğen yapraklarını koyup tokmakla nazikçe 3–4 kez bastır.",
        "Taze sıkılmış limon suyunu ve şeker şurubunu ölçerek ekle.",
        "Shaker'ı ağzına kadar buzla doldurup dış yüzeyi buzlanana kadar 12 saniye kuvvetlice çalkala.",
        "İçinde taze buz bulunan uzun bardağa ince süzgeçten süzerek dök.",
        "Üzerini soğuk maden suyuyla tamamlayıp bir salatalık şeridi ve fesleğen ucuyla süsle."
      ],
      "success_criterion": "Tatlılık, ekşilik ve bitki aromasının birbirini bastırmadan ferah bir bitiş sunması.",
      "expected_outcome": "Restoran kalitesinde, berrak yeşil tonlu ve dengeli köpüklü bir alkolsüz kokteyl.",
      "safety_note": "Shaker'ın içine asla gazlı içecek (maden suyu, tonik) koyup çalkalama; basınçla kapak patlayabilir. Gazlıyı her zaman sonradan bardağa ekle."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Basit Şurup ve Asit Dengesi",
        "goal": "1:1 şeker şurubu hazırlayıp ekşi-tatlı oranını test etmek",
        "duration_minutes": 15,
        "activity": "Sade ve zencefilli iki küçük şişe şurup kaynatıp buzlu limonata üzerinde oran dene."
      },
      {
        "day": 2,
        "title": "Ezme (Muddling) ve Çift Süzme",
        "goal": "Meyve ve ot aromalarını posa bırakmadan çıkarmak",
        "duration_minutes": 15,
        "activity": "Çilek ve fesleğenli bir içeceği çalkalayıp ince süzgeçten berrakça geçir."
      },
      {
        "day": 3,
        "title": "Bitki ve Baharat İnfüzyonu",
        "goal": "Çay, hibiskus veya kakule ile derin tat katmanı eklemek",
        "duration_minutes": 20,
        "activity": "Demlenmiş soğuk hibiskus çayı ile narlı ve tarçınlı akşam kokteyli kur."
      },
      {
        "day": 4,
        "title": "Bitter ve Kompleks Tatlar",
        "goal": "Tonik, greyfurt veya demlenmiş yeşil çay ile şekeri dengelemek",
        "duration_minutes": 15,
        "activity": "Soğuk demlenmiş espresso veya yeşil çayı tonik ve portakal kabuğu yağıyla birleştir."
      },
      {
        "day": 5,
        "title": "Köpük ve Doku (Aquafaba)",
        "goal": "İçecek üzerinde ipeksi köpük tacı oluşturmak",
        "duration_minutes": 20,
        "activity": "Nohut suyu (aquafaba) ile buzsuz kuru çalkalama ve buzlu çalkalama tekniğini uygula."
      },
      {
        "day": 6,
        "title": "Garnitür ve Bardak Kenarı (Rim)",
        "goal": "Sunumu görsel olarak öne çıkarmak",
        "duration_minutes": 15,
        "activity": "Bardak kenarını sumaklı tuzla kapla, portakal kabuğu burma (twist) ve nane vuruşu yap."
      },
      {
        "day": 7,
        "title": "Kişisel 3'lü Tadım Menüsü",
        "goal": "Ekşi, baharatlı ve kremamsı üç özgün reçete yazmak",
        "duration_minutes": 25,
        "activity": "Hafta boyunca en sevdiğin tatları birleştirip arkadaşlarına veya kendine mini bir menü sun."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde alkolsüz kokteyl mocktail tarifleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=alkols%C3%BCz%20kokteyl%20mocktail%20tarifleri%20evde",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Zero proof mocktail balance and syrups (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=mocktail%20mixology%20basics%20syrups%20balance",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Ölçü kabı kullanmadan göz kararı şurup döküp aşırı tatlı içecekler yapmak.",
      "Az buzla çalkalayıp içeceği hızlıca eriyen ılık suya çevirmek.",
      "Gazlı içeceği shaker içinde çalkalamaya çalışmak."
    ],
    "quit_reasons": [
      {
        "reason": "Her tarif için farklı şurup ve egzotik meyve almanın masraflı görünmesi.",
        "solution": "Sadece limon, nane, maden suyu ve iki temel ev yapımı şurupla onlarca farklı kombinasyon üret."
      },
      {
        "reason": "Alkolsüz kokteyllerin sadece meyve suyu karışımı gibi basit tatması.",
        "solution": "Tuz, karabiber, acı biber, biberiye veya demlenmiş siyah/yeşil çay ekleyerek damakta derinlik yarat."
      },
      {
        "reason": "Her seferinde bulaşık çıkmasından üşenmek.",
        "solution": "Hafta içi şurupları hazır şişede tutup sadece çalkalayıcıyı suyla çalkalayıp geç."
      }
    ]
  },
  "latte-art": {
    "shortDescription": "Doğru buhar açısıyla mikro köpük haline getirdiğin sütü espresso kremasının üzerine akıtarak kalp, lale ve rozetta desenleri çizebilirsin. Saniyelik bilek hareketleri ve akış hızı kontrolü her sabah kahveni küçük bir ritüele dönüştürür.",
    "difficulty": "Zor",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.85,
      "creativity": 0.8,
      "physical_movement": 0.25,
      "discovery_curation": 0.55,
      "digital_making": 0.0,
      "relaxation": 0.6,
      "social_connection": 0.65
    },
    "budget_fix": {
      "monthly_recurring_min": 750,
      "starter_kit": [
        {
          "item": "Ev tipi buhar çubuklu espresso makinesi",
          "is_mandatory": true,
          "approx_cost": 5500,
          "note": "Gerçek ipeksi mikro köpük için basınçlı buhar çubuğu gerekir."
        },
        {
          "item": "Dar ağızlı paslanmaz süt potu (350 ml pitcher)",
          "is_mandatory": true,
          "approx_cost": 420,
          "note": "Tek kişilik fincanlarda 350 ml pot akışı çok daha rahat kontrol ettirir."
        },
        {
          "item": "Geniş ağızlı yuvarlak tabanlı porselen latte fincanları (2 adet)",
          "is_mandatory": true,
          "approx_cost": 380,
          "note": "Kavisli dip sütü dökerken akımın yüzeye düzgün çıkmasını sağlar."
        },
        {
          "item": "Taze kavrulmuş espresso çekirdeği ve süt termometresi",
          "is_mandatory": false,
          "approx_cost": 550,
          "note": "Taze çekirdek bol krema verir, bu da desenin kontrastını belirginleştirir."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Mutfakta İlk Simetrik Beyaz Kalp Deseni",
      "duration_minutes": 20,
      "materials_needed": "1 shot espresso (veya yoğun kahve), 150 ml soğuk tam yağlı süt, 350 ml süt potu, geniş fincan",
      "home_alternative": "Espresso makinen yoksa kahve yerine kakaolu su ve buhar çubuğu yerine French press ile 30 saniye hızlıca pompaladığın sıcak süt üzerinden kalp dökme pratiği yapabilirsin.",
      "steps": [
        "Geniş ağızlı fincana taze espressonu çek ve kremasını korumak için fincanı hafifçe salla.",
        "Soğuk sütü buhar çubuğuyla ilk 3 saniye hafif kâğıt yırtılma sesi duyarak havalandır, sonra girdap oluşturarak 60°C'ye ısıt.",
        "Potu tezgâha hafifçe vurup döndürerek ıslak boya parlaklığında süt elde et.",
        "Fincanı 45 derece eğ, 5 cm yukarıdan ince bir akışla kahvenin merkezine süt dökerek tabanı kur.",
        "Fincan yarıyı geçtiğinde potun ucunu kahve yüzeyine yaklaştırıp akışı hızlandır; beyaz daire büyüyünce potu kaldırıp ince çizgiyle ortadan kes."
      ],
      "success_criterion": "Yüzeyde kabarcıksız parlak bir köpük ve net kenarlı simetrik bir kalp formu görmek.",
      "expected_outcome": "İpeksi dokulu, kadifemsi köpüklü ve üzerinde net kalp deseni olan bir latte fincanı.",
      "safety_note": "Buhar çubuğu çalışırken metal boruya çıplak elle dokunma; her kullanım sonrası çubuğu ıslak bezle silip 1 saniye boş buhar püskürt."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Su ve Deterjanla Girdap Pratiği",
        "goal": "Süt harcamadan buhar çubuğu derinliğini ve açısını ezberlemek",
        "duration_minutes": 20,
        "activity": "Soğuk suya 1 damla deterjan koyup pürüzsüz süt köpüğü dokusu elde edene kadar 5 tur çalış."
      },
      {
        "day": 2,
        "title": "Mikro Köpük Sıcaklık Kontrolü",
        "goal": "60–65°C ideal tatlılık sıcaklığını el hissiyle tanımak",
        "duration_minutes": 25,
        "activity": "Gerçek süt ve termometre ile köpürtme yapıp ıslak boya kıvamını yakala."
      },
      {
        "day": 3,
        "title": "Yükseklik ve Akış Hızı (Keşiş Başı)",
        "goal": "Fincan merkezine temiz bir beyaz daire oturtmak",
        "duration_minutes": 25,
        "activity": "Kakaolu su veya espresso üzerinde tek büyük beyaz yuvarlak (monk's head) dök."
      },
      {
        "day": 4,
        "title": "Kalp Kesimi (Pull-Through)",
        "goal": "Daireyi ortadan ince çizgiyle kesip kalbe dönüştürmek",
        "duration_minutes": 25,
        "activity": "İki fincan üst üste tam ortadan kesme yüksekliğini ayarlayarak kalp çalış."
      },
      {
        "day": 5,
        "title": "İkili ve Üçlü Lale (Tulip)",
        "goal": "Döküp durma ve ileri itme ritmini öğrenmek",
        "duration_minutes": 30,
        "activity": "Süt akışını kesip tekrar başlatarak 3 katlı lale yapraklarını üst üste it."
      },
      {
        "day": 6,
        "title": "Bilek Salınımı ve Rozetta",
        "goal": "Potu ritmik sallayarak yapraklı dalga deseni çıkarmak",
        "duration_minutes": 30,
        "activity": "Geriden öne yavaşça çekilirken bileğini hafifçe sağa-sola sallayarak ilk rozettanı dene."
      },
      {
        "day": 7,
        "title": "Sabah Kahvesi Vitrin Çekimi",
        "goal": "Tutarlı krema, süt parlaklığı ve simetriyi birleştirmek",
        "duration_minutes": 25,
        "activity": "En güvendiğin deseni temiz bir fincana döküp kontrastını değerlendir."
      }
    ],
    "learning_resources": [
      {
        "title": "Latte art nasıl yapılır süt köpürtme (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=latte%20art%20nas%C4%B1l%20yap%C4%B1l%C4%B1r%20s%C3%BCt%20k%C3%B6p%C3%BCrtme",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Latte art milk steaming and pouring tutorial (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=latte%20art%20milk%20steaming%20pouring%20tutorial%20beginners",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Sütü aşırı köpürtüp sıvı ile köpüğün fincanda ayrışmasına yol açmak.",
      "Fincanı düz tutup potun ucunu yüzeye yaklaştıramadığın için sütü kahvenin altına gömmek.",
      "Sütü ısıttıktan sonra potu tezgâhta bekletip köpüğün üste çıkmasına izin vermek."
    ],
    "quit_reasons": [
      {
        "reason": "Her denemede bir fincan kahve ve süt tüketmenin masraflı ve kafein yüklü olması.",
        "solution": "Pratik turlarını kahve yerine bir tutam kakao + sıcak su karışımı ve deterjanlı su ile yaparak maliyeti sıfırla."
      },
      {
        "reason": "Ev tipi makinenin buhar gücünün yetersiz kalıp kaba köpük üretmesi.",
        "solution": "Buhar ucundaki kalın plastik dış kılıfı (panarello) çıkarabiliyorsan çıkarıp daha küçük süt miktarıyla çalış."
      },
      {
        "reason": "Aylarca uğraşmadan rozetta çıkmayacağını düşünüp heves kaybetmek.",
        "solution": "İlk 2 hafta sadece kusursuz simetrik kalp dökmeye odaklan; diğer tüm desenler kalbin türevidir."
      }
    ]
  },
  "baharat-harmanlama": {
    "shortDescription": "Tane baharatları kuru tavada kavurup havanda ezerek köri, garam masala, zahter veya kendi imza et/sebze harmanlarını üretebilirsin. Kokuların ısıtılınca nasıl açıldığını keşfetmek günlük yemeklerine bambaşka bir derinlik katar.",
    "difficulty": "Kolay",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.85,
      "mental_focus": 0.65,
      "creativity": 0.85,
      "physical_movement": 0.25,
      "discovery_curation": 0.9,
      "digital_making": 0.0,
      "relaxation": 0.75,
      "social_connection": 0.45
    },
    "budget_fix": {
      "monthly_recurring_min": 250,
      "starter_kit": [
        {
          "item": "Ağır taş veya döküm havan",
          "is_mandatory": true,
          "approx_cost": 350,
          "note": "Ezme işlemi ısıtmadan uçucu yağları ortaya çıkarır; mermer veya granit havan kaymaz."
        },
        {
          "item": "Tane baharat paketi (kimyon, kişniş, karabiber, sumak, kakule)",
          "is_mandatory": true,
          "approx_cost": 280,
          "note": "Öğütülmüş yerine tane baharat almak aromayı aylarca korur."
        },
        {
          "item": "Hava sızdırmaz küçük cam baharat kavanozları (4 adet)",
          "is_mandatory": true,
          "approx_cost": 160,
          "note": "Işık ve nemden korumak için kapalı dolapta sakla."
        },
        {
          "item": "Elektrikli baharat öğütücü ve 0.1 g hassas terazi",
          "is_mandatory": false,
          "approx_cost": 750,
          "note": "Büyük partilerde homojen toz elde etmek için kullanışlıdır."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Kavrulmuş Kimyon ve Kişnişli Ev Yapımı Taco/Fajita Harmanı",
      "duration_minutes": 20,
      "materials_needed": "2 tatlı kaşığı tane kimyon, 2 tatlı kaşığı tane kişniş, 1 tatlı kaşığı tane karabiber, 1 tatlı kaşığı tatlı toz biber, 1 çay kaşığı kekik, yarım çay kaşığı sarımsak tozu, tava, havan",
      "home_alternative": "Havanın yoksa kavrulmuş tane baharatları iki kâğıt havlu arasına alıp ağır bir tava tabanıyla ezebilirsin.",
      "steps": [
        "Kuru ve yağsız küçük bir tavayı orta-kısık ateşte ısıtıp tane kimyon, kişniş ve karabiberi ekle.",
        "Tavayı sürekli sallayarak baharatlar hafifçe renk alıp yoğun koku yayana kadar yaklaşık 2 dakika kavur.",
        "Sıcak baharatları yanmaması için hemen düz bir tabağa alıp 3 dakika oda sıcaklığına soğut.",
        "Soğuyan taneleri havana koyup ince toz haline gelene kadar dairesel hareketle ez.",
        "İçine toz biber, kurutulmuş kekik ve sarımsak tozunu ekleyip karıştırarak küçük cam kavanoza doldur."
      ],
      "success_criterion": "Karışımın keskin, taze ve yanık kokusu olmayan katmanlı bir aroma vermesi.",
      "expected_outcome": "Tavuk, sebze ve bakliyat yemeklerini tek kaşıkla dönüştüren bir kavanoz taze baharat harmanı.",
      "safety_note": "Acı biber veya karabiber ezerken tozların gözüne ve burnuna kaçmaması için yüzünü havana yaklaştırma ve sonrasında ellerini yıka."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Kuru Kavurma ve Ezme Farkı",
        "goal": "Toz ile taze kavrulup dövülmüş tane arasındaki aroma farkını kavramak",
        "duration_minutes": 15,
        "activity": "Kimyon, kişniş ve karabiberi kavurup ezerek sade patates veya yumurta üzerinde tadım yap."
      },
      {
        "day": 2,
        "title": "Sıcak Baharatlar: Garam Masala",
        "goal": "Tarçın, karanfil, kakule gibi tatlı-sıcak notaları dengelemek",
        "duration_minutes": 20,
        "activity": "Kakule tohumlarını kabuğundan çıkarıp tarçın ve karabiberle küçük bir kavanoz garam masala hazırla."
      },
      {
        "day": 3,
        "title": "Ekşi ve Otsu: Levanten Zahter",
        "goal": "Sumak asiditesi, kavrulmuş susam ve dağ kekiğini buluşturmak",
        "duration_minutes": 15,
        "activity": "Susamı ayrı kavurup kekik, sumak ve tuzla kahvaltılık zeytinyağı bandırma harmanı yap."
      },
      {
        "day": 4,
        "title": "Dumanlı Kuru Marinat (BBQ Rub)",
        "goal": "Esmer şeker, isli toz biber ve hardal tohumuyla kabuk oluşturmak",
        "duration_minutes": 15,
        "activity": "Fırın sebzeleri ve etler için tatlı-tuzlu dengeli bir kuru baharat karışımı kar."
      },
      {
        "day": 5,
        "title": "Kuzey Afrika Acısı: Harissa veya Dukkah",
        "goal": "Fındık/susam gibi kuruyemişlerle kıtır baharat dokusu kurmak",
        "duration_minutes": 20,
        "activity": "Kavrulmuş fındık, susam, kişniş ve kimyonu iri kırımlı Mısır dukkahı olarak döv."
      },
      {
        "day": 6,
        "title": "Kendi İmza Çorba/Sebze Karışımın",
        "goal": "Notlara göre özgün bir oran formülü oluşturmak",
        "duration_minutes": 20,
        "activity": "Sevdiğin 5 baharatı gram veya çay kaşığı oranıyla tartıp kendi reçeteni kaydet."
      },
      {
        "day": 7,
        "title": "Havan Bakımı ve Etiketleme",
        "goal": "Koku transferini önlemek ve harmanları arşivlemek",
        "duration_minutes": 15,
        "activity": "Havanı iri tuzla temizle, kavanozlara tarih ve kullanım önerisi etiketi yapıştır."
      }
    ],
    "learning_resources": [
      {
        "title": "Evde baharat karışımı hazırlama havan kullanımı (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=evde%20baharat%20kar%C4%B1%C5%9F%C4%B1m%C4%B1%20yap%C4%B1m%C4%B1%20tane%20kavurma",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "How to toast and blend whole spices (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=how%20to%20toast%20and%20grind%20whole%20spices%20blends",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Farklı boyuttaki baharatları (örneğin iri tarçın kabuğu ile minik hardal tohumunu) aynı anda kavurup küçükleri yakmak.",
      "Kavurduktan sonra sıcak tavada bırakıp kendi ısısıyla kararmasına yol açmak.",
      "Karışımlara tuz ekleyip nem çekerek topaklanmasına neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Çok sayıda nadir baharat alıp dolabın dolup taşması.",
        "solution": "Sadece 6 temel tane baharatla (kimyon, kişniş, karabiber, rezene, kakule, sumak) başla; çoğu klasik harman bunlardan türer."
      },
      {
        "reason": "Sert kabuklu baharatları el havanında ezmenin yorucu gelmesi.",
        "solution": "Önce havan elini yukarıdan aşağı vurarak kabukları kır, ardından dairesel öğütme hareketine geç."
      },
      {
        "reason": "Hazırlanan harmanların hangi yemekte kullanılacağını unutmak.",
        "solution": "Kavanozun üzerine sadece isim değil 'fırın patates & tavuk' gibi kullanım etiketi yaz."
      }
    ]
  },
  "yemek-sunumu": {
    "shortDescription": "Evde pişirdiğin günlük yemekleri bile renk kontrastı, yükseklik, negatif alan ve sos çizgileriyle şef tabaklarına dönüştürebilirsin. Görsel estetik kuralları mutfak pratiğiyle birleştiğinde yemeğin lezzeti de gözünde iki katına çıkar.",
    "difficulty": "Orta",
    "requires_screen": false,
    "motivation": {
      "tangible_making": 0.75,
      "mental_focus": 0.7,
      "creativity": 0.95,
      "physical_movement": 0.15,
      "discovery_curation": 0.6,
      "digital_making": 0.0,
      "relaxation": 0.65,
      "social_connection": 0.75
    },
    "budget_fix": {
      "monthly_recurring_min": 200,
      "starter_kit": [
        {
          "item": "İnce uçlu paslanmaz şef sunum cımbızı",
          "is_mandatory": true,
          "approx_cost": 240,
          "note": "Mikro yeşillikleri ve hassas parçaları el değmeden yerleştirmeyi sağlar."
        },
        {
          "item": "İnce uçlu sos sıkma şişesi ve tabak çizme kaşığı",
          "is_mandatory": true,
          "approx_cost": 180,
          "note": "Temiz sos noktaları ve kaşık çekmesi (swoosh) için idealdir."
        },
        {
          "item": "Geniş ve sade mat seramik sunum tabağı (2 adet)",
          "is_mandatory": true,
          "approx_cost": 360,
          "note": "Desensiz mat tabaklar yemeğin renklerini ön plana çıkarır."
        },
        {
          "item": "Paslanmaz porsiyon şekillendirme çemberi (ring mold)",
          "is_mandatory": false,
          "approx_cost": 190,
          "note": "Pilav, salata veya püreyi düzgün silindir formda dik tutar."
        }
      ]
    },
    "first_try_guide": {
      "task_title": "Üç Katmanlı Yükseklik ve Sos Yaylı Kahvaltı/Öğle Tabağı",
      "duration_minutes": 20,
      "materials_needed": "Düz açık renkli tabak, 2 yemek kaşığı süzme yoğurt (veya humus/püre), haşlanmış veya kızarmış sebze/yumurta, taze dereotu/maydanoz, zeytinyağı, kaşık",
      "home_alternative": "Sunum cımbızın yoksa iki ince yemek çubuğu veya küçük temiz bir kaşığın ucuyla yeşillikleri yerleştirebilirsin.",
      "steps": [
        "Tabağın tam merkezinin hafif yanına 2 yemek kaşığı süzme yoğurdu bırak.",
        "Yemek kaşığının sırtını yoğurdun ortasına hafifçe bastırıp kavisli bir hilal çizerek sağa doğru çek.",
        "Oluşan boşluğun içine ana yemeği (örneğin köz sebze veya poşe yumurta) alçaktan yükseğe katmanlayarak yerleştir.",
        "Sıkma şişesiyle veya çay kaşığı ucuyla kavisin etrafına 3 küçük zeytinyağı/biber yağı damlası bırak.",
        "Son dokunuş olarak 3–5 dal taze otu en yüksek noktaya yerleştir ve tabak kenarını temizleyerek servis et."
      ],
      "success_criterion": "Tabağın tek bir görsel odak noktasına sahip olması, tabak kenarlarının tertemiz kalması ve yüksekliğin gözü çekmesi.",
      "expected_outcome": "Basit günlük malzemelerle hazırlanmış, dergi fotoğrafı dengesinde bir sunum tabağı.",
      "safety_note": "Sıcak tabaklama yaparken ısınmış seramik tabağı tutarken elini yakmamaya dikkat et ve yenilebilir olmayan süslemeleri tabağa koyma."
    },
    "seven_day_plan": [
      {
        "day": 1,
        "title": "Negatif Alan ve Üçler Kuralı",
        "goal": "Tabağı doldurmak yerine boşlukla çerçevelemek",
        "duration_minutes": 15,
        "activity": "Akşam yemeğini tabağın merkezine değil, 1/3 kesişim noktasına toplayarak boşluk bırak."
      },
      {
        "day": 2,
        "title": "Sos Teknikleri: Swoosh ve Nokta",
        "goal": "Kaşık çekmesi ve şişe damlatmasını titretmeden yapmak",
        "duration_minutes": 20,
        "activity": "Yoğurt, tahin veya domates sosuyla boş tabakta 3 farklı sos formu pratik et."
      },
      {
        "day": 3,
        "title": "Dikey Yükseklik İnşası",
        "goal": "Düz tabak yerine katmanlı ve hacimli görünüm kurmak",
        "duration_minutes": 15,
        "activity": "Salata veya makarnayı yaymak yerine cımbız/maşa ile yukarı doğru burgulu şekilde kuleleştir."
      },
      {
        "day": 4,
        "title": "İki Kaşık Tekniği: Quenelle",
        "goal": "Püre, dondurma veya kremaya badem/yumurta şekli vermek",
        "duration_minutes": 20,
        "activity": "Sıcak suya batırılmış iki yemek kaşığı arasında humus veya patates püresine quenelle formu ver."
      },
      {
        "day": 5,
        "title": "Renk ve Doku Kontrastı",
        "goal": "Yumuşak-çıtır ve sıcak-canlı renk dengesini yakalamak",
        "duration_minutes": 15,
        "activity": "Kremamsı bir çorbaya çıtır kruton, siyah çörek otu ve yeşil yağ damlaları ekle."
      },
      {
        "day": 6,
        "title": "Saat Kadranı Yerleşimi",
        "goal": "Ana protein, garnitür ve sosu dengeli saatlere dağıtmak",
        "duration_minutes": 20,
        "activity": "Ana yemeği saat 6, nişastayı saat 10 ve sebzeyi saat 2 yönünde hizala."
      },
      {
        "day": 7,
        "title": "Haftalık Final Sunum ve Fotoğraf",
        "goal": "Öğrenilen tüm teknikleri tek bir özel tabakta sergilemek",
        "duration_minutes": 20,
        "activity": "Hafta sonu yemeğini önceden planladığın eskize göre tabakla ve gün ışığında fotoğrafını çek."
      }
    ],
    "learning_resources": [
      {
        "title": "Profesyonel yemek sunumu ve tabaklama teknikleri (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=profesyonel%20yemek%20sunumu%20tabaklama%20teknikleri",
        "language": "TR",
        "type": "video_search",
        "verified": true
      },
      {
        "title": "Basic food plating techniques like a chef (YouTube'da ara)",
        "url": "https://www.youtube.com/results?search_query=food%20plating%20techniques%20beginners%20chef%20tips",
        "language": "EN",
        "type": "video_search",
        "verified": true
      }
    ],
    "common_mistakes": [
      "Tabağa sadece renk katsın diye yemekle ilgisi olmayan kuru maydanoz veya limon dilimi koymak.",
      "Sosları yemeklerin üzerine rastgele döküp doku ve katmanları tamamen gizlemek.",
      "Küçük ve kenarlı tabak kullanıp yemeğin sıkışık ve taşmış görünmesine neden olmak."
    ],
    "quit_reasons": [
      {
        "reason": "Porsiyonların 'aşırı küçük' kalıp doyurmayacağını düşünmek.",
        "solution": "Aynı porsiyonu daha geniş çaplı (28–30 cm) tabakta dikey yerleştirerek hem doyurucu hem ferah görünüm elde et."
      },
      {
        "reason": "Sadece akşam yemeği yerken ekstra zaman harcamak istememek.",
        "solution": "Özel gün bekleme; sabah kahvaltı tabağını veya çorbanı sadece 2 dakikalık dokunuşla tabaklayarak alışkanlık kazan."
      },
      {
        "reason": "Evde pahalı mikrogreens veya özel şef tabakları olmaması.",
        "solution": "Sade beyaz bir tabak ve ince kıyılmış taze soğan, susam veya maydanoz yaprağı başlangıç için fazlasıyla yeterlidir."
      }
    ]
  }
};
