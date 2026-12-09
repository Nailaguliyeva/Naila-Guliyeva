import type { JournalChapterId } from '../data/journalData';
import type { TransitionKind } from '../components/journal/transitions/transitionTypes';
import type { WindowWeatherScene } from '../components/journal/StoryWindow';

export const AZ_CHAPTERS: Record<
  JournalChapterId,
  { navShort: string; label: string; subtitle: string; scrapNote: string; folioLabel: string }
> = {
  toc: {
    navShort: 'Mündəricat',
    label: 'Mündəricat',
    subtitle: 'Göstəricini aç',
    scrapNote: 'Maraqlandığın istənilən fəsildən başlaya bilərsən',
    folioLabel: 'Başlıq · Vərəq I',
  },
  home: {
    navShort: 'Ana Səhifə',
    label: 'Ana səhifə',
    subtitle: 'Polaroid və isti lampa',
    scrapNote: 'Otağı işıqlandırmaq üçün mis zənciri çək',
    folioLabel: 'Fəsil 01 · Vərəq II',
  },
  about: {
    navShort: 'Haqqımda',
    label: 'Haqqımda',
    subtitle: 'Dörd albom səhifəsi',
    scrapNote: 'Nailiyyətlər, xarakter, dəyərlər və zaman xətti',
    folioLabel: 'Fəsil 02 · Vərəq III',
  },
  projects: {
    navShort: 'Layihələr',
    label: 'Universitet layihələrim',
    subtitle: 'Layihə qovluqları və videolar',
    scrapNote: 'Logic Gates, Hour of AI və Robototexnika',
    folioLabel: 'Fəsil 03 · Vərəq IV',
  },
  hobbies: {
    navShort: 'Hobbilər',
    label: 'Hobbilərim və maraqlarım',
    subtitle: '3D kitabxana və vinil pleyer',
    scrapNote: 'YouTube güşəsi, məntiq pazlı, 3D rəf və musiqi',
    folioLabel: 'Fəsil 04 · Vərəq V',
  },
  'ocean-game': {
    navShort: 'Okean Oyunu',
    label: 'Oyun oyna',
    subtitle: 'Okean Xatırlayır',
    scrapNote: 'Rəngli çarx, 3D şüşə qablar və xatirə arxivi',
    folioLabel: 'Fəsil 05 · Vərəq VI',
  },
  'secret-message': {
    navShort: 'Gizli Məktub',
    label: 'Mənə gizli məktub göndər',
    subtitle: 'Möhürlənmiş çəhrayı zərf',
    scrapNote: 'Gündəliyimdə sakit bir fikir burax',
    folioLabel: 'Fəsil 06 · Vərəq VII',
  },
};

export const AZ_PROFILE = {
  brandTitle: 'Nailənin Kiçik Dünyası',
  fullName: 'Nailə Quliyeva',
  university: 'ADA Universiteti',
  course: 'İnformasiya Sistemlərinin Əsasları',
  welcomeQuote:
    'Hər səhifə həyatımın bir fəslini əks etdirir, əziz ziyarətçi — iç dünyamı və düşüncələrimi mənimlə birlikdə kəşf et.',
  polaroidCaption: 'Nailə · ADA Universiteti ♡',
  foldedWelcomeNote:
    'Əziz oxucu, iç dünyamı kəşf etdiyin üçün təşəkkür edirəm! Məkanını işıqlandırmaq üçün zənciri çəkməyi, interaktiv 3D kitab rəfimə nəzər salmağı və getməzdən əvvəl o şirin kiçik zərfə gizli bir mesaj buraxmağı unutma.',
};

export const AZ_AUTHOR_NOTES = {
  toc: 'Psst! Hər fəsildə gizlənmiş ulduz stikerlərini, lent əlfəcinlərini və kliklənən möhürləri kəşf etmək üçün ətrafa bax.',
  projects:
    'Məntiq sxemlərinin praktikada necə işlədiyini müşahidə etmək nəzəri biliklərimi real həyat təcrübəsinə çevirdi.',
  bookshelf:
    'Kitab oxumaq mənim üçün istər akademik, istər gündəlik həyat, istərsə də digər çətinliklərlə bağlı hər şeydən sıxıldığım anlarda üz tutduğum çıxış yollarından biridir.',
  music:
    'Mahnıların qəlbimdə çox özəl yeri var. Mənim üçün onlar bir növ sehrli vasitə kimidir, çünki onları dinlədikcə vaxtilə itmiş müəyyən xatirələr yenidən canlanır və ya çox vaxt xəyal qurmağıma kömək edir.',
};

