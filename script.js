// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (1. Döngü 1. Grup Sınavı)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.
// Yazılım bu şıkları kullanıcıya gösterirken otomatik olarak karıştırmaktadır.

const questions = [
  {
    "qNumber": "1",
    "question": "Bacak ve sırt ağrısı yakınması ile getirilen 11 yaşında bir erkek çocuğun muayenesinde patolojik bulgu saptanmıyor, laboratuvarında kalsiyum 8.6 mg/dl, fosfat 4.0 mg/dl ALP 415 IU/I, parathormon 228 pg/ml (N: 12-80), 25-OH-D vitamini 7.1 ng/ml ve el bilek grafisi normal saptanıyor, bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "3 ay süreyle 4000 IU/gün D vitamini verilmelidir",
      "0.5 mcg/gün kalsitriol tedavisi başlanmalıdır",
      "6000 IU/gün D vitamini tedavisi başlanmalıdır",
      "150 mg/kg/gün kalsiyum tedavisi başlanmalıdır",
      "800 IU/gün D vitamini tedavisi başlanmalıdır"
    ],
    "correctAnswer": "3 ay süreyle 4000 IU/gün D vitamini verilmelidir"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerden hangisi Klinefelter sendromunun bulgularındandır?",
    "options": [
      "Jinekomasti",
      "Makrotestis",
      "Prematür adrenarş",
      "Hirsutizm",
      "Kısa boy"
    ],
    "correctAnswer": "Jinekomasti"
  },
  {
    "qNumber": "3",
    "question": "Pediatrist tarafından kuşkulu genitalya nedeniyle yönlendirilen ve ambigius genitalyası olan 20 günlük bir bebeğin ultrasonografide Mülleryen yapı yok, karyotipi 46,XY, serum testosteronu yüksek saptanan bu hasta için en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Androjen direnci",
      "21-hidroksilaz eksikliği",
      "Hipopituitari",
      "Turner sendromu",
      "3beta-OH steroid dehidrogenaz eksikliği"
    ],
    "correctAnswer": "Androjen direnci"
  },
  {
    "qNumber": "4",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi > 39°C, >3 ay, beyaz küre >20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "5",
    "question": "Boğmaca hastalığının ayırıcı tanısında aşağıdaki etkenlerin neden olduğu enfeksiyon hastalıklarından hangisi yer almaz?",
    "options": [
      "Streptococcus pneumonia",
      "Respiratuar sinsityal virüs",
      "Parainfluenza virusları",
      "Klamidya pneumonia",
      "Mycoplasma pneumonia"
    ],
    "correctAnswer": "Streptococcus pneumonia"
  },
  {
    "qNumber": "6",
    "question": "Aşağıdakilerden hangisi TDT'inin yanlış negatif sonuçlanmasına neden olmaz?",
    "options": [
      "Akut bakteriyel menenjit",
      "Kızamık aşısı",
      "Bruselloz",
      "Kronik böbrek yetmezliği",
      "Lenfoma"
    ],
    "correctAnswer": "Akut bakteriyel menenjit"
  },
  {
    "qNumber": "7",
    "question": "Meningokok hastalığında temaslı profilaksisinde çocuk hastalara aşağıdaki antibiyotiklerden hangisi önerilir?",
    "options": [
      "Rifampisin",
      "Meropenem",
      "Ciprofloksasin",
      "Trimetoprim sulfametoksazol",
      "Amoksisilin klavulonik asit"
    ],
    "correctAnswer": "Rifampisin"
  },
  {
    "qNumber": "8",
    "question": "Hafif tip von Wille brans hastalığının tedavisinde ilk seçenek tedaviniz hangisidir?",
    "options": [
      "DDAVP (Vazopressin)",
      "taze donmuş plazma",
      "Plazma kaynaklı von Wiile Brand faktör (vWF)+FVIII konsantresi",
      "Rekombinant vWF+FVIII konsantresi",
      "traneksamik asit"
    ],
    "correctAnswer": "DDAVP (Vazopressin)"
  },
  {
    "qNumber": "9",
    "question": "Demir eksikliği anemisini talasemi taşıyıcından kesin olarak ayıran tetkik hangisidir?",
    "options": [
      "hemoglobin elektroforezi",
      "MCV/kırmızı küre oranı<13",
      "RDW>%15",
      "serum ferritin seviyesi",
      "serum demir seviyesi"
    ],
    "correctAnswer": "hemoglobin elektroforezi"
  },
  {
    "qNumber": "10",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Vitamin B12 duodenumdan emilir",
      "Vitamin B12 nin mitokondri içindeki aktif formu adenozil kobalamindir",
      "süt çocuklarında uzun süreli glossit te vitamin B12 eksikliği akla gelmelidir",
      "Vitamin B12 eksikliğinde kan homosistein seviyesi artmıştır",
      "Kandaki vitamin B12 nin %80 ni transkobalamin-I tarafından taşınır"
    ],
    "correctAnswer": "Vitamin B12 duodenumdan emilir"
  },
  {
    "qNumber": "11",
    "question": "5 yaşındaki çocuk solukluk ve halsizlik şikayeti ile geliyor. Fizik muayenesinde solukluk, 4 cm hepatosplenomegali saptanıyor. Hb:6 g/dl, MCV:98 fl, RDW:%14, lökosit: 2.500/mm3 trombosit: 100.000/mm3 bulunuyor. Bu bulgular ile aşağıdaki hastalıklardan hangisini düşünmezsiniz.",
    "options": [
      "aplastik anemi",
      "osteopetrozis",
      "myelodisplastik sendrom",
      "akut lösemi",
      "myelofibrozis"
    ],
    "correctAnswer": "aplastik anemi"
  },
  {
    "qNumber": "12",
    "question": "Hem PT hem de aPTT si uzun olan hastada aşağıdaki tanılardan hangisini düşünmezsiniz?",
    "options": [
      "FXIII eksikliği",
      "FV eksikliği",
      "fibrinolizis",
      "Fll eksikliği",
      "Hipofibrinojenemi"
    ],
    "correctAnswer": "FXIII eksikliği"
  },
  {
    "qNumber": "13",
    "question": "Aşağıdakilerden hangisi tekrarlayan akciğer enfeksiyonu nedenleri arasında yer almaz?",
    "options": [
      "Sol persistan vena cava superior",
      "Kistik Fibrozis",
      "Aspirasyon sendromu",
      "Pulmoner Sekestrasyon",
      "Kistik adenomatoid malformasyon"
    ],
    "correctAnswer": "Sol persistan vena cava superior"
  },
  {
    "qNumber": "14",
    "question": "Aşağıdakilerden hangisi endotrakeal yolla uygulanamaz?",
    "options": [
      "Amiodaron",
      "Adrenalin",
      "Lidokain",
      "Vasopressin",
      "Nalokson"
    ],
    "correctAnswer": "Amiodaron"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Çocuklarda nötropeni, nötrofil sayısının <500/mm3 olması olarak tanımlanır.",
      "Nötropenik ateş çocukluk çağı hematolojik hastalıklarının acilleri arasındadır.",
      "Çocukluk çağında en sık sitopeni nedeni enfeksiyonlardır.",
      "Fankoni aplastik anemisinde makrositer anemi görülür.",
      "Konjenital sitopeni ile giden hastalıklarda artmış malinite riski olabilir."
    ],
    "correctAnswer": "Çocuklarda nötropeni, nötrofil sayısının <500/mm3 olması olarak tanımlanır."
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "LDH yükselmesi malinitelerde iyi prognozu gösterir",
      "NSE nöroblastomlu hastalarda takip amaçlı kullanılabilir.",
      "Nöroblastomda kemik iliği tutulumu görülebilir.",
      "Çocukluk çağının en sık görülen primer renal tümörü Wilms tümörüdür.",
      "Çocukluk çağının en sık görülen solid tümörü beyin tümörleridir."
    ],
    "correctAnswer": "LDH yükselmesi malinitelerde iyi prognozu gösterir"
  },
  {
    "qNumber": "17",
    "question": "8 yaş erkek hasta, acil servise ateş, halsizlik ve boyunda şişlik şikayetleri ile geliyor. Muayenesinde her iki servikal bölgede yaklaşık 2x3 cm LAP olan hastanın traubesi kapalı ve karaciğer ve dalak 2-3 cm ele geliyor. Labaratuvarında Hb: 11 gr/dl, WBC:3400/MM3, trombosit: 100.000/mm3. Hasta ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hastada aplastik anemi düşünür, kemik iliği incelemesi yaparım",
      "Hastada mutlaka periferik yayma bakarım",
      "Hasta malinite olabilir, periferik yayma yapar, gerekirse kemik iliği aspirasyon incelemesi yaparım",
      "Hasta EBV enfeksiyonu geçiriyor olabilir",
      "Hasta EBV geçiriyorsa pariferik yaymada Downey hücreleri görülebilir."
    ],
    "correctAnswer": "Hastada aplastik anemi düşünür, kemik iliği incelemesi yaparım"
  },
  {
    "qNumber": "18",
    "question": "Aşağıda jüvenil idyopatik artrit ile ilgili klinik ve laboratuvar bulgular verilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Antinükleer antikor pozitifliği oligoartiküler formda en yüksek oranda görülür.",
      "Poliartiküler formda romatoid faktör negatif olan grubun olumsuz prognozu vardır.",
      "Sistemik formda en az yedi-on gün süren ateş söz konusudur.",
      "Psöriyatik artritte her zaman önce döküntü, daha sonra eklem bulguları ortaya çıkar.",
      "Entezit ilişkili artritte HLA-B7 pozitiftir."
    ],
    "correctAnswer": "Antinükleer antikor pozitifliği oligoartiküler formda en yüksek oranda görülür."
  },
  {
    "qNumber": "19",
    "question": "İmmünglobülin A vasküliti ve Kawasaki Hastalığı'nın ortak klinik bulgusu aşağıdakilerden hangisidir?",
    "options": [
      "El ve ayaklarda ödem",
      "BCG skarında kızarıklık",
      "Aseptik menenjit bulguları",
      "Ağır trombosiztoza bağlı emboli gelişmesi",
      "Kreatinin artışına bağlı ciltte yaygın kaşıntı"
    ],
    "correctAnswer": "El ve ayaklarda ödem"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdaki otoantikorlardan hangisi ilaca bağlı gelişen lupusta pozitiftir?",
    "options": [
      "Anti-histon",
      "Anti-ribozomal P",
      "Anti-topoizomeraz I",
      "Anti-topoizomeraz III",
      "Anti-nötrofil sitoplazmik antikor"
    ],
    "correctAnswer": "Anti-histon"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerden hangisi otoinflamatuvar hastalığı akla getiren bulgudur?",
    "options": [
      "En az dört kez yineleyen ateş ataklarının olması",
      "Ataklar sırasında otoantikorların pozitif olması",
      "Ataklar sırasında bakteriyel seroloji testlerinin pozitif olması",
      "Ataklar sırasında farklı odaklardan kanamanın olması",
      "Hastaların çoğunda X'e bağlı kalıtım gösteren özelliği nedeniyle erkek çocukların ve bunların dayılarının etkilenmesi"
    ],
    "correctAnswer": "En az dört kez yineleyen ateş ataklarının olması"
  },
  {
    "qNumber": "22",
    "question": "Periyodik ateş aftöz stomatit farenjit adenit (PFAPA) sendromu ile Ailesel Akdeniz Ateşi (AAA)'nin ortak yanı aşağıdakilerden hangisidir?",
    "options": [
      "Ateş, karın ağrısı",
      "Aft, aseptik menenjit bulguları",
      "Püstüler döküntü, akneiform döküntü, karın ağrısı",
      "Yineleyen ateş ve boyunda deformite",
      "Yineleyen servikal lenfadenomegali ve aft"
    ],
    "correctAnswer": "Ateş, karın ağrısı"
  },
  {
    "qNumber": "23",
    "question": "Aşağıda eklem şişliğine neden olan hastalıklar ile laboratuvar bulguları eşleştirilmiştir. Doğruyu işaretleyiniz.\nI. Hemofili A - Parsiyel tromboplastin zamanında uzama\nII. Septik artrit - Eklem sıvısı kültüründe mikroorganizma üremesi\nIII. Ailesel Akdeniz Ateşi - Serum amiloid A düzeyinde beklenenin üzerinde azalma",
    "options": [
      "Yalnız I ve II doğru",
      "I, II ve III doğru",
      "Yalnız Il doğru",
      "Yalnız II ve III doğru",
      "Yalnız I ve III doğru"
    ],
    "correctAnswer": "Yalnız I ve II doğru"
  },
  {
    "qNumber": "24",
    "question": "Minör travma ile artrit bulgusu ortaya çıkan otoinflamatuvar hastalık aşağıdakilerden hangisidir?",
    "options": [
      "Piyojenik artrit, piyoderma gangrenosum ve akne (PAPA)",
      "Jüvenil dermatomiyozit",
      "Periyodik ateş, aftöz stomatit, farenjit ve adenit sendromu (PFAPA)",
      "Ailesel Akdeniz Ateşi",
      "Sjögren Sendromu"
    ],
    "correctAnswer": "Piyojenik artrit, piyoderma gangrenosum ve akne (PAPA)"
  },
  {
    "qNumber": "25",
    "question": "Serebral palsi ile ilişkili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Spastik tip en sık görülen formudur ve hastalarda hipotoni görülür.",
      "Yaşamın erken dönemlerindeki, ilerleyici olmayan beyin hasarına bağlı olarak gelişir.",
      "İlerleyici olmayan bir hareket bozukluğudur, ancak semptomlar yaşla birlikte değişiklik gösterebilir.",
      "Epilepsi, ikincil olarak eklenebilir.",
      "Kernikterus, serebral palsiye neden olabilir."
    ],
    "correctAnswer": "Spastik tip en sık görülen formudur ve hastalarda hipotoni görülür."
  },
  {
    "qNumber": "26",
    "question": "37 hafta 4/7 gün gestasyonel yaşa sahip 84 saatlik bir bebek size sarılık şikayeti ile getiriliyor. Fizik muayenesinde bebeğin letarjik olduğnu saptadınız. Bu hastanın laboratuar incelemesinde: Hb, 14.5 gr/dl, BK: 13.000 mm3, trombosit 345000 mm3, BUN 13 mg/dL, Cr 0.4 mg/dl, Albümin 3.1 gr/dl, ph:7.36, PCO2 38, PO2, 72 HCO3 22.3 olarak ölçüldü. Bu hastaya fototerapi vermek için bilirubin değeri (fototerapi sınırı) en az kaç olmalıdır?",
    "options": [
      "14 mg/dL",
      "15,5 mg/dL",
      "17 mg/dL",
      "12,5 mg/dL",
      "13,5 mg/dL"
    ],
    "correctAnswer": "14 mg/dL"
  },
  {
    "qNumber": "27",
    "question": "Akut dissemine ensefalomiyelit (ADEM) ile ilişkili olarak aşağıdaki semptomlardan hangisi beklenmez?",
    "options": [
      "Tek başına (izole) duysal semptomlar (parestezi, hipoestezi..)",
      "Bilinç değişikliği",
      "Nöbet",
      "Optik nöritle ilişkili olarak görme değişiklikleri",
      "Ataksi"
    ],
    "correctAnswer": "Tek başına (izole) duysal semptomlar (parestezi, hipoestezi..)"
  },
  {
    "qNumber": "28",
    "question": "Doğum travmaları ile ilgili ifadelerden doğru olanlar hangi seçenekte yer almıştır?\nI Subkutan yağ nekrozu sıklıkla batın ve göğüste görülür.\nII Klavikula kırığında kırık uçları genelikle birbirinden ayrılmıştır.\nIII Tortikolis doğum travması dışında intrauterinde meydana gelebilir\nIV Frenik sinir travmasında siyanoz atakları olabilir.\nV. Klumpke paralizisinde yakalama refleksi yoktur.\nVI. Erb duchenne paralisinde Horner sendromu görülebilir",
    "options": [
      "III, IV, V",
      "I,III, IV,VI",
      "II,IV,V,VI",
      "I,III,VI",
      "II, III,V"
    ],
    "correctAnswer": "III, IV, V"
  },
  {
    "qNumber": "29",
    "question": "Bilinen siyanotik kalp hastalığı olan 7 yaşındaki bir hasta, sağ hemiparezi ve konuşamama yakınmasıyla getiriliyor. Hasta ile ilgili aşağıdakilerden hangisi, uygun olmaz?",
    "options": [
      "Kranyal BT, hemorajik inmeyi ayırmada yardımcı olduğu gibi, iskemik inmede de erken dönemde bulgu verebilir.",
      "Ayırıcı tanıda inme yer almalı ve ABC ile başlayan acil yaklaşım sağlanmalıdır.",
      "İskemik inme başlangıcından sonraki ilk 4.5 saat, trombolitik tedavilerin uygulanabileceği aralıktır.",
      "Orta serebral arter ilişkili inmede, malign beyin ödemi açısından yakın takip gereklidir.",
      "Hastanın bulguları, sol hemisferik tutuluma işaret etmektedir."
    ],
    "correctAnswer": "Kranyal BT, hemorajik inmeyi ayırmada yardımcı olduğu gibi, iskemik inmede de erken dönemde bulgu verebilir."
  },
  {
    "qNumber": "30",
    "question": "Yenidoğan fizik muayenesi için aşağıdan verilen bilgilerden hangisi doğrudur?",
    "options": [
      "Polihidranlıyoruzlu fetüste doğum sonrası özofagus atrezisi araştırılmalıdır",
      "Gebelik yaşı 30 hafta olan bebek aşırı preterm olarak kabul edilir",
      "Doğum sonrasında bebekler ilk 3 saat aşırı uyanıktır sonra uykuya dalarlar",
      "Tip 1 diyabetli kadına gebe kalmadan 2 ay önce 0.4 miligram folik asit başlamalıdır",
      "Doğum sonrası ilk 4 saat içinde dışkısını yapmayan bebek mutlaka araştırılmalıdır"
    ],
    "correctAnswer": "Polihidranlıyoruzlu fetüste doğum sonrası özofagus atrezisi araştırılmalıdır"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdakilerden hangisi varsa atipik/patolojik lenfadenopati (LAP) düşünülmelidir ve biyopsi açısından değerlendirilmelidir?",
    "options": [
      "Sternokleidomastoid kas alt arka kısmında 2x1 cm sert ağrısız, 1 aydır olan LAP",
      "Üç gündür ateşi olan hastada, submaksiller 2x1 cm ağrılı üzeri kızarık LAP",
      "Ağzında diş çürükleri olan hastada submandibuler 1x1.5 cm LAP",
      "İki senedir servikal bölgede olan 1.8x1 cm mobil LAP",
      "Beş gündür otit tedavisi gören çocukta subaurikuler 2x1 cm LAP"
    ],
    "correctAnswer": "Sternokleidomastoid kas alt arka kısmında 2x1 cm sert ağrısız, 1 aydır olan LAP"
  },
  {
    "qNumber": "32",
    "question": "28 haftalık olarak doğrultulan bir yenidoğan bebeğin canlandırılması için aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Kan basıncı düşerse serebral iskemiyi önlemek için serum fizyolojik hızlı verilmelidir",
      "Canlandırmada en az 2 kişi görev almalı ve bunların biri bütün basamakları bilmelidir",
      "Başlangıç basamaklarında kurulamadan boynuna kadar polietilen poşete konulmalıdır",
      "Canlandırma esnasında entübe edilmiş ise canlandırma bitiminde surfaktan verilmelidir",
      "Başlangıç basamakları yapıldığında hala solunumu yok ise taktil uyaran verilmelidir"
    ],
    "correctAnswer": "Kan basıncı düşerse serebral iskemiyi önlemek için serum fizyolojik hızlı verilmelidir"
  },
  {
    "qNumber": "33",
    "question": "Tümör lizis sendromu tedavisi için aşağıdakilerden hangisi en doğrudur?",
    "options": [
      "Hastaya bikarbonatlı mayi ile hidrasyon tedavisi verilmelidir.",
      "Hastaya idrar çıkışı varsa potasyumlu mayi verilmelidir",
      "Hastalara idrar çıkışı varsa kalsiyum ve fosfat verilmelidir.",
      "Hastaya ürik asit yüksekliği için hidrasyon verilmelidir.",
      "Hastaya her gün diüretik tedavisi verilmelidir."
    ],
    "correctAnswer": "Hastaya bikarbonatlı mayi ile hidrasyon tedavisi verilmelidir."
  },
  {
    "qNumber": "34",
    "question": "Yenidoğan komisyonlarının en sık görülen tipi olan Subtle (Amorf) nöbet çok farklı bulgularla kendini gösterebilir. Aşağıdakilerden hangisi bu bulgulardan biri değildir?",
    "options": [
      "Spontan gülümseme atakları",
      "Beslenmeyen bebekte hıçkırık atakları",
      "Erkek bebekte penis ereksiyonu",
      "Pedal çevirme hareketleri",
      "Gözlerde nistagmus atakları"
    ],
    "correctAnswer": "Spontan gülümseme atakları"
  },
  {
    "qNumber": "35",
    "question": "3 yaşında kız hastanın rutin kontrol sırasında bakılan kan değerlerinde trombosit sayısı 58 000/mm3, saptandı. hemoglobin 11.8 mg/dl, beyaz küre 10 500/mm3 idi. bu hasta için aşağıdakilerden hangisi doğrudur.",
    "options": [
      "MCV (ortalama eritrosit volümü) değeri 95 ise B12 eksikliği ayırıcı tanıda düşünülebilir",
      "MPV (ortalama trombosit volümü) değeri 7 ise wiscott aldrich sendromu düşünülebilir",
      "MPV (ortalama trombosit volümü) değeri 3 ise bernard solier sendromu düşünülebilir",
      "MCV (ortalama eritrosit volümü) değeri 65 ise folik asit eksikiği düşünülebilir",
      "Total nötrofil sayısı 2000 ise pansitopeni nedenleri araştırılmalıdır."
    ],
    "correctAnswer": "MCV (ortalama eritrosit volümü) değeri 95 ise B12 eksikliği ayırıcı tanıda düşünülebilir"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdakilerden hangisi Neonatal pnömoniye neden olan mikroorganizmalardan biri değildir?",
    "options": [
      "Sterptokokus piyogenes",
      "Escherichia coli",
      "Klamidya trahomatis",
      "Klebsiella pnömonia",
      "Sitomegalovirs"
    ],
    "correctAnswer": "Sterptokokus piyogenes"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hangisi yenidoğan sepsisine ait bir klinik bulgu değildir?",
    "options": [
      "Kapiller geri dolum zamanının kısalması",
      "Apne",
      "Taşikardi",
      "Hipotansiyon",
      "Hipertermi"
    ],
    "correctAnswer": "Kapiller geri dolum zamanının kısalması"
  },
  {
    "qNumber": "38",
    "question": "Aşağıdakilerden hangisi intrauterin gelişme geriliği olan bebeklerde erken yenidoğan dönemde görülebilecek komplikasyonlar arasında sayılamaz?",
    "options": [
      "Bronkopulmoner displazi",
      "Hipoglisemi",
      "Hipokalsemi",
      "Respiratuar distres sendromu",
      "Yenidoğanın geçici takipnesi"
    ],
    "correctAnswer": "Bronkopulmoner displazi"
  },
  {
    "qNumber": "39",
    "question": "Uygun zaman ve şekilde alınmış olan bir topuk kanı taraması için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Topuk kanı taramasında fenilalanin düzeyi <=2 mg/dl çıkmış ise tekrar numune gönderilmelidir.",
      "TSH düzeyi >20 mIU/L çıkmış ise ildeki uygun laboratuvarda serum TSH ve T4 bakılmalıdır.",
      "TSH düzeyi 5,5-20 mlU/L çıkmış ise tekrar numune gönderilmelidir.",
      "Biotinidaz enzim düzeyi < 65 MRU ise tekrar numune gönderilmelidir.",
      "Kistik fibroz için ülkemizde immun reaktif tripsinojen bakılmaktadır."
    ],
    "correctAnswer": "Topuk kanı taramasında fenilalanin düzeyi <=2 mg/dl çıkmış ise tekrar numune gönderilmelidir."
  },
  {
    "qNumber": "40",
    "question": "Yirmi dokuz haftalık ve 1450 gram olarak doğan bebek postnatal ilk 4 gününde mekanik ventilatörde takip ediliyor. Sonrasında 3 gün non-invaziv solunum destek tedavisi alan bebek, yenidoğan ünitesindeki yatışı sırasında bir kez sepsise giriyor. Postmenstrüel 36. haftasında genel durumu iyi olan ve ağızdan tam beslenmeye geçmiş olan bebeğin tam kan sayımı ile akut faz reaktanları normal sınırlar içinde bulunuyor. Bebeğin oksijen satürasyonunu nabız oksimetre ile %90-95 arasında tutmak için %25 oksijen verilmesine gerek duyuluyor. Hafif interkostal çekilmeleri olan hastanın akciğer ve kalp sesleri normal bulunuyor. Bu bebekte en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Orta bronkopulmoner displazi",
      "Ağır bronkopulmoner displazi",
      "Hafif bronkopulmoner displazi",
      "RSV pnömonisi",
      "Hemodinamik olarak anlamlı patent duktus arteriozus"
    ],
    "correctAnswer": "Orta bronkopulmoner displazi"
  },
  {
    "qNumber": "41",
    "question": "10 yaşında kız hasta boy kısalığı şikayeti ile başvuruyor. Hastanın tartı : 23 kg (3p) (-1,8 SDS), boy: 115 cm (<3p) (-3.5 SDS) saptanıyor. Fizik muayenesinde inspeksiyon ile değerlendirmesinde yele boyun, düşük saç çizgisi, ayrık meme başları saptanıyor. Kardiyak incelemesinde aort koarktasyonu tespit ediliyor. Hastadaki ön tanınız nedir?",
    "options": [
      "Turner Sendromu",
      "Hurler Sendromu",
      "Hipotiroidi",
      "Klippel Feil Sendromu",
      "Çölyak Hastalığı"
    ],
    "correctAnswer": "Turner Sendromu"
  },
  {
    "qNumber": "42",
    "question": "Aşağıdakilerden hangisi emzirmenin kontrendikasyonlarından biri değildir ?",
    "options": [
      "Mastit",
      "Aktif tüberküloz enfeksiyonu geçirmekte olan anne",
      "Annede HIV enfeksiyonu",
      "Bebekte klasik tip galaktozemi",
      "Memede herpes simpleks enfeksiyonu"
    ],
    "correctAnswer": "Mastit"
  },
  {
    "qNumber": "43",
    "question": "Akut romatizmal ateş için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "En sık aort kapağı tutulur",
      "Sydenham koreası kızlarda daha sık görülür",
      "Sydenham korea sı ile başvuran ve koreası başka bir nedene bağlanamayan vakalara penadür proflaksisi başlanması uygun olur",
      "Sekel oluşturan tek tutulum kardit dir",
      "Ülkemiz orta-yüksek riskli gruptadır"
    ],
    "correctAnswer": "En sık aort kapağı tutulur"
  },
  {
    "qNumber": "44",
    "question": "Yedi aylık bebek hipersiyanotik spell atağı ile görülüyor. Spell in sonlandırılması sonrasındaki muayenesinde, siyanozu, çomak parmak ve pulmoner odakta sistolik ejeksiyon üfürümü saptanıyor. Telekardiyografisinde tahta pabuç görünümü olan hastada olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Fallot tetralojisi",
      "Atriyoventriküler septal defekt",
      "Total anormal pulmoner venöz dönüş anomalisi",
      "Trunkus arteriyozus",
      "Büyük arter transpozisyonu"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "45",
    "question": "Ventriküler septal defektler için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Mezokardiyak odakta devamlı üfürüm duyulur",
      "En sık membranöz septum bölgesinde görülür",
      "İlerleyici aort yetmezliği saptanması erken kapatılma endikasyonudur",
      "İlerleyici pulmoner hipertansiyon gözlenmesi erken kapatılma endikasyonudur",
      "Kontrol altına alınamayan konjestif kalp yetmezliği erken kapatılma endikasyonudur"
    ],
    "correctAnswer": "Mezokardiyak odakta devamlı üfürüm duyulur"
  },
  {
    "qNumber": "46",
    "question": "Atriyal septal defektler (ASD) aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Tanı aldıklarında hemen kapatılması gerekir",
      "Kalbin sağ boşluklarında büyüme olabilir",
      "Atriyoventriküler septal defekte eşlik eden ASD, ostium primum tipindedir",
      "İkinci kalp sesinde sabit çiftleşme duyulabilir",
      "En sık ostium sekundum tip ASD görülür"
    ],
    "correctAnswer": "Tanı aldıklarında hemen kapatılması gerekir"
  },
  {
    "qNumber": "47",
    "question": "Beş yaşında erkek çocuk polikliniğinize baş ağrısı şikayet ile getirildi. Son 1 ayda, yeni başlayan şiddeti değişmeyen bir ağrı tarifliyor. Ağrı zamanını sorguladığınızda daha çok akşam saatlerinde olduğunu söylüyor. Baş ağrısı haftada bir defa oluyor ve 4-5 saat sürüyor. Başının daha çok sol tarafında zonklayıcı bir ağrı tarifliyor. Ağrı kesiciye her zaman alamadıklarını ancak uyuduğu zaman ağrının azaldığını söylüyorlar. Bulantı kusma bazen ağrıya eşlik ediyor, ışık ve ses hassasiyeti belirgin şekilde tarifleniyor. Ağrı varken elindeki tüm işleri bıraktığı ve hareketten kaçındığını öğreniyorsunuz. Bu arada kranial görüntüleme yapalım mı? Doğru açıklama ile birlikte olan en uygun seçeneği işaretleyin.",
    "options": [
      "Yeni başlayan, şiddetli bir ağrı ve beş yaşında olması nedeni ile görüntüleme yapılabilir",
      "Hasta migren ağrısı tarifliyor, aura olmadığı için görüntüleme gerekli değil",
      "Fotofobi ve fonofobi tariflendiği için görüntüleme yapılmalı",
      "Kranial görüntüleme tüm baş ağrılarına yapılmalı",
      "Nörolojik muayene bulgusu olmadığı sürece hiçbir baş ağrısına görüntüleme yapılması önerilmez"
    ],
    "correctAnswer": "Yeni başlayan, şiddetli bir ağrı ve beş yaşında olması nedeni ile görüntüleme yapılabilir"
  },
  {
    "qNumber": "48",
    "question": "Non-Epileptik nöbetlerle ilişkili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Hyperexplexia erişkin dönemde, myoklonik nöbet ile karışan en önemli nonepileptik olaylardan biridir.",
      "Yenidoğan döneminde jitterness, klonik nöbetle karışabilir. Uykuda görülmemesi önemli bir ayırt edici özelliğidir",
      "Non-epileptik nöbet ile epileptik nöbet ayırımında altın standart, EEG monitorizasyonudur.",
      "Yenidoğan döneminde, apne sırasında, ağızda çekilme, gözde kayma yada pedal çevirme gibi hareketlerin varlığı, nöbet lehine değerlendirmek gerekir.",
      "Katılma nöbeti, süt çocukluğunda en sık görülen non-epileptik paroksismal olaydır. Demir eksikliği önemli bir nedendir. Uzun QT varlığı mutlaka incelenmelidir"
    ],
    "correctAnswer": "Hyperexplexia erişkin dönemde, myoklonik nöbet ile karışan en önemli nonepileptik olaylardan biridir."
  },
  {
    "qNumber": "49",
    "question": "Febril SE'lu veya sık febril konvulzyon geçiren çocuklarda ikincil gelişecek ... tahmininde MR ve EEG'nin rolü hala bilinmemektedir. Cümlesinde boşluğa gelecek epilepsi türü hangisidir?",
    "options": [
      "mezial temporal lob epilepsisi",
      "Absans epilepsisi",
      "Rolandik Epilepsi",
      "Oksipital lop epilepsisi",
      "west sendromu"
    ],
    "correctAnswer": "mezial temporal lob epilepsisi"
  },
  {
    "qNumber": "50",
    "question": "Acil servise aşırı hırçın, huzursuz halde getirilen 15 yaşında kız olgunun fizik incelemesinde pupillerde midriazis, taşikardi, hipertansiyon ve hiperrefleksisi olduğu tespit edilmiş. Takibinde nöbet geçirmeye de başlayan hastanın bu durumunun sorumlusu aşağıdakilerden hangisi olabilir?",
    "options": [
      "Kokain",
      "Benzodiazepinler",
      "Morfin",
      "Eroin",
      "Barbitüratlar"
    ],
    "correctAnswer": "Kokain"
  },
  {
    "qNumber": "51",
    "question": "Genel durumu iyi olan ateşli bebekte hangisi idrar yolu enfeksiyonu risk skorlamasında sondalı kültür alma endikasyonu oluşturan yüksek risk kriterlerinden değildir?",
    "options": [
      "Ateşin 38°C'nin üstünde olması",
      "Sünnetsiz erkek bebek",
      "Kız bebekte ateşin 48 saatten uzun sürmesi",
      "Erkek bebekte ateşin 24 saatten uzun sürmesi",
      "Kız bebeğin 12 aydan, erkek bebeğin 24 aydan küçük olması"
    ],
    "correctAnswer": "Ateşin 38°C'nin üstünde olması"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdakilerden hangisi hipovolemik şok tablosunda görülmez?",
    "options": [
      "Kapiller dolum zamanının kısalması",
      "Mental durum değişikliği",
      "Takipne",
      "Taşikardi",
      "İdrar çıkışının 1 ml/kg/saatten az olması"
    ],
    "correctAnswer": "Kapiller dolum zamanının kısalması"
  },
  {
    "qNumber": "53",
    "question": "İdrar tahlilinde protein saptanmış hastalardan hangisi ileri tetkik/sevk endikasyonu taşımaz?",
    "options": [
      "İdrar dansitesi: 1030 ve idrar pH: 7,5 olan hasta",
      "İdrar mikroskopisinde silendirler görülen hasta",
      "Hipertansiyonu saptanan hasta",
      "İdrarı çay rengi olan hasta",
      "İdrar rengi berrak ama mikroskopisinde parçalanmış eritrositler (akantosit) görülen hasta"
    ],
    "correctAnswer": "İdrar dansitesi: 1030 ve idrar pH: 7,5 olan hasta"
  },
  {
    "qNumber": "54",
    "question": "Bilinç bozukluğu ile ilgili aşağıdaki tanımlardan hangisi yanlıştır?",
    "options": [
      "Beyin ölümünde solunum vardır, hem korteks hem de ARAS fonksiyonları bozulmuştur",
      "Konfüzyon, uyanık olduğu halde çevresinde olanları tam olarak farkedememe, uygun tepkiyi verememe halidir",
      "Stupor, hastanın ancak kuvvetli ve sürekli uyarı ile kısa süreli cevaplılığının sağlandığı derin uykuda bilinç seviyesidir",
      "Akinetik mutizmde uyanıklık ve farkındalık korunmuş olmasına rağmen mental fonksiyonlarda bozulma vardır",
      "Vejetatif durum (bitkisel hayat), çevresel farkındalığın olmamasına rağmen, hipotalamik ve beyinsapı fonksiyonlarının - bakımın desteklendiği şartlarda- uzun hayat sürmeye imkan tanıdığı bir bilinç bozukluğudur"
    ],
    "correctAnswer": "Beyin ölümünde solunum vardır, hem korteks hem de ARAS fonksiyonları bozulmuştur"
  },
  {
    "qNumber": "55",
    "question": "Akut poststreptokokkal glomerulonefritli hastada hangisi yanlıştır?",
    "options": [
      "Tedavide ana amaç streptokok enfeksiyonunu eradike etmektir",
      "Mikroskopik hematüri tüm hastalarda (%100) görülür",
      "Kompleman-3 tanı sırasında düşük olmalıdır",
      "Akut hastalık seyrinde antistreptolizin-O titresi artış göstermelidir",
      "Konjestif kalp yetmezliği, pulmoner ödem, hipertansif ensefalopati görülebilir."
    ],
    "correctAnswer": "Tedavide ana amaç streptokok enfeksiyonunu eradike etmektir"
  },
  {
    "qNumber": "56",
    "question": "Üç gündür günde 10 kez bol sulu, mukussuz, kan içermeyen ishal yakınmasıyla gelen 4 yaşındaki hastanın değerlendirilmesi ve tedavisiyle ilgili hangisi doğru değildir?",
    "options": [
      "Hastanın gaita tetkikleri mutlaka yapılmalı ve etkene yönelik antibiyotik tedavisi verilmelidir",
      "Hastanın vital bulguları normalse, kusması yoksa ve oral alabilecek bir hastaysa hidrasyon için öncelikli tercih Oral Rehidratasyon Sıvısı olmalıdır",
      "Kusma yakınması devam eden hastaya antiemetik (ondansetron) verilebilir",
      "Hastanın idrar çıkışının 0.5 ml/kg/ saat altında olması ağır dehidratasyon lehinedir",
      "Hastanın bilinç bozukluğu gelişmişse, kapiller dolum zamanı 3 saniye üzerindeyse 20 ml/kg Serum Fizyolojik iv hızlı verilmelidir"
    ],
    "correctAnswer": "Hastanın gaita tetkikleri mutlaka yapılmalı ve etkene yönelik antibiyotik tedavisi verilmelidir"
  },
  {
    "qNumber": "57",
    "question": "Çok su içme, kilo alamama yakınmaları olan 3 aylık bebek solunum sıkıntısı, derin ve hızlı nefes alma, kusma, ishal, ateş yakınmalarıyla acil servise getirildi. Adı bilinmeyen ateş düşürücü ilaç verildiği öğrenildi. Fizik incelemede dehidratasyon bulguları vardı. Kan gazında normal anyon açıklı hiperkloremik metabolik asidoz saptandı. İdrar tetkikinde pH: 7,5 dansite: 1005 Nitrit: yok, Glukoz: yok Protein: yok ve mikroskopi normal idi. Tanınız aşağıdakilerden hangisidir?",
    "options": [
      "Distal renal tubuler asidoz",
      "İshalle bikarbonat kaybına bağlı metabolik asidoz",
      "Salisilat entoksikasyonu",
      "Organik asidemi",
      "Nefropatik sistinozis"
    ],
    "correctAnswer": "Distal renal tubuler asidoz"
  },
  {
    "qNumber": "58",
    "question": "Acil servise başvuran 10 yaşındaki erkek hasta araç dışı trafik kazası nedeniyle kabul edildi. Hastanın nörolojik değerlendirmesinde sözlü uyarı ile göz açması olan, verbal ifadesi sözcükler şeklinde olan ve motor yanıtı ağrıya ekstremite çekme şeklinde yanıt verdiği görüldü ise Glaskow Koma Sklasına göre kaç puan almaktadır?",
    "options": [
      "10",
      "9",
      "8",
      "11",
      "12"
    ],
    "correctAnswer": "10"
  },
  {
    "qNumber": "59",
    "question": "Boğaz ağrısı ve öksürük yakınmalarıyla başvuran 14 yaşında erkek obez hastanın kan basıncı 135/85mmHg ölçülmüştür. İlk yaklaşımınızda hangisini tercih etmezsiniz?",
    "options": [
      "Anjiyotensin konverting enzim inhibitörü başlanmalıdır",
      "İlaç başlanmadan 1-2 hafta arayla 3 kez kan basıncı ölçülmelidir",
      "Tuz kısıtlaması önerilmelidir",
      "Vücut kitle indeksi normal olacak şekilde kilo vermesi sağlanmalıdır",
      "Haftada 3-5 gün 30-40 dakika egzersiz önerilmelidir"
    ],
    "correctAnswer": "Anjiyotensin konverting enzim inhibitörü başlanmalıdır"
  },
  {
    "qNumber": "60",
    "question": "Öksürük nedeni ile başvuran 1,5 yaşında bebeklerden hangisinin muayenesinde kan basıncını ölçersiniz? Yanlışı işaretleyiniz.",
    "options": [
      "Tüm bebeklerde fizik muayenede kan basıncı ölçülmelidir",
      "Prematüre doğmuş",
      "Düşük doğum ağırlığı ile doğmuş",
      "Umblikal kateter öyküsü var",
      "Tek taraflı renal agenezisi var, böbrek fonksiyonu normal"
    ],
    "correctAnswer": "Tüm bebeklerde fizik muayenede kan basıncı ölçülmelidir"
  },
  {
    "qNumber": "61",
    "question": "Hangi metabolik asidozlu hastaya intravenöz bikarbonat tedavisi verilmesi yanlıştır?",
    "options": [
      "Kan gazı pH: 6,9 HCO3: 5mEq/L pCO2: 65 mmHg",
      "Kan gazı pH: 7,18 HCO3: 14mEq/L pCO2: 29mmHg",
      "Kan gazı pH: 7,10 HCO3: 12mEq/L pC02: 16mmHg",
      "Kan gazında bikarbonat düzeyi 18mEq/L; akut böbrek hasarı var",
      "Kan gazında bikarbonat düzeyi 8mEq/L; serum kreatinin normal"
    ],
    "correctAnswer": "Kan gazı pH: 6,9 HCO3: 5mEq/L pCO2: 65 mmHg"
  },
  {
    "qNumber": "62",
    "question": "Metabolik alkalozlu bir hastada ayırıcı tanı için ölçtüğünüz idrar klor düzeyi 10 mEq/L'den düşük çıktı. Hastanızda aşağıdakilerden hangisi beklenmez?",
    "options": [
      "Bartter sendromuna sekonder hipopotasemik metabolik alkalozdur.",
      "Kistik fibrozise sekonder pseudobartter sendromudur.",
      "Hastanın metabolik alkalozu %0.9 NaCl infüzyonundan sonra düzelir.",
      "Pilor stenozuna sekonder hipokloremik metabolik alkalozdur.",
      "Tam kan sayımında Hematokrit/Hemoglobin oranı 3,8'dir."
    ],
    "correctAnswer": "Bartter sendromuna sekonder hipopotasemik metabolik alkalozdur."
  },
  {
    "qNumber": "63",
    "question": "Aşağıdaki boy kısalığı etiyolojilerinden hangisinde kemik yaşı takvim yaşına eşittir?",
    "options": [
      "Ailesel boy kısalığı",
      "Konstitusyonel büyüme ve ergenlik gecikmesi",
      "Konjenital hipotiroidi",
      "Büyüme hormonu eksikliği",
      "Puberte prekoks"
    ],
    "correctAnswer": "Ailesel boy kısalığı"
  },
  {
    "qNumber": "64",
    "question": "Üç aylık erkek hasta gelişme geriliği ve kabızlık şikayetleriyle başvurdu. Fizik muayenede kaba yüz görünümü, guatr ve soğuk cilt mevcuttu. Tanıda aşağıdakilerden hangisini öncelikle düşünürsünüz?",
    "options": [
      "Dishormonogenez",
      "Hipofiz adenomu",
      "Metabolik hastalık",
      "Büyüme hormonu eksikliği",
      "Panhipopituitarizm"
    ],
    "correctAnswer": "Dishormonogenez"
  },
  {
    "qNumber": "65",
    "question": "Aşağıda verilen değerlerden hangisi lenfopeni olarak tanımlanır?",
    "options": [
      "8 aylık, erkek, mutlak lenfosit sayısı 2100",
      "3 yaş, kız, mutlak lenfosit sayısı 2200",
      "10 yaş, erkek, mutlak lenfosit sayısı 3500",
      "5 yaş, kız, mutlak lenfosit sayısı 5500",
      "9 ay, erkek, mutlak lenfosit sayısı 3500"
    ],
    "correctAnswer": "8 aylık, erkek, mutlak lenfosit sayısı 2100"
  },
  {
    "qNumber": "66",
    "question": "On yaşında erkek hasta canlı bakış ve çarpıntı şikayetiyle başvurdu. Fizik muayenede ek olarak tremor ve hipertansiyon saptandı, tiroid bezi palpabl idi. Öncelikle hangi ön tanıyı düşünürsünüz?",
    "options": [
      "Graves",
      "Eksojen tiroid hormonu alımı",
      "TSH eksikliği",
      "Tiroid disgenezisi",
      "McCune-Albright sendromu"
    ],
    "correctAnswer": "Graves"
  },
  {
    "qNumber": "67",
    "question": "Aşağıdakilerden hangisi tip 1 diyabette tanı anında öncelikle beklenen semptomlardan değildir?",
    "options": [
      "Büyümede duraksama",
      "Poliüri",
      "Polidipsi",
      "Polifaji",
      "Kilo kaybı"
    ],
    "correctAnswer": "Büyümede duraksama"
  },
  {
    "qNumber": "68",
    "question": "Aşağıdakilerden hangisi hipokalsemi bulgularından değildir?",
    "options": [
      "EKG'de kısa QT",
      "Kardiyak kontraktilite bozukluğu",
      "Tetani",
      "Konvülsiyon",
      "Chvostek bulgusu"
    ],
    "correctAnswer": "EKG'de kısa QT"
  },
  {
    "qNumber": "69",
    "question": "Otizm tanısı düşünülen bir hastada fizik muayenesinde aşağıdaki hangisinin bulunması epilepsi riskini artırır?",
    "options": [
      "hipopigmente lezyonlar",
      "cafe u lekesi",
      "spastisite",
      "makrosefali",
      "gri ve kıvırçık saçlar"
    ],
    "correctAnswer": "hipopigmente lezyonlar"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdaki muayene bulgularından hangisi beyin sapı disfonksiyonunu ve fokal nörolojik bulguları göstermez?",
    "options": [
      "Tonik ense refleksi",
      "Reaktif pupiller",
      "Korneal refleks",
      "Okülosefalik refleks",
      "Gag refleksi"
    ],
    "correctAnswer": "Tonik ense refleksi"
  },
  {
    "qNumber": "71",
    "question": "Çocukluk döneminde en sık hipotonisiteye neden olan komozomal anomali bozukluğu ile seyirli hastalık hangisidir?",
    "options": [
      "Down sendromu",
      "Miller Dicker sendromu",
      "Frajil X",
      "Edward's sendromu",
      "Wolf-Hirschhorn sendromu"
    ],
    "correctAnswer": "Down sendromu"
  },
  {
    "qNumber": "72",
    "question": "Eklem ağrısının eşlik ettiği hastalıklar ile klinik bulgular eşleştirilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Dermatomiyozit - Kalsinozis kutis",
      "Behçet Hastalığı - Akut glomerülonefrit",
      "Ailesel Akdeniz Ateşi - Yüzde erizipel benzeri döküntü",
      "Poliarteritis nodoza - Sensörinöral işitme kaybı",
      "Takayasu Arteriti - İnterstisyel pnömoni"
    ],
    "correctAnswer": "Dermatomiyozit - Kalsinozis kutis"
  },
  {
    "qNumber": "73",
    "question": "Aşağıdakilerin hangi eşleşme yanlıştır?",
    "options": [
      "18 aylık bebek- artık destekli oturabilir",
      "vertikal tutuş- hipotoni açısından bilgi verir",
      "dilde fasikülasyon- SMA tip1",
      "3 aylık bebek - başını dik tutabilir",
      "8 aylık bebek- destekli oturabilir"
    ],
    "correctAnswer": "18 aylık bebek- artık destekli oturabilir"
  },
  {
    "qNumber": "74",
    "question": "Hangisi, Atopik dermatitli hastalarda dermatit atağını en çok tetikleyebilecek mikroorganizmalardan biridir?",
    "options": [
      "Staphylococcus aureus",
      "Streptococcus pneumoniae",
      "Streptococcus viridans",
      "Neisseria meningitidis",
      "Campylobacter jejuni"
    ],
    "correctAnswer": "Staphylococcus aureus"
  },
  {
    "qNumber": "75",
    "question": "Anafilaksi tanısı için hangisi yanlıştır?",
    "options": [
      "Ürtiker olmaksızın anafilaksi olmaz",
      "Atak sırasında triptaz yüksek olmasa da anafilaksi olabilir",
      "Tanıda hasta öyküsü esastır",
      "Aniden ürtiker-anjioödem gelişen bir çocukta hipotansiyon da eklenirse anafilaksi tanısı konur",
      "Önceden anafilaksi geçirdiği uyaranla karşılaştıktan sonra sadece hipotansiyon olması tanı için yeterlidir"
    ],
    "correctAnswer": "Ürtiker olmaksızın anafilaksi olmaz"
  },
  {
    "qNumber": "76",
    "question": "Adrenalinden beklenen etkinin sağlanamadığı bir anafilaksi olgusunda aşağıdakilerden hangisi bu durumun nedenlerinden biri olabilir?",
    "options": [
      "Hastanın beta-blokür kullanıyor olması",
      "Adrenalinin intramüsküler uygulanması",
      "Anafilaksinin besine bağlı olması",
      "Hastanın 10 yaşından küçük olması",
      "Hastanın cinsiyetinin erkek olması"
    ],
    "correctAnswer": "Hastanın beta-blokür kullanıyor olması"
  },
  {
    "qNumber": "77",
    "question": "Alerjik rinitin tanısında aşağıdakilerden hangisi kullanılmaz?",
    "options": [
      "Water's grafisi",
      "Hastalık öyküsü",
      "Deri prick testleri",
      "Serum allerjen spesifik IgE tayini",
      "Fizik muayene"
    ],
    "correctAnswer": "Water's grafisi"
  },
  {
    "qNumber": "78",
    "question": "Aşağıdaki özelliklerden hangisi bronşial astımın tipik semptomlarından biridir?",
    "options": [
      "Hışıltılı solunum (vizing)",
      "Hapşırık",
      "Stridor",
      "Prodüktif öksürük",
      "Sağ yan ağrısı"
    ],
    "correctAnswer": "Hışıltılı solunum (vizing)"
  },
  {
    "qNumber": "79",
    "question": "Aşağıdakilerden hangisi akut ürtikerin yaygın bir tetikleyicisidir?",
    "options": [
      "Enfeksiyonlar",
      "Hipotiroidi",
      "Vaskülitler",
      "Atopik dermatit",
      "Tip 1 diabetes mellitus"
    ],
    "correctAnswer": "Enfeksiyonlar"
  },
  {
    "qNumber": "80",
    "question": "Kronik ishal ile ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
    "options": [
      "Dışkıda alfa 1 antitripsin- karbonhidrat malabsorbsiyonu",
      "Yoğun pişik- osmotik ishal",
      "Hamilelikte saptanan dilate bağırsak ansları- Konjenital ishaller",
      "Ağızda ve genital bölgede aftlar- Behçet hastalığı",
      "Fekal elastaz düşüklüğü- pankreas yetmezliği"
    ],
    "correctAnswer": "Dışkıda alfa 1 antitripsin- karbonhidrat malabsorbsiyonu"
  },
  {
    "qNumber": "81",
    "question": "Aşağdakilerden hangisi akut karaciğer yetmezliği için kötü prognoz kriteri değildir?",
    "options": [
      "AFP' nin yükselmesi",
      "Düşen AST, ALT ile birlikte artan bilirübin",
      "Uzayan INR",
      "Hipoglisemi",
      "Nedeni bilinmeyen veya asetaminofen dışı ilaçlara bağlı akut karaciğer yetmezliği olması"
    ],
    "correctAnswer": "AFP' nin yükselmesi"
  },
  {
    "qNumber": "82",
    "question": "Aşağıdakilerden hangisi akut gastroenterit tedavisinde kullanılan probiyotiklerden biri değildir?",
    "options": [
      "B. Longum",
      "LGG (L. Rhamnosus)",
      "S. Boulardii",
      "L. Reuteri",
      "L. Rhamnosus +L. Reuteri"
    ],
    "correctAnswer": "B. Longum"
  },
  {
    "qNumber": "83",
    "question": "Huzursuzluk yakınması ile pediatriste götürülen 15 günlük bir bebeğin, doğumunda sorun olmadığı öğreniliyor, muayenesinde belirgin bir patoloji saptanmayan bebeğin biyokimyasal incelemesinde; serum kalsiyumu 8.0 mg/dL ve parathormon 55 pg/mL olan hasta için aşağıdakilerden hangisi en doğrudur?",
    "options": [
      "İyonize kalsiyum seviyesi bakılmalıdır",
      "Tiazid tedavisi verilmelidir",
      "Furosemid tedavisi verilmelidir",
      "İntra venöz kalsiyum infüzyonu yapılmalıdır",
      "Parathormon enjeksiyonu yapılmalıdır"
    ],
    "correctAnswer": "İyonize kalsiyum seviyesi bakılmalıdır"
  },
  {
    "qNumber": "84",
    "question": "On üç aylık bir kız çocuğu 15 gündür sol memede büyüme farkedildiği için getiriliyor, beslenme sorunu olmadığı ve anne sütü de aldığı, ilaç kullanmadığı ve anne menarş yaşının 13 olduğu öğreniliyor. Fizik muayenesinde; bilateral Tanner evre 2 telarş, meme bölgesinde ısı artışı ve kızarıklık yok, adrenarş Tanner evre 1 olan hastanın serum LH seviyesi normal saptanıyor, en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Mini ergenlik",
      "Periferik erken ergenlik",
      "Santral erken ergenlik",
      "Galaktosel",
      "Adrenal tümör"
    ],
    "correctAnswer": "Mini ergenlik"
  },
  {
    "qNumber": "85",
    "question": "Aşağıdaki gastrointestinal semptom ve komplikasyonlardan hangisi Kistik Fibrozis'e özgü değildir?",
    "options": [
      "Hirschsprung hastalığı",
      "Distal intestinal obstrüksiyon sendromu",
      "Fibrozan kolonopati",
      "Portal hipertansiyon",
      "Mekonyum ileusu"
    ],
    "correctAnswer": "Hirschsprung hastalığı"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdaki hastalıklardan hangisi doğumdan itibaren dismorfik bulgularla ortaya çıkma eğilimindedir?",
    "options": [
      "Lizozomal depo hastalıkları",
      "Glikojen depo hastalıkları",
      "Üre döngüsü bozuklukları",
      "Organik asidemiler",
      "Galaktozemi"
    ],
    "correctAnswer": "Lizozomal depo hastalıkları"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdaki laboratuvar bulgularından hangisi metabolik taramayı tetikleyen bulgular arasında yer almaz?",
    "options": [
      "Lökositoz",
      "Hipoglisemi",
      "Hiperamonyemi",
      "Laktik asidoz",
      "Pansitopeni"
    ],
    "correctAnswer": "Lökositoz"
  },
  {
    "qNumber": "88",
    "question": "Genel kontrol için getirilen ve kız olarak büyütülen 3 aylık bir bebeğin fizik muayenesinde; genel durumu iyi, genital muayenesinde klitoris 19 mm ve sol inguinal kanalda 1x1 cm palpabl kitle saptanıyor, bu bebek için mevcut bulgularla aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Cinsel gelişim bozukluğu vardır",
      "3-beta-hidroksi steroid dehidrogenaz eksikliği vardır",
      "Mülleryan kanal defekti vardır",
      "Prader virilizasyon evresi 5 olarak değerlendirilmelidir",
      "Dany-Drash sendromu açısından Holter takılmalıdır"
    ],
    "correctAnswer": "Cinsel gelişim bozukluğu vardır"
  },
  {
    "qNumber": "89",
    "question": "5 yaş altındaki bir çocukta gastrointestinal sistemde yabancı cisim olarak görüldüğünde acil (24 saat içinde) çıkarılması gereken hangisidir?",
    "options": [
      "Düğme pil (20 mm)",
      "Toplu iğne",
      "Medeni para",
      "Plastik parçaları",
      "Tek mıknatıs"
    ],
    "correctAnswer": "Düğme pil (20 mm)"
  },
  {
    "qNumber": "90",
    "question": "Yabancı cisim aspirasyonu şüphesi olan bir çocukta çekilen Akciğer grafisinde yabancı bir cismin varlığını kuvvetle düşündüren bulgu hangisidir?",
    "options": [
      "Tek taraflı hava hapsi (hiperlüsensi)",
      "Yaygın infiltrasyonların varlığı",
      "Akciğer bazalinde kistik görünüm",
      "Diyafragmanın düzleşmesi",
      "Seviye veren kavitasyon görüntüsü"
    ],
    "correctAnswer": "Tek taraflı hava hapsi (hiperlüsensi)"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdakilerden hangisi 2 yaş üstündeki çocuklarda Akut Karın Ağrısı'nın nedenleri arasında sayılmaz?",
    "options": [
      "Nekrotizan Enterokolit",
      "İdrar Yolu Enfeksiyonları",
      "Üst Solunum Yolu Enfeksiyonu (Tonsillit, Farenjit)",
      "Kabızlık",
      "Apandisit"
    ],
    "correctAnswer": "Nekrotizan Enterokolit"
  },
  {
    "qNumber": "92",
    "question": "Aşağıdakilerden hangisi çocuklarda görülen akut apandisit ile ilgili doğru değildir?",
    "options": [
      "Kesin tanısı ultrasonografi ile konulur.",
      "Akut karın nedeni ile hastaneye hastaların çocukların 1/3'ini oluşturur.",
      "Erkek çocuklarda daha sık görülür ve <6 yaş genetik yatkınlık vardır.",
      "Etiyolojisinde lenfoid hiperplazi, fekoloid, yutulmuş yabancı cisim ya da parazitlerin yol açtığı lümende obstrüksiyon vardır.",
      "Kliniğinde göbek çevresinde başlayıp, sağ alt kadrana ilerleyen ağrı, iştahsızlık, bulantı ve kusma olabilir."
    ],
    "correctAnswer": "Kesin tanısı ultrasonografi ile konulur."
  },
  {
    "qNumber": "93",
    "question": "Dokuz aylık bir bebek aralıklı ağlama atakları, kanlı mukuslu gaita çıkarma ve konfüze görüntüde kliniğe başvuruyor. Bu hastada en olası tanıya yönelik hangi radyolojik tetkik öncelikli olarak istenmelidir?",
    "options": [
      "USG",
      "CT",
      "MR",
      "Sintigrafi",
      "Lomber ponksiyon"
    ],
    "correctAnswer": "USG"
  },
  {
    "qNumber": "94",
    "question": "Karın ağrısı şikayeti ile gelen 8 yaşındaki bir çocukta aşağıdaki tanılardan hangisi öncelikle düşünülmez?",
    "options": [
      "Nekrotizan enterokolit",
      "Mezenter lenfadenit",
      "Apandisit",
      "İdrar yolu enfeksiyonu",
      "Kolelitiazis"
    ],
    "correctAnswer": "Nekrotizan enterokolit"
  },
  {
    "qNumber": "95",
    "question": "13 yaşında erkek hasta sol kasıkta 2 saat önce birden bire başlayan ağrı şikayeti ile acil servise başvuruyor. Travma öyküsü yok. Fizik muayenesinde sol skrotumda şişlik, kızarıklık ve hassasiyet olduğu görülüyor. En uygun yaklaşım nasıl olmalıdır?",
    "options": [
      "Acil skrotal doppler USG ile değerlendirilir.",
      "Testis sintigrafisi istenir.",
      "Skrotal elevasyon önerilip kontrole çağrılır.",
      "İdrar tetkik ve kültürü istenip uygun antibiyoterapi başlanır.",
      "Antiinflamatuvar ve analjezik verilir."
    ],
    "correctAnswer": "Acil skrotal doppler USG ile değerlendirilir."
  },
  {
    "qNumber": "96",
    "question": "Bir aylık bebekte boynun sol tarafında ele gelen 2x1cm'lik sert kitle mevcuttur. Çocuk sürekli karşı tarafa bakmak istemektedir. Tanı ve tedaviniz nasıl olmalıdır?",
    "options": [
      "Tortikollis, boyun egzersizleri ile izlem",
      "Brakial kleft artığı, 1 yaşında cerrahi",
      "Dermoid kist, elektif koşullarda eksizyon",
      "Tiroglossal kist, 1 yaşında cerrahi",
      "Servikal nöroblastom, cerrahi eksizyon"
    ],
    "correctAnswer": "Tortikollis, boyun egzersizleri ile izlem"
  },
  {
    "qNumber": "97",
    "question": "Enürezis ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Enürezis tanısı için kronolojik yaşın en az 5 olması gerekir.",
      "Tanı için en az 6 ay boyunca haftada bir kez idrar kaçırma olması gerekir.",
      "Enürezis yalnızca gece görülen bir bozukluktur, gündüz enürezisi tanımlanmaz.",
      "Enürezis vakalarının büyük kısmı anatomik anomalilerden kaynaklanır.",
      "Enürezis genellikle erişkin döneme kadar aynı sıklıkla devam eder."
    ],
    "correctAnswer": "Enürezis tanısı için kronolojik yaşın en az 5 olması gerekir."
  },
  {
    "qNumber": "98",
    "question": "16 yaş erkek hasta acil servise iki saat önce başlayan boynunda kasılma, ellerde titreme sebebiyle acile başvuran hasta tarafımıza danışılıyor. Hastanın alınan öyküsünde Otizm Spektrum Bozukluğu sebebiyle çocuk ve ergen psikiyatrisi takibi olduğu, sinirlilik, kendine etrafa zarar verme davranışlar gibi şikayetlerinden dolayı yakın zamanda bir ilaç tedavisi başlandığı öğrenilmiştir. Hastanın güncel tedavisinin risperidon (antipsikotik) 2 mg/gün olduğu yaklaşık 6 saat önce etrafa zarar verici davranışlarının olması sebebiyle acil servis başvurularında hastaya IM olarak norodol (haloperidol) (antipsikotik) 5 mg/ml tedavisi uygulandığı bilgisi edinilmiştir. Hastanın bilinen ek bir hastalığı bulunmamaktadır. Hastanın fizik muayenesinde hastanın boyun kasında katılık olduğu olduğu tespit edilmiştir. Hastanın vital değerleri KB:120/80mmHg, Ateş: 36.6°C, Nabız: 80 atim/dk ve solunum sayısı 13/dk olarak tespit edilmiştir. Bu hastada mevcut durumda düşünülmesi gereken en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Ekstrapiramidal sistem yan etkisi",
      "Nöroleptik malign sendrom",
      "Antikolinerjik Sendrom",
      "Serotenerjik Sendrom",
      "Katatoni"
    ],
    "correctAnswer": "Ekstrapiramidal sistem yan etkisi"
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi pediatrik akciğer grafisi için yanlıştır?",
    "options": [
      "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir.",
      "Yenidoğanda kardiyotorasik oranın üst sınırı %65'tir.",
      "Hiler vasküler konturlar erişkindeki gibi belirgin değildir.",
      "Anterior bileşke çizgisi izlenmez.",
      "Timus gölgesi nedeni ile aorta ve ana pulmoner arteri seçmek zordur."
    ],
    "correctAnswer": "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir."
  },
  {
    "qNumber": "100",
    "question": "Yenidaoğan andoöen filimleriyle ilgili yanlış şıkı işaretleyin ?",
    "options": [
      "Yenidoğanda gazsız abdom nekrotizan enterokloit için patognomonik bulgudur.",
      "Yenidoğanda gastrointestinal sisteme hava doğumdan sonra ilk nefesle girer",
      "Doğumdan sonraki ilk 10-15 dakikada midede hava bulunur",
      "Doğumdan sonraki ilk 3-6 saatte tüm ince barsaklarda hava izlenir",
      "Doğumdan sonraki ilk 12-24 saatte kalın barsaklarda hava izlenir"
    ],
    "correctAnswer": "Yenidoğanda gazsız abdom nekrotizan enterokloit için patognomonik bulgudur."
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