export const AZ_ABOUT = {
  entry01Title: 'Qeyd 01 — Mən kiməm?',
  entry01Paragraphs: [
    'Salam! Mən Nailə Quliyeva, ADA Universitetində İT tələbəsiyəm.',
    'ADA Universitetinə Dövlət İmtahan Mərkəzinin qəbul imtahanında 700 baldan 656.6 bal toplayaraq qəbul olmuşam.',
    'Düzünü desəm, hələlik belə bir veb-saytı təkbaşına qurmaq üçün tam texniki bacarıqlara sahib deyiləm. Amma çoxlu ideyam var idi — fikirlərimi AI dostlarımla bölüşdüm və birlikdə bu dünyanı yaratdıq!',
    'Ümid edirəm bu, hələ başlanğıcdır. Gələcəkdə proqram tərtibatçısı olmağı, texniki bacarıqlarımı inkişaf etdirməyi və saytları, layihələri tamamilə özüm qurmağı hədəfləyirəm.',
    'Hələlik isə bu saytı xəyal gücümün, marağımın və arzularımın kiçik bir əksi kimi qəbul edə bilərsiniz.',
  ],
  entry02Title: 'Qeyd 02 — Xarakterim',
  entry02Paragraphs: [
    'Mən introvert və ekstravert arasında bir yerdəyəm. Bəzən sakit qalmağı və öz dünyama çəkilməyi sevirəm; bəzən isə çox danışqan və ünsiyyətcil ola bilirəm.',
    'Bu, əslində harada olmağımdan, kiminlə ünsiyyət qurmağımdan və ətrafdakı mühitin, insanların mənə nə dərəcədə rahatlıq verməsindən asılıdır.',
    'Düşünürəm ki, tam olaraq nə biri, nə də digəriyəm — və bu halımla özümü çox rahat hiss edirəm.',
  ],
  entry03Title: 'Qeyd 03 — Nəyə dəyər verirəm',
  entry03Intro:
    'Uğur mənim üçün həqiqətən dəyər verdiyim bir anlayışdır. Çoxlu arzularım, məqsədlərim və həyata keçirmək istədiyim işlər var. Öyrənəcəyim hələ çox şey olduğunu bilirəm, amma inanıram ki, şəxsi inkişaf bu yolun ən vacib hissəsidir.',
  valuesList: [
    'Uğur',
    'Şəxsi inkişaf',
    'Müstəqillik',
    'Davamlı öyrənmə',
    'Əzm və hədəf',
  ],
  entry04Title: 'Qeyd 04 — Xəyallarım',
  dreamsList: [
    {
      id: 'dream-abroad',
      text: 'ABŞ-da və ya maraq doğuran başqa bir xarici ölkədə təhsil almaq.',
    },
    {
      id: 'dream-gpa',
      text: 'ADA Universitetində daha yüksək ortalama (GPA) əldə etmək.',
    },
    {
      id: 'dream-growth',
      text: 'Özümün ən yaxşı və ən inamlı versiyasına çevrilmək.',
    },
  ],
  footnote: 'Hələ də öyrənirəm, hələ də xəyal qururam və hələ yolun başındayam.',
};

export const AZ_TIMELINE: Record<
  string,
  { step: string; title: string; tag: string; handwrittenNote: string }
> = {
  'tl-past-1': {
    step: 'Keçmiş · 01',
    title: 'Qəbul imtahanı nailiyyəti: 656.6 / 700',
    tag: 'Başlanğıc Nöqtəsi',
    handwrittenNote:
      'DİM-dən maksimum bal toplamaq üçün gecəyarısına qədər oxuduğum vaxtları aydın xatırlayıram, çünki orta məktəbdən bəri ADA Universiteti mənim arzuladığım universitet idi.',
  },
  'tl-past-2': {
    step: 'Keçmiş · 02',
    title: 'ADA Universitetinə doğru yolum',
    tag: 'Başlanğıc Nöqtəsi',
    handwrittenNote:
      'DİM-dən maksimum bal toplamaq üçün gecəyarısına qədər oxuduğum vaxtları aydın xatırlayıram, çünki orta məktəbdən bəri ADA Universiteti mənim arzuladığım universitet idi.',
  },
  'tl-present-1': {
    step: 'İndi · 03',
    title: 'ADA Universitetində İT təhsili',
    tag: 'Hazırkı Mərhələ',
    handwrittenNote:
      'İnformasiya Sistemlərinin Əsasları kimi baza fənlərini öyrənmək, komanda yoldaşları ilə işləmək və sistemlərin necə düşündüyünü kəşf etmək.',
  },
  'tl-present-2': {
    step: 'İndi · 04',
    title: 'Texnologiyanı araşdırmaq və proqramlaşdırma öyrənmək',
    tag: 'Hazırkı Mərhələ',
    handwrittenNote:
      'Tərifləri əzbərləməkdənsə, məntiq qapılarının, kodun və anlayışların zehnimdə təbii şəkildə yerinə oturması üçün fikirləri hissələrə ayırmağı sevirəm.',
  },
  'tl-present-3': {
    step: 'İndi · 05',
    title: 'AI dəstəyi ilə ilk şəxsi veb-saytımı yaratmaq',
    tag: 'Hazırkı Mərhələ',
    handwrittenNote:
      'Xəyalımı, çəhrayı gündəlik ideyasını, kitablarımı və hekayəmi gətirdim — AI dostlarımla birlikdə təsəvvürü interaktiv səhifələrə çevirdik.',
  },
  'tl-present-4': {
    step: 'İndi · 06',
    title: 'Bacarıqlarımı inkişaf etdirmək və daha müstəqil olmaq',
    tag: 'Hazırkı Mərhələ',
    handwrittenNote:
      'Adi mühazirələrdən kənarda ingilis dilində YouTube videoları, kitablar və öz səsimi gücləndirən kiçik sınaqlar vasitəsilə öyrənmək.',
  },
  'tl-future-1': {
    step: 'Xəyal · 07',
    title: 'Peşəkar proqram tərtibatçısı olmaq',
    tag: 'Gələcək Xəyallar',
    handwrittenNote:
      'Bir gün saytları, alətləri və yaradıcı proqramları tamamilə özüm dizayn edib kodlaşdırmağı — ideyaları birbaşa işləyən reallığa çevirməyi arzulayıram.',
  },
  'tl-future-2': {
    step: 'Xəyal · 08',
    title: 'Xaricdə, xüsusilə imkan olarsa ABŞ-da təhsil almaq',
    tag: 'Gələcək Xəyallar',
    handwrittenNote:
      'Beynəlxalq kampusda addımlamağı, fərqli dünyalardan insanlarla tanış olmağı və marağımın məni nə qədər uzağa apara biləcəyini görməyi xəyal edirəm.',
  },
  'tl-future-3': {
    step: 'Xəyal · 09',
    title: 'Akademik göstəricilərimi daha da yüksəltmək',
    tag: 'Gələcək Xəyallar',
    handwrittenNote:
      'Daha davamlı vərdişlər, dərin diqqət və hər layihədən duyduğum səmimi qürurla ADA Universitetində daha yüksək GPA hədəfləyirəm.',
  },
  'tl-future-4': {
    step: 'Xəyal · 10',
    title: 'Daha inamlı, müstəqil və güclü bir versiyama çevrilmək',
    tag: 'Gələcək Xəyallar',
    handwrittenNote:
      'Sakitliklə özümün ən yaxşı və qətiyyətli versiyama doğru böyümək — hələ öyrənən, hələ xəyal quran və inkişafı heç vaxt dayandırmayan biri olmaq.',
  },
};

export const AZ_PROJECTS: Record<
  string,
  {
    code: string;
    collaborativeLabel: string;
    shortDescription: string;
    myContributionPlaceholder: string;
  }
> = {
  'proj-logic-gates': {
    code: 'Dosye 01',
    collaborativeLabel: 'Birgə Komanda Layihəsi',
    shortDescription:
      'AND və NOT qapıları da daxil olmaqla əsas məntiq qapılarını qurub sınaqdan keçirmək üçün birlikdə işlədik. Öyrəndiyimiz giriş və çıxışların fiziki sxemdə necə işlədiyini görmək çox maraqlı idi.',
    myContributionPlaceholder:
      'Layihə videosunda AND məntiq qapısını qurdum və NOT qapısını izah etdim.',
  },
  'proj-hour-of-ai': {
    code: 'Dosye 02',
    collaborativeLabel: 'Birgə Komanda Layihəsi',
    shortDescription:
      'Komandamız — Komanda 40 — şagirdlərə interaktiv fəaliyyətlər vasitəsilə hesablama və süni intellekt anlayışlarını tanıtdığımız «Hour of AI» dərsi təşkil etdi. Dərsi əvvəlcədən hazırladıq və hər kəs üçün maraqlı etmək üçün birlikdə çalışdıq.',
    myContributionPlaceholder:
      'Tədris, mühazirənin hazırlanması, təlimatın hazırlanması.',
  },
  'proj-robotics': {
    code: 'Dosye 03',
    collaborativeLabel: 'Birgə Komanda Layihəsi',
    shortDescription:
      'Bu layihə üçün komandamız trek üzərində xətti izləyə bilən bir robot qurdu. Robotun fiziki hissələri və sensorları üzərində işlədik, sonra isə hərəkətini sınaqdan keçirdik. Robotumuzu videoda iş başında görə bilərsiniz.',
    myContributionPlaceholder:
      'Layihə videosunda əlavə izah verdim.',
  },
};

export const AZ_PUZZLES: Record<string, { label: string; note: string }> = {
  'pz-logic': {
    label: 'Məntiq',
    note: 'Çoxlu təlimatları əzbərləmək əvəzinə gizli qanunauyğunluqları dərk etmək.',
  },
  'pz-problem': {
    label: 'Problem həlli',
    note: 'Mürəkkəb anlayışları rahat başa düşülən hissələrə bölmək.',
  },
  'pz-critical': {
    label: 'Tənqidi düşüncə',
    note: 'Verilən məlumatı tənqidi şəkildə təhlil etmək.',
  },
  'pz-curiosity': {
    label: 'Maraq',
    note: 'Adi dərslərdən kənarda daha çox şey öyrənmək.',
  },
  'pz-creativity': {
    label: 'Yaradıcılıq',
    note: 'Cəlbedici ideyalar fikirləşib tapmaq.',
  },
};

export const AZ_BOOKS: Record<
  string,
  {
    displayTitle?: string;
    ratingDisplay: string;
    collectionTag?: string;
    synopsisLabel: string;
    synopsis: string;
    reflections: string[];
  }
> = {
  'book-enkaz': {
    ratingDisplay: '★★★★★ (5/5)',
    synopsisLabel: 'Kitab haqqında',
    synopsis:
      'Beş gənc yad insan — Kumru, Uraz, Nisan, Eren və Bulut — qeyri-adi bir televiziya yarışmasına qatılır. Onlar dağıdılmış bir evdə oyanır və yeraltı mühitdə ipuclarını izləyərək yolu tapmalı olurlar. Adi yarışma kimi başlayan hadisələr getdikcə gözlənilməz açılışlar, insan münasibətləri və gizli mübarizələrlə dolu mürəkkəb bir səyahətə çevrilir.',
    reflections: [
      'Bəzən sağ qalmağın ən çətin hissəsi davam etmək üçün bir səbəb tapmaqdır.',
      'Dağıntıların altında belə ümid nəfəs almağın bir yolunu tapa bilər.',
      'Şərait insanın əsl üzünü üzə çıxarana qədər onu heç vaxt tam tanımırsan.',
      'Bəzi bağlar hər şeyin dağıldığı yerdə yaranır.',
    ],
  },
  'book-no26': {
    displayTitle: 'No. 26 (No. 26 & Daire 7)',
    ratingDisplay: '★★★★☆ (4/5)',
    collectionTag: 'Seriya: No. 26 seriyası',
    synopsisLabel: 'Seriya haqqında',
    synopsis:
      'Hekayə No. 26-dakı gözlənilməz qarşılaşmadan sonra həyatları bir-birinə qarışan Mine və Efedən bəhs edir. Mine keçmişindən ağır xatirələr daşıyır, Efenin qəfil şöhrəti isə öz çətinliklərini gətirir. Onların hekayəsi Daire 7-də davam edərək sevginin, ağrılı xatirələrin, ailə təcrübələrinin və yeni başlanğıcların həyatlarını necə formalaşdırdığını araşdırır.',
    reflections: [
      'Bəzi qarşılaşmalar bütün bir həyatın istiqamətini dəyişir.',
      'Hər təbəssümün arxasında heç kimin bilmədiyi bir hekayə ola bilər.',
      'Bəzən həyatımıza gözlənilmədən girən insanlar ən çox xatırladıqlarımıza çevrilir.',
      'Sevgi hər zaman kimisə tapmaq deyil; bəzən özünü tapmaqdır.',
    ],
  },
  'book-daire7': {
    displayTitle: 'Daire 7 (No. 26 & Daire 7)',
    ratingDisplay: '★★★★☆ (4/5)',
    collectionTag: 'Seriya: No. 26 seriyası',
    synopsisLabel: 'Seriya haqqında',
    synopsis:
      'Hekayə No. 26-dakı gözlənilməz qarşılaşmadan sonra həyatları bir-birinə qarışan Mine və Efedən bəhs edir. Mine keçmişindən ağır xatirələr daşıyır, Efenin qəfil şöhrəti isə öz çətinliklərini gətirir. Onların hekayəsi Daire 7-də davam edərək sevginin, ağrılı xatirələrin, ailə təcrübələrinin və yeni başlanğıcların həyatlarını necə formalaşdırdığını araşdırır.',
    reflections: [
      'Keçmiş haqqında danışmağı dayandırsaq da, o yoxa çıxmır.',
      'Bəzi qapıları açmaq çətindir, amma onları arxada buraxmaq daha da çətindir.',
      'Birlikdə böyümək həm də ağrıdan şeylərlə üzləşməyi öyrənmək deməkdir.',
      'Hər yeni başlanğıc özündən əvvəl gələn hər şeyin izlərini daşıyır.',
    ],
  },
  'book-otenazi': {
    ratingDisplay: '★★★★★ (5/5)',
    synopsisLabel: 'Kitab haqqında',
    synopsis:
      'Yeşil özünü sirlərin, güc mübarizələrinin və gizli niyyətlərin gündəlik həyatı idarə etdiyi sirli və təhlükəli Ötenazi Okulu adlı müəssisədə tapır. Qeyri-müəyyənlik və asanlıqla güvənə bilməyəcəyi insanlarla əhatələnmiş halda çətin seçimlər və gözlənilməz həqiqətlərlə dolu bir dünyada yolunu tapmalıdır. Əsər fantaziya, sirr, gərginlik, cəsarət və sağ qalmaq mövzularını birləşdirir.',
    reflections: [
      'Həqiqət çox vaxt bizə inanmağımız deyilən şeylərin arxasında gizlənir.',
      'Hər kəsin gizlədəcək bir şeyi olanda etibar mürəkkəbləşir.',
      'Bəzən cəsarət ətrafındakı dünyanı sorğulamaq deməkdir.',
      'Hər canavar qorxunc görünmür və hər qəhrəman qəhrəman kimi davranmır.',
    ],
  },
  'book-donusum': {
    displayTitle: 'Dönüşüm (Çevrilmə)',
    ratingDisplay: '★★★★★ (5/5)',
    synopsisLabel: 'Kitab haqqında',
    synopsis:
      'Qreqor Zamza bir səhər oyanıb nəhəng həşərata bənzər bir varlığa çevrildiyini görür. Adi həyatına davam edə bilməyən Qreqor ətrafındakılardan, xüsusən də ailəsindən getdikcə daha çox təcrid olunur. Kafka bu qeyri-adi çevrilmə vasitəsilə yadlaşmanı, kimliyi, ailə münasibətlərini, tənhalığı və cəmiyyət tərəfindən qəbul olunmağın mənasını araşdırır.',
    reflections: [
      'İnsan bir vaxtlar ev dediyi yerdə belə yad birinə çevrilə bilər.',
      'Bəlkə də ən ağrılı çevrilmə başqalarının sənə baxışının dəyişməsidir.',
      'Başa düşülmək və qəbul olunmaq həmişə eyni şey deyil.',
      'Bəzən tənhalıq insanın fiziki olaraq tək qalmasından çox əvvəl başlayır.',
    ],
  },
  'book-oluler': {
    ratingDisplay: '★★★★☆ (4/5)',
    synopsisLabel: 'Kitab haqqında',
    synopsis:
      'Gökçe Korkmaz yoxa çıxıb daha sonra ölü tapıldıqda onun işi ilə bağlı sirr açılmamış qalır. İllər sonra başqa bir cinayət keçmişi yenidən gündəmə gətirir və köhnə dostları əslində nə baş verdiyini araşdırmaq üçün bir araya toplayır. Cavab axtarışı zamanı gizli sirlər, mürəkkəb münasibətlər və həll olunmamış xatirələr üzə çıxır.',
    reflections: [
      'Keçmiş səssiz ola bilər, amma sirləri heç vaxt səslənməkdən dayanmır.',
      'Cavabsız qalan hər sual arxasında bir kölgə buraxır.',
      'Bəzən həqiqət ən kiçik təfərrüatlarda gizlənir.',
      'İnsanlar eyni hekayənin fərqli versiyalarını xatırlayırlar.',
    ],
  },
  'book-veronika': {
    ratingDisplay: '★★★½☆ (3.5/5)',
    synopsisLabel: 'Kitab haqqında',
    synopsis:
      'Hadisələri Sloveniyada cərəyan edən roman Veronikanın həyatını dəyişən bir dövrdə çox fərqli təcrübə və baxış bucaqlarına malik insanlarla qarşılaşmasından bəhs edir. Paulo Koelyo bu qarşılaşmalar vasitəsilə həyatın mənasını, fərdiliyi, azadlığı, ictimai gözləntiləri, psixoloji sağlamlığı və öz varlığını qiymətləndirməyin önəmini araşdırır.',
    reflections: [
      'Normallıq hər zaman xoşbəxtliklə eyni şey deyil.',
      'Azadlıq bizə qoyulan gözləntiləri sorğuladığımız zaman başlayır.',
      'Fərqli bir baxış bucağı bütün bir həyatın mənasını dəyişə bilər.',
      'Bəlkə də tam yaşamaq özünə fərqli olmağa icazə verməkdir.',
    ],
  },
  'book-humans': {
    ratingDisplay: '★★★½☆ (3.5/5)',
    synopsisLabel: 'Kitab haqqında',
    synopsis:
      'Sirli bir yadplanetli Yerə gəlir və Kembric riyaziyyatçısı Endryu Martinin şəxsiyyətini mənimsəyir. Əvvəlcə insanlardan heyrətlənməyən və onları anlamaqda çətinlik çəkən qonaq insan davranışlarını, münasibətləri, duyğuları və gündəlik adətləri dərk etməyə çalışır. Amma adi insan həyatını yaşadıqca onun baxış bucağı tədricən dəyişir.\n\nYumor, elmi fantastika və dərin müşahidələr vasitəsilə roman sevgi, ailə, aidiyyət hissi, insan təbiəti və qüsursuz olmadan insan olmağın gözlənilməz gözəlliyini araşdırır.',
    reflections: [
      'Bəzən kənardan baxan biri vərdişlərin bizə unutdurduğu detalları görə bilir.',
      'Ən kiçik adi anlar həyatı qeyri-adi edən şeyləri üzə çıxara bilər.',
      'İnsanları anlamaq ilk təəssüratların arxasına baxdığımız zaman başlayır.',
      'İnsan olmaq qarışıq, qüsurlu və gözlənilməz dərəcədə gözəldir.',
    ],
  },
};

export const AZ_WHEEL_THEMES: Record<
  string,
  { label: string; bottleName: string; bottleDetail: string }
> = {
  pink: {
    label: 'Çəhrayı',
    bottleName: 'Qızılgül Şüşəsi',
    bottleDetail: 'Çəhrayı kvars şüşə, qızılgül-qızılı boğazlıq və zərif ləçək möhürü',
  },
  'baby-blue': {
    label: 'Açıq mavi',
    bottleName: 'Gecəyarısı Şüşəsi',
    bottleDetail: 'Dəniz dumanı və gecə mavisi şüşə, gümüşü ulduz işığı halqası',
  },
  purple: {
    label: 'Bənövşəyi',
    bottleName: 'Xəyal Şüşəsi',
    bottleDetail: 'Ametist damcısı formalı şüşə və zərif atlas lent',
  },
  yellow: {
    label: 'Sarı',
    bottleName: 'Günəş Şüası Şüşəsi',
    bottleDetail: 'İsti bal-kəhrəba şüşə və günəşli mis çərçivə',
  },
  emerald: {
    label: 'Zümrüd',
    bottleName: 'Zümrüd Şüşəsi',
    bottleDetail: 'Meşə yaşılı şüşə, qurudulmuş yarpaq ipi və qızılı gerb',
  },
  orange: {
    label: 'Narıncı',
    bottleName: 'Ərik Şəfəqi Şüşəsi',
    bottleDetail: 'İsti terrakota dəniz şüşəsi və mis boğaz halqası',
  },
  red: {
    label: 'Qırmızı',
    bottleName: 'Yaqut Mürəkkəb Şüşəsi',
    bottleDetail: 'Dərin nar-yaqut şüşə və qədim mum möhür halqası',
  },
  turquoise: {
    label: 'Firuzəyi',
    bottleName: 'Laquna Şüşəsi',
    bottleDetail: 'Zərif firuzəyi dəniz şüşəsi və mirvari naxışlı halqa',
  },
  lavender: {
    label: 'Lavanda',
    bottleName: 'Alatoran Lavanda Şüşəsi',
    bottleDetail: 'Buzlu yasəmən şüşə və gümüşü aypara bəzəyi',
  },
  peach: {
    label: 'Şaftalı',
    bottleName: 'Mərcan Qabıq Şüşəsi',
    bottleDetail: 'Zərif mərcan-krem şüşə və mirvari parıltılı səth',
  },
  mint: {
    label: 'Nanə',
    bottleName: 'Dəniz Köpüyü Şüşəsi',
    bottleDetail: 'Şəffaf nanə-yaşıl şüşə və dəniz krujeva lenti',
  },
  gold: {
    label: 'Qızılı',
    bottleName: 'Qızılı Üfüq Şüşəsi',
    bottleDetail: 'Şampan-qızılı zolaqlı şüşə və antik mis medalyon',
  },
};

export const AZ_BOTTLE_QUOTES: Record<string, { text: string; author: string }> = {
  'q-02': {
    text: 'Yaşamaq dünyada ən nadir şeydir. İnsanların çoxu sadəcə mövcuddur, vəssalam.',
    author: 'Oskar Uayld',
  },
  'q-03': { text: 'Gerçək olan hər şey əvvəlcə xəyal edilmişdir.', author: 'Anonim' },
  'q-04': { text: 'Bu qədər yolu sadəcə buraya qədər gəlmək üçün qət etməmişəm.', author: 'Anonim' },
  'q-07': {
    text: 'Dəlilik toxunuşu olmadan heç bir böyük zəka mövcud olmamışdır.',
    author: 'Seneka (Aristotelə istinadla)',
  },
  'q-08': {
    text: 'Mən heç vaxt asanlıqla tərif edilmək istəmirəm.',
    author: 'Mənbəsi təsdiqlənməyib',
  },
  'q-09': {
    text: 'Kimsəni incitməyə cəsarəti çatmayan şəxs dürüst ola bilməz.',
    author: 'Tomas Peyn',
  },
  'q-12': {
    text: 'Kitablar başqa bir yerdə olmaq arzusunda olan insanlar üçündür.',
    author: 'Mənbəsi təsdiqlənməyib',
  },
  'q-13': {
    text: 'Rəqs etdiyi görünənlər musiqini eşitməyənlər tərəfindən dəli hesab edilirdi.',
    author: 'Anonim',
  },
  'q-14': {
    text: 'Geri qayıdıb başlanğıcı dəyişə bilməzsən, amma olduğun yerdən başlayıb sonluğu dəyişə bilərsən.',
    author: 'Ceyms R. Şermandan uyğunlaşdırılıb',
  },
  'q-16': {
    text: 'Nə qədər çox bilsən, bilmədiyin şeylərin nə qədər çox olduğunu bir o qədər anlayırsan.',
    author: 'Anonim',
  },
  'q-21': {
    text: 'Bəsirət başqalarına görünməyəni görmək sənətidir.',
    author: 'Mənbəsi təsdiqlənməyib',
  },
  'q-26': {
    text: 'Ən incə ruhlar ağrını öz içində udub başqalarına dadızdırmamağı bacaranlardır.',
    author: 'Brent Şavnor',
  },
  'q-29': {
    text: 'Və bəzən bütün əngəllərə, bütün məntiqə baxmayaraq, biz yenə ümid edirik.',
    author: 'Anonim',
  },
  'q-30': {
    text: 'Dünən az qala ölmüşdüm, sabah bəlkə öləcəyəm, amma bu gün diri, möhtəşəm şəkildə diriyəm.',
    author: 'Robert Cordan',
  },
  'q-31': {
    text: 'Amma biz sadəcə oturub əbədiyyətə qədər yaralarımıza baxa bilmərik.',
    author: 'Mənbəsi təsdiqlənməyib',
  },
  'q-32': {
    text: 'Qorxu dəvət edildiyi yerə gedir.',
    author: 'Ted Vilyams',
  },
  'q-34': {
    text: 'Əgər ən pisini bu qədər çox düşünə bilirsənsə, niyə ən yaxşısını da o qədər çox düşünməyəsən?',
    author: 'Anonim',
  },
  'q-35': {
    text: 'Hər gün gözəl olmayacaq, amma hər günün içində bir gözəllik var.',
    author: 'Anonim',
  },
  'q-36': {
    text: 'Bilmirəm, sadəcə içimdə hər şeyin mənim üçün yaxşı alınacağına dair dəli bir inam var.',
    author: 'Anonim',
  },
  'q-37': {
    text: 'Unutma, daha yaxşı şeylərin başlaması üçün bəzi şeylər bitməlidir.',
    author: 'Anonim',
  },
  'q-38': {
    text: 'Məsələ bundadır ki, vaxtının olduğunu düşünürsən.',
    author: 'Buddaya istinad edilir',
  },
  'q-39': {
    text: 'Biliyin məqsədi bilik deyil, əməldir.',
    author: 'Aristotel',
  },
  'q-40': {
    text: 'Yanan bir evdə doğulanda bütün dünyanın od içində olduğunu düşünürsən. Amma elə deyil.',
    author: 'Riçard Kadri',
  },
  'q-41': {
    text: 'Düşünün. Çünki hələ qadağan edilməyib.',
    author: 'Corc Oruellin «1984» əsərindən uyğunlaşdırılıb',
  },
  'q-42': {
    text: 'Uğurun bədəlini bir dövr üçün ödəməyənlər, bacarmamağın bədəlini bir ömür boyu ödəyərlər.',
    author: 'Anonim',
  },
  'q-43': {
    text: 'Fərqli olduğum üçün mənə gülürlər; hamısı eyni olduğu üçün mən onlara gülürəm.',
    author: 'Kurt Kobeynə istinad edilir',
  },
  'q-44': {
    text: 'Bir mahnını başa çəkib təkrar-təkrar dinləyirsənsə, o başa çəkdiyin mahnı deyil, xəyallarındır.',
    author: 'Pablo Neruda',
  },
  'q-45': {
    text: 'Həmişə etməkdən qorxduğun şeyi et.',
    author: 'Ralf Uoldo Emerson',
  },
  'q-46': {
    text: 'Kitab oxuyan insanlar dünyanı yalnız öz gözləri ilə deyil, saysız-hesabsız insanların ruhani baxışları ilə görə bilirlər.',
    author: 'Stefan Svayq',
  },
  'q-47': {
    text: 'Heç vaxt keçmişinin əsiri olma. O, sadəcə bir dərs idi, ömürlük hökm deyil.',
    author: 'Anonim',
  },
  'q-48': {
    text: 'Və ay kimi, yenidən dolğun hiss etmək üçün boşluq mərhələlərindən keçməliyik.',
    author: 'Anonim',
  },
};

export const AZ_NAILA_THOUGHTS: Record<string, string> = {
  'naila-01':
    'Arxasınca qaçılacaq o qədər hobbi, izləniləcək filmlər, dinləniləcək mahnılar, oxunacaq kitablar və sonsuz məşğuliyyətlər var, amma insanlar yenə də qane olmur, sıxıldıqlarından şikayət edirlər.',
  'naila-02':
    'Əgər mənim yaşadıqlarımdan keçməmisənsə, o zaman mənə həddindən artıq reaksiya verdiyimi deməyə haqqın yoxdur.',
  'naila-03':
    'Özümü o qədər yorğun hiss edirəm ki, sanki axıdacaq göz yaşım, ayağa qalxmağa gücüm qalmayıb, amma kimin vecinədir, final imtahanlarım var.',
  'naila-04':
    'Bəlkə nə vaxtsa hər şey yaxşı olacaq.',
  'naila-05':
    'Yorğunluğum təslim olmaq üçün bəhanəm ola bilməz.',
};

export const AZ_WINDOW_SCENES: Record<
  WindowWeatherScene,
  { title: string; caption: string }
> = {
  'night-stars': {
    title: 'Ulduzlu Gecə',
    caption: 'Jurnaldan kənarda açıq sular üzərində sakit ulduzlar və ay işığı.',
  },
  'sunny-morning': {
    title: 'Günəşli Səhər',
    caption: 'Pəncərə kənarına yumşaq şəkildə düşən isti səhər günəşi.',
  },
  'soft-afternoon': {
    title: 'Zərif Günorta',
    caption: 'Kampus masalarının üstündə sakit gündüz işığı və yüngül buludlar.',
  },
  'rainy-afternoon': {
    title: 'Yağışlı Günorta',
    caption: 'Şüşəyə yavaşca toxunan yağış — kitab oxumaq üçün mükəmməl hava.',
  },
  'colorful-hobbies': {
    title: 'Parlaq Xəyal',
    caption: 'Çəhrayı, ərik və açıq səma çalarlarında parlayan pastel buludlar.',
  },
  'golden-sunrise': {
    title: 'Qızılı Şəfəq',
    caption: 'Çəhrayı səhər buludlarının üzərindən yüksələn ilk qızılı şəfəq işığı.',
  },
};

export const AZ_TRANSITION_TITLES: Record<
  JournalChapterId | 'bookshelf',
  { title: string; subtitle: string }
> = {
  toc: { title: 'Mündəricat', subtitle: 'Jurnalın Göstəricisi' },
  home: { title: 'Ana Səhifə', subtitle: 'Fəsil 01 · İsti Lampa və Polaroid' },
  about: { title: 'Haqqımda', subtitle: 'Fəsil 02 · Keçmiş, İndi və Xəyallar' },
  projects: { title: 'Universitet Layihələri', subtitle: 'Fəsil 03 · ADA Layihə Qovluqları' },
  hobbies: { title: 'Hobbilər və Maraqlar', subtitle: 'Fəsil 04 · Kitab Rəfi və Vinil' },
  'ocean-game': { title: 'Okean Xatırlayır', subtitle: 'Fəsil 05 · Şüşələrdəki Məktublar' },
  'secret-message': { title: 'Gizli Məktub', subtitle: 'Fəsil 06 · Möhürlü Çəhrayı Zərf' },
  bookshelf: { title: 'Nailənin Kitab Rəfi ♡', subtitle: 'Fəsil 04 · 3D Şəxsi Kitabxana' },
};

export const AZ_BUTTERFLY_WHISPERS = [
  'Lent əlfəcini izlə ✧',
  'Psst — qeydlər üçün stikerlərə kliklə',
  'Hər fəsildə sakit bir xatirə gizlənir',
  'Okean çarxını fırlatmağı sına ♡',
];

export const AZ_TRANSITION_DETAIL_WORD = 'Xəyallar ♡';

export const AZ_TRANSITION_KIND_HINTS: Record<TransitionKind, string> = {
  'journal-alive': 'Jurnal Canlanır',
  'butterfly-journey': 'Kəpənək Səyahəti',
  'polaroid-journey': 'Polaroid Keçidi',
  'cloud-fall': 'Buludların Arasından',
  'giant-book': 'Nəhəng Kitab',
  'ink-bloom': 'Mürəkkəb Çiçəklənməsi',
  'underwater-passage': 'Sualtı Keçid',
  'liquid-glass': 'Maye Şüşə',
  'stardust-explosion': 'Ulduz Tozu',
  'window-world': 'Başqa Dünyaya Pəncərə',
  'golden-hour': 'Qızılı Saat',
  'detail-zoom': 'Xəyallara Yaxınlaşma',
  'magical-clock': 'Sehirli Saat',
};
