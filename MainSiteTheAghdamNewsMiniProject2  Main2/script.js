/* ============================================================
   THE AGHDAM TIMES — JavaScript Engine v6.0
   
   Features: Infinite scroll, share, reactions, reading time,
   text-to-speech, copy link, bookmark, view counter, related
   
   APIs: Will be configured later
   Fallback: 80+ offline articles (AZ/TR focused)
   ============================================================ */
   // ADDIM 1: API key-ini dəyişənə yazırıq


// ─── CONFIG ───
const CONFIG = {
    // ═══ API KEYS — Register for FREE keys at these sites ═══
    // GNews.io       → https://gnews.io/register         (100 req/day)
    // NewsData.io    → https://newsdata.io/register       (200 req/day)
    // TheNewsAPI     → https://thenewsapi.com/register    (3 req/day free)
    // Currents API   → https://currentsapi.services       (600 req/day)
    // NewsAPI.org    → https://newsapi.org/register       (100 req/day, dev)
    // MediaStack     → https://mediastack.com/signup      (500 req/month)
    // WorldNewsAPI   → https://worldnewsapi.com           (100 req/day)

    GNEWS_KEY: '81c101aadb614dbf950ca5cc215631d3',
    GNEWS_URL: 'https://gnews.io/api/v4',

    NEWSDATA_KEY: '',
    NEWSDATA_URL: 'https://newsdata.io/api/1',

    THENEWSAPI_KEY: '',
    THENEWSAPI_URL: 'https://api.thenewsapi.com/v1',

    CURRENTS_KEY: '',
    CURRENTS_URL: 'https://api.currentsapi.services/v1',

    NEWSAPI_KEY: '81c101aadb614dbf950ca5cc215631d3',
    NEWSAPI_URL: 'https://newsapi.org/v2',

    MEDIASTACK_KEY: '',
    MEDIASTACK_URL: 'http://api.mediastack.com/v1',

    WORLDNEWS_KEY: '',
    WORLDNEWS_URL: 'https://api.worldnewsapi.com',

    PAGE_SIZE: 9,
    MAX_INFINITE_PAGES: 50,
    FALLBACK_IMG: 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=800&h=500&fit=crop',
};

/* ═══════════════════════════════════════════
   SECTION 1: FALLBACK NEWS DATA
   Add your fallback articles here
   ═══════════════════════════════════════════ */
const FALLBACK_NEWS = {
    general: [
        { title: 'Azərbaycan BMT Baş Assambleyasında mühüm bəyanat verdi', description: 'Azərbaycan Prezidenti BMT Baş Assambleyasının sessiyasında çıxış edərək regional sülh və əməkdaşlıq məsələlərini vurğulayıb. Bəyanatda iqtisadi inkişaf, yaşıl enerji və beynəlxalq əlaqələr mövzuları ətraflı müzakirə olunub.', content: 'Azərbaycan BMT-də önəmli bəyanat verdi. Prezident regional sülh, iqtisadi inkişaf və yaşıl enerji sahəsində ölkənin nailiyyətlərini qeyd etdi.', author: 'Aghdam Times', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=900&h=560&fit=crop', reactions: { like: 245, dislike: 3, love: 120 }, views: 15200, readTime: 5 },
        { title: 'Bakıda beynəlxalq texnologiya forumu başladı', description: 'Bakı şəhərində keçirilən beynəlxalq texnologiya forumunda 50-dən çox ölkədən nümayəndələr iştirak edir. Forum süni intellekt, blokçeyn və yaşıl texnologiyalar mövzularını əhatə edir.', content: 'Beynəlxalq texnologiya forumu Bakıda öz işinə başlayıb.', author: 'Texno Report', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T14:30:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&h=560&fit=crop', reactions: { like: 189, dislike: 5, love: 95 }, views: 12300, readTime: 4 },
        { title: 'Ağdam şəhərinin bərpası sürətlə davam edir', description: 'Ağdam şəhərinin yenidən qurulması layihəsi çərçivəsində yeni yaşayış binaları, məktəblər və infrastruktur obyektləri inşa edilir. Bərpa işlərinin 2027-ci ilə qədər əsas hissəsinin tamamlanması planlaşdırılır.', content: 'Ağdam şəhərinin bərpası davam edir. Yeni yaşayış binaları və sosial infrastruktur obyektləri inşa olunur.', author: 'Bərpa Bürosu', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T09:15:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&h=560&fit=crop', reactions: { like: 312, dislike: 2, love: 200 }, views: 22100, readTime: 6 },
        { title: 'Azərbaycanda turizm sektoru rekord göstəricilər qeyd edir', description: 'Bu ilin ilk rübündə Azərbaycana gələn turist sayı keçən ilin eyni dövrü ilə müqayisədə 35% artıb. Şəki, Qəbələ və Bakı ən populyar istiqamətlər olaraq qalır.', content: 'Azərbaycanda turizm sektoru sürətlə inkişaf edir.', author: 'Turizm Agentliyi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=900&h=560&fit=crop', reactions: { like: 178, dislike: 4, love: 88 }, views: 9800, readTime: 3 },
        { title: 'Xəzər dənizində yeni neft yatağı kəşf edildi', description: 'SOCAR Xəzər dənizinin Azərbaycan sektorunda yeni neft-qaz yatağı aşkar edib. Təxmini ehtiyatlar 200 milyon ton təşkil edir. Hasilata 2028-ci ildə başlanması gözlənilir.', content: 'Xəzər dənizində yeni neft yatağı tapıldı.', author: 'Enerji Xəbərləri', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T08:45:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=900&h=560&fit=crop', reactions: { like: 220, dislike: 8, love: 110 }, views: 18500, readTime: 5 },
        { title: 'Bakı metropolitenində yeni stansiyalar açılacaq', description: 'Bakı metropoliteninin genişləndirilməsi layihəsi çərçivəsində 3 yeni stansiya açılacaq. Layihə şəhər nəqliyyatı yükünü azaltmağa və ekoloji vəziyyəti yaxşılaşdırmağa kömək edəcək.', content: 'Bakı metrosunda yeni stansiyalar planlaşdırılır.', author: 'Nəqliyyat Xəbərləri', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T16:20:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&h=560&fit=crop', reactions: { like: 156, dislike: 6, love: 72 }, views: 8700, readTime: 4 },
        { title: 'COP sonrası Azərbaycan yaşıl enerji investisiyalarını artırır', description: 'COP29-dan sonra Azərbaycan yaşıl enerji layihələrinə investisiyaları 3 dəfə artırıb. Günəş və külək enerjisi stansiyalarının tikintisinə başlanılıb.', content: 'Azərbaycan yaşıl enerji investisiyalarını artırır.', author: 'Ekologiya Mərkəzi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T12:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&h=560&fit=crop', reactions: { like: 290, dislike: 3, love: 145 }, views: 16700, readTime: 5 },
        { title: 'Qarabağda ilk beynəlxalq marafon keçiriləcək', description: 'Qarabağ regionunda ilk beynəlxalq marafon yarışı planlaşdırılır. Yarışa 30-dan çox ölkədən atletlərin qatılması gözlənilir. Bu tədbir bölgənin sülh simvoluna çevrilməsi istiqamətində mühüm addımdır.', content: 'Qarabağda beynəlxalq marafon təşkil olunacaq.', author: 'İdman Agentliyi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T15:30:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=900&h=560&fit=crop', reactions: { like: 198, dislike: 2, love: 130 }, views: 11200, readTime: 4 },
        { title: 'Dünya iqtisadiyyatında yeni tendensiyalar: 2026-cı il proqnozları', description: 'Beynəlxalq Valyuta Fondu 2026-cı il üçün qlobal iqtisadi artım proqnozlarını açıqlayıb. Cənubi Qafqaz regionu üçün 4.2% artım gözlənilir.', content: 'DVF yeni iqtisadi proqnozlar açıqlayıb.', author: 'İqtisadiyyat', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-20T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&h=560&fit=crop', reactions: { like: 167, dislike: 7, love: 65 }, views: 9300, readTime: 6 }
    ],
    business: [
        { title: 'Bakı Fond Birjasında ticarət həcmi 40% artıb', description: 'Bakı Fond Birjasında illik ticarət həcmi əvvəlki illə müqayisədə 40 faiz artaraq yeni rekord qeyd edib. Xarici investorların marağı xüsusilə artıb.', content: 'Bakı Fond Birjasında ticarət rekord səviyyədədir.', author: 'Finans Expert', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T09:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&h=560&fit=crop', reactions: { like: 134, dislike: 5, love: 67 }, views: 8900, readTime: 4 },
        { title: 'Azərbaycan startapları 500 milyon dollar investisiya cəlb edib', description: 'Son bir ildə Azərbaycan startap ekosistemindəki şirkətlər ümumilikdə 500 milyon ABŞ dolları həcmində investisiya cəlb ediblər. Fintech və E-ticarət sektorları liderdir.', content: 'Azərbaycan startapları rekord investisiya cəlb edib.', author: 'StartUp AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T13:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=560&fit=crop', reactions: { like: 210, dislike: 3, love: 105 }, views: 14200, readTime: 5 },
        { title: 'AZN məzənnəsi sabit qalır: Mərkəzi Bank açıqlama verdi', description: 'Azərbaycan Mərkəzi Bankı manat məzənnəsinin sabit saxlanacağını bəyan edib. Valyuta ehtiyatları güclü qalır və makroiqtisadi göstəricilər müsbətdir.', content: 'Manat məzənnəsi sabit qalacaq.', author: 'Maliyyə Analitik', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T10:30:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1553729459-afe8f2e2ed65?w=900&h=560&fit=crop', reactions: { like: 156, dislike: 8, love: 45 }, views: 11500, readTime: 3 },
        { title: 'SOCAR xaricdə yeni neft-kimya zavodu açır', description: 'SOCAR Türkiyədə yeni neft-kimya zavodunun açılışını həyata keçirib. Zavod ildə 1 milyon ton məhsul istehsal edəcək və 3000-dən çox iş yeri yaradacaq.', content: 'SOCAR Türkiyədə yeni zavod açıb.', author: 'Enerji Xəbərləri', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T14:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&h=560&fit=crop', reactions: { like: 178, dislike: 4, love: 89 }, views: 10300, readTime: 4 },
        { title: 'E-ticarət Azərbaycanda sürətlə böyüyür', description: 'Azərbaycanda e-ticarət sektoru il ərzində 60% artım göstərib. Yerli platformalar beynəlxalq rəqiblərlə uğurla mübarizə aparır.', content: 'E-ticarət sektoru sürətlə böyüyür.', author: 'Biznes Analiz', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&h=560&fit=crop', reactions: { like: 145, dislike: 6, love: 72 }, views: 7800, readTime: 4 },
        { title: 'Yeni vergi islahatları kiçik biznesə dəstək verəcək', description: 'Hökumət kiçik və orta sahibkarlıq üçün yeni vergi güzəştləri paketini təsdiq edib. Bu islahat 50 mindən çox sahibkarı əhatə edəcək.', content: 'Kiçik biznes üçün vergi güzəştləri təsdiqlənib.', author: 'Vergi Xəbərləri', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T09:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=900&h=560&fit=crop', reactions: { like: 198, dislike: 12, love: 56 }, views: 9100, readTime: 5 },
        { title: 'Qlobal bazarlarda neft qiymətləri yüksəldi', description: 'Neftin qiyməti barelə görə 85 dollara çataraq son 6 ayın ən yüksək səviyyəsinə çatıb. OPEC+ ölkələrinin istehsal qərarları qiymətlərə təsir göstərib.', content: 'Neft qiymətləri yüksəlib.', author: 'Bazar Analizi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T08:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=900&h=560&fit=crop', reactions: { like: 123, dislike: 9, love: 34 }, views: 13400, readTime: 3 },
        { title: 'Azərbaycan-Gürcüstan ticarət dövriyyəsi rekord həddə çatıb', description: 'İki ölkə arasında ticarət dövriyyəsi 3 milyard dollara çataraq tarixi rekord qeyd edib. Yeni ticarət marşrutları regionun əhəmiyyətini artırır.', content: 'Azərbaycan-Gürcüstan ticarəti rekord səviyyədədir.', author: 'Ticarət Bürosu', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T15:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=900&h=560&fit=crop', reactions: { like: 167, dislike: 3, love: 78 }, views: 8600, readTime: 4 },
        { title: 'Azərbaycan kənd təsərrüfatı ixracatı artıb', description: 'Azərbaycandan kənd təsərrüfatı məhsulları ixracı 25% artıb. Fındıq, meyvə və tərəvəz Avropa bazarlarına daha çox göndərilir.', content: 'Kənd təsərrüfatı ixracatı artıb.', author: 'Aqrar Xəbərlər', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-20T12:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&h=560&fit=crop', reactions: { like: 134, dislike: 5, love: 67 }, views: 6900, readTime: 4 }
    ],
    technology: [
        { title: 'Azərbaycanda süni intellekt mərkəzi yaradılır', description: 'Bakıda regionun ən böyük süni intellekt tədqiqat mərkəzinin yaradılması elan edilib. Mərkəz maşın öyrənməsi, kompüter görüşü və təbii dil emalı sahələrində çalışacaq.', content: 'Bakıda AI tədqiqat mərkəzi açılacaq.', author: 'Tech AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&h=560&fit=crop', reactions: { like: 267, dislike: 4, love: 134 }, views: 19500, readTime: 5 },
        { title: 'Apple Vision Pro 2 təqdim olundu', description: 'Apple yeni nəsil qarışıq reallıq cihazını təqdim edib. Vision Pro 2 daha yüngül, daha güclü və daha əlçatan qiymətə malikdir.', content: 'Apple Vision Pro 2 təqdim edildi.', author: 'TechReview', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T18:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=560&fit=crop', reactions: { like: 345, dislike: 12, love: 198 }, views: 28900, readTime: 6 },
        { title: 'SpaceX Marsda ilk bazanı qurmağa hazırlaşır', description: 'SpaceX CEO-su Elon Musk 2028-ci ilə qədər Marsda ilk insanlı bazanın qurulacağını açıqlayıb. Starship raketinin test uçuşları uğurla davam edir.', content: 'SpaceX Mars bazası planlarını açıqlayıb.', author: 'Kosmos Xəbərlər', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T16:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900&h=560&fit=crop', reactions: { like: 312, dislike: 8, love: 220 }, views: 35200, readTime: 7 },
        { title: '5G şəbəkəsi Azərbaycanın bütün regionlarını əhatə edəcək', description: '5G texnologiyasının Azərbaycanın hər yerinə yayılması planlaşdırılır. Bu, rəqəmsal iqtisadiyyatın inkişafına böyük töhfə verəcək.', content: '5G şəbəkəsi genişləndirilir.', author: 'Telekom Expert', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&h=560&fit=crop', reactions: { like: 189, dislike: 6, love: 95 }, views: 12800, readTime: 4 },
        { title: 'ChatGPT-5 yeni imkanlarla bazara çıxdı', description: 'OpenAI şirkəti ChatGPT-5 modelini buraxıb. Yeni model video yaratma, real-vaxt tərcümə və mürəkkəb kodlaşdırma tapşırıqlarını yerinə yetirir.', content: 'ChatGPT-5 buraxılıb.', author: 'AI News', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T14:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=900&h=560&fit=crop', reactions: { like: 398, dislike: 15, love: 256 }, views: 42300, readTime: 5 },
        { title: 'Quantum kompüterlər tibb sahəsində inqilab yaradır', description: 'Quantum kompüterlərin dərman inkişafında istifadəsi sürətlənib. Yeni dərmanların kəşfi prosesi 10 illikdən 1 ilə endirilə bilər.', content: 'Quantum kompüterlər tibbdə istifadə olunur.', author: 'SciTech', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T12:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&h=560&fit=crop', reactions: { like: 234, dislike: 4, love: 156 }, views: 15600, readTime: 6 },
        { title: 'Elektrik avtomobilləri benzinli maşınları üstələdi', description: 'Avropada elektrik avtomobillərin satışı ilk dəfə benzinli avtomobilləri keçib. Tesla, BYD və yeni Azərbaycan istehsalı EV-lər bazarda öndədir.', content: 'Elektrik avtomobilləri daha çox satılır.', author: 'Avto Tech', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T09:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&h=560&fit=crop', reactions: { like: 178, dislike: 22, love: 89 }, views: 11200, readTime: 4 },
        { title: 'Azərbaycan kibertəhlükəsizlik mərkəzi gücləndirilir', description: 'Dövlət kibertəhlükəsizlik mərkəzi yeni texnologiyalarla təchiz olunub. AI əsaslı təhlükə aşkarlama sistemləri quraşdırılıb.', content: 'Kibertəhlükəsizlik gücləndirilir.', author: 'Cyber AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=900&h=560&fit=crop', reactions: { like: 145, dislike: 3, love: 72 }, views: 8400, readTime: 4 },
        { title: 'Blockchain texnologiyası dövlət xidmətlərində tətbiq olunur', description: 'Azərbaycanda dövlət xidmətlərinin blockchain texnologiyası ilə rəqəmsallaşdırılması layihəsi başlayıb. Bu, şəffaflığı artıracaq.', content: 'Dövlət xidmətlərində blockchain tətbiqi.', author: 'Digital Gov', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-20T14:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&h=560&fit=crop', reactions: { like: 156, dislike: 7, love: 78 }, views: 7600, readTime: 5 }
    ],
    science: [
        { title: 'Azərbaycan alimləri nadir bitki növü kəşf edib', description: 'Azərbaycan Milli Elmlər Akademiyasının botanikləri Qarabağ dağlarında nadir bitki növü aşkar ediblər. Bu növ dünyada yalnız Azərbaycanda bitir.', content: 'Qarabağda nadir bitki növü kəşf edilib.', author: 'Elm Akademiyası', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=900&h=560&fit=crop', reactions: { like: 189, dislike: 2, love: 134 }, views: 11200, readTime: 5 },
        { title: 'NASA Ayda su ehtiyatları tapdı', description: 'NASA-nın Artemis missiyası Ayın cənub qütbündə böyük həcmdə buz ehtiyatları aşkar edib. Bu kəşf Ayda daimi insanlı bazanın qurulmasına yol açır.', content: 'Ayda su ehtiyatları tapılıb.', author: 'Kosmos Elmi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T15:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&h=560&fit=crop', reactions: { like: 356, dislike: 5, love: 245 }, views: 38900, readTime: 6 },
        { title: 'Yeni vaksinin klinik sınaqları uğurla başa çatıb', description: 'Beynəlxalq əməkdaşlıq çərçivəsində hazırlanan universal qrip vaksini klinik sınaqlardan uğurla keçib. Vaksinin 95% effektivliyi təsdiqlənib.', content: 'Yeni qrip vaksini uğurla sınaqdan keçib.', author: 'Medical Science', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&h=560&fit=crop', reactions: { like: 278, dislike: 8, love: 167 }, views: 22400, readTime: 5 },
        { title: 'Süni fotosintez texnologiyası CO2 problemini həll edə bilər', description: 'Alimlər süni fotosintez prosesini inkişaf etdiriblər. Bu texnologiya atmosferdəki CO2-ni tutaraq enerji istehsal edir.', content: 'Süni fotosintez texnologiyası inkişaf edir.', author: 'Green Science', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T09:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=900&h=560&fit=crop', reactions: { like: 234, dislike: 3, love: 178 }, views: 16800, readTime: 6 },
        { title: 'Mars torpaqlarında həyat izləri tapıldı', description: 'Mars roverinin götürdüyü torpaq nümunələrində orqanik birləşmələr aşkar edilib. Alimlər bunu həyatın mövcudluğunun potensial sübutu kimi qiymətləndirirlər.', content: 'Marsda orqanik birləşmələr tapılıb.', author: 'Astrobiology', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T13:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=900&h=560&fit=crop', reactions: { like: 412, dislike: 14, love: 298 }, views: 52100, readTime: 7 },
        { title: 'Alzheymer xəstəliyinə qarşı yeni dərman hazırlanıb', description: 'Tədqiqatçılar Alzheymer xəstəliyinin erkən mərhələlərini dayandıra biləcək yeni dərman preparatı hazırlayıblar. Klinik sınaqlar ümidvericidir.', content: 'Alzheymerə qarşı yeni dərman.', author: 'Neuro Science', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=900&h=560&fit=crop', reactions: { like: 289, dislike: 4, love: 198 }, views: 19500, readTime: 5 },
        { title: 'Dərin okean kəşfiyyatında yeni rekord qırılıb', description: 'Araşdırma gəmisi dünyanın ən dərin okean çuxuruna eniş edərək yeni canlı növləri kəşf edib. Çuxurun dibində heyrətamiz ekosistem aşkar edilib.', content: 'Dərin okean kəşfiyyatında yeni rekord.', author: 'Ocean Explorer', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T14:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1518399681705-1c1a55e5e883?w=900&h=560&fit=crop', reactions: { like: 198, dislike: 2, love: 134 }, views: 14200, readTime: 5 },
        { title: 'Atom enerjisinin təhlükəsiz alternativləri araşdırılır', description: 'Fuziya enerjisi sahəsində mühüm irəliləyiş əldə edilib. Yeni texnologiya təmiz və tükənməz enerji mənbəyi ola bilər.', content: 'Fuziya enerjisində irəliləyiş.', author: 'Energy Research', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T08:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1581093196867-ca3dba3c721c?w=900&h=560&fit=crop', reactions: { like: 212, dislike: 6, love: 112 }, views: 12800, readTime: 6 }
    ],
    sports: [
        { title: 'Azərbaycan millisi UEFA Millətlər Liqasında qalib gəldi', description: 'Azərbaycan futbol yığması UEFA Millətlər Liqasında növbəti qələbəsini qazanıb. Komanda qrupda lider mövqeyini qoruyur.', content: 'Azərbaycan millisi qalib gəlib.', author: 'Sport AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T21:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=900&h=560&fit=crop', reactions: { like: 345, dislike: 12, love: 234 }, views: 28900, readTime: 4 },
        { title: 'Formula 1: Bakı Grand Prisi tarixində ən maraqlı yarış', description: 'Bakı şəhər trasında keçirilən Formula 1 yarışı tarixdə ən həyəcanlı yarışlardan biri olub. Azərbaycan pilotu da iştirak edib.', content: 'Bakı Grand Prisi tamamlandı.', author: 'F1 Reporter', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T17:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&h=560&fit=crop', reactions: { like: 289, dislike: 8, love: 178 }, views: 35600, readTime: 5 },
        { title: 'Azərbaycanlı güləşçi dünya çempionu oldu', description: 'Azərbaycan güləşçisi dünya çempionatında qızıl medal qazanaraq ölkəmizi dünyada təmsil edib. Bu, Azərbaycan güləşinin tarixində mühüm nailiyyətdir.', content: 'Azərbaycanlı güləşçi dünya çempionu.', author: 'Güləş Federasiyası', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T19:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1461896836934-bd45ba788816?w=900&h=560&fit=crop', reactions: { like: 412, dislike: 3, love: 298 }, views: 42100, readTime: 4 },
        { title: 'Qarabağ FK Avropa Liqasında qrup mərhələsinə çıxdı', description: 'Qarabağ Futbol Klubu Avropa Liqasının qrup mərhələsinə yüksəlib. Komanda güclü rəqiblərlə mübarizə aparacaq.', content: 'Qarabağ FK Avropa Liqasında.', author: 'Football AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T22:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&h=560&fit=crop', reactions: { like: 356, dislike: 5, love: 256 }, views: 38200, readTime: 4 },
        { title: 'Real Madrid-Barselona El Klasikosunda 7 qol vuruldu', description: 'İspaniya futbol tarixinin ən məşhur derbisində Real Madrid və Barselona arasında nəfəskəsən matç keçirilib. Oyun 4-3 hesabı ilə bitib.', content: 'El Klasiko həyəcanlı keçdi.', author: 'La Liga Reporter', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T23:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900&h=560&fit=crop', reactions: { like: 298, dislike: 15, love: 189 }, views: 51200, readTime: 5 },
        { title: 'Olimpiya Oyunlarına hazırlıq: Azərbaycan 50 idmançıyla təmsil olunacaq', description: 'Azərbaycan 2028 Los Angeles Olimpiya Oyunlarına 50 idmançı ilə qatılacaq. Ən güclü namizədlər boks, cüdo və güləş sahəsindəndir.', content: 'Olimpiya Oyunlarına hazırlıq davam edir.', author: 'Olimpiya Komitəsi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T16:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=900&h=560&fit=crop', reactions: { like: 267, dislike: 4, love: 189 }, views: 21400, readTime: 5 },
        { title: 'Şahmatda Azərbaycan Avropa çempionu oldu', description: 'Azərbaycan şahmat yığması Avropa Komanda Çempionatında birinci yerə çıxıb. Komanda bütün rəqiblərini üstələyib.', content: 'Azərbaycan şahmatda Avropa çempionu.', author: 'Chess AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T18:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=900&h=560&fit=crop', reactions: { like: 234, dislike: 2, love: 178 }, views: 16800, readTime: 4 },
        { title: 'Premyer Liqa transferləri: ən bahalı keçidlər açıqlandı', description: 'İngiltərə Premyer Liqasında yay transfer pəncərəsi qapanıb. Ən bahalı transfer 180 milyon funt-sterlinqə həyata keçirilib.', content: 'Premyer Liqa transferləri.', author: 'Transfer News', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T20:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900&h=560&fit=crop', reactions: { like: 198, dislike: 9, love: 112 }, views: 27600, readTime: 4 }
    ],
    entertainment: [
        { title: 'Bakıda beynəlxalq film festivalı başlayır', description: 'Bakı Beynəlxalq Film Festivalı bu il 40 ölkədən 150 filmin nümayişi ilə keçiriləcək. Festival Hollivud ulduzlarının iştirakı ilə açılacaq.', content: 'Bakıda film festivalı başlayır.', author: 'Kino Dünyası', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T12:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=900&h=560&fit=crop', reactions: { like: 234, dislike: 4, love: 178 }, views: 18900, readTime: 4 },
        { title: 'Eurovision 2026: Azərbaycan təmsilçisi seçildi', description: 'Azərbaycan Eurovision Mahnı Müsabiqəsinin 2026-cı il təmsilçisini açıqlayıb. Təmsilçi güclü vokal performansı ilə diqqət çəkir.', content: 'Eurovision təmsilçisi açıqlandı.', author: 'Musiqi AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T14:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&h=560&fit=crop', reactions: { like: 312, dislike: 18, love: 234 }, views: 32400, readTime: 4 },
        { title: 'Netflix-in yeni serialı dünya rekordunu qırdı', description: 'Netflix platformasında yayımlanan yeni serial ilk həftədə 200 milyon baxış toplayaraq dünya rekordunu yeniləyib.', content: 'Netflix rekord qırdı.', author: 'Entertainment Weekly', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T16:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1524985069830-381868686e58?w=900&h=560&fit=crop', reactions: { like: 245, dislike: 12, love: 156 }, views: 41200, readTime: 3 },
        { title: 'Azərbaycan rejissoru Kann festivalında mükafat aldı', description: 'Azərbaycanlı rejissorun yeni filmi Kann Film Festivalında xüsusi mükafata layiq görülüb. Film müharibə sonrası bərpa mövzusundan bəhs edir.', content: 'Azərbaycanlı rejissor Kann mükafatı aldı.', author: 'Cinema AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T13:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&h=560&fit=crop', reactions: { like: 278, dislike: 5, love: 198 }, views: 24600, readTime: 5 },
        { title: 'Yeni Marvel filmi box office rekordu qırdı', description: 'Marvel studiyasının yeni filmi dünya box office-ində ilk həftə sonu 450 milyon dollar gəlir əldə edib. Bu, 2026-cı ilin ən böyük açılışıdır.', content: 'Marvel filmi rekord qırdı.', author: 'Box Office', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=900&h=560&fit=crop', reactions: { like: 356, dislike: 22, love: 245 }, views: 58300, readTime: 4 },
        { title: 'Bakıda Caz Festivalı minlərlə tamaşaçı topladı', description: 'Bakı Caz Festivalının bu ilki nəşrində dünya şöhrətli caz musiqiçiləri səhnəyə çıxıb. 3 günlük festival 50 min tamaşaçı toplayıb.', content: 'Bakı Caz Festivalı keçirildi.', author: 'Music Events', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T19:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=900&h=560&fit=crop', reactions: { like: 198, dislike: 3, love: 145 }, views: 15200, readTime: 4 },
        { title: 'PlayStation 6 rəsmi olaraq təqdim olundu', description: 'Sony PlayStation 6 oyun konsolunu rəsmi olaraq təqdim edib. Konsol 8K qrafika və AI əsaslı oyun texnologiyasını dəstəkləyir.', content: 'PlayStation 6 təqdim olundu.', author: 'Gaming World', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T15:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=900&h=560&fit=crop', reactions: { like: 312, dislike: 8, love: 234 }, views: 39800, readTime: 4 },
        { title: 'Türk serialları dünyada reytinq liderinə çevrildi', description: 'Türk televiziya serialları dünya miqyasında ən çox izlənilən seriallar sırasına daxil olub. 150-dən çox ölkədə yayımlanır.', content: 'Türk serialları dünyada liderdir.', author: 'TV International', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=900&h=560&fit=crop', reactions: { like: 234, dislike: 12, love: 156 }, views: 22100, readTime: 3 }
    ],
    health: [
        { title: 'Azərbaycanda tibb turizmi sürətlə inkişaf edir', description: 'Azərbaycana tibb turizmi məqsədilə gələn xarici vətəndaşların sayı 50% artıb. Stomatoloji və estetik xidmətlər ən populyar sahələrdir.', content: 'Tibb turizmi inkişaf edir.', author: 'Health AZ', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-28T09:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=900&h=560&fit=crop', reactions: { like: 156, dislike: 4, love: 89 }, views: 9800, readTime: 4 },
        { title: 'Yeni araşdırma: gündəlik 30 dəqiqə gəzinti ömrü uzadır', description: 'Harvard Universitetinin araşdırmasına görə, gündəlik 30 dəqiqəlik gəzinti insan ömrünü orta hesabla 7 il uzadır. Fiziki aktivlik xərçəng riskini azaldır.', content: 'Gündəlik gəzinti ömrü uzadır.', author: 'Harvard Health', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-27T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&h=560&fit=crop', reactions: { like: 289, dislike: 5, love: 198 }, views: 28900, readTime: 5 },
        { title: 'Süni zəka diaqnostikada inqilab yaradır', description: 'AI əsaslı diaqnostika sistemi xərçəngi 99% dəqiqliklə aşkar edə bilir. Sistem artıq 20 ölkənin xəstəxanalarında istifadə olunur.', content: 'AI diaqnostikada inqilab yaradır.', author: 'Medical AI', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-26T12:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&h=560&fit=crop', reactions: { like: 312, dislike: 3, love: 234 }, views: 35600, readTime: 6 },
        { title: 'Stress idarəetmə: mütəxəssislərdən 10 məsləhət', description: 'Psixoloqlar müasir həyatda stresin idarə edilməsi üçün 10 effektiv üsul təqdim ediblər. Meditasiya və nəfəs texnikaları ən effektiv metodlardır.', content: 'Stress idarəetmə məsləhətləri.', author: 'Psychology Today', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-25T08:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=900&h=560&fit=crop', reactions: { like: 234, dislike: 4, love: 167 }, views: 19200, readTime: 5 },
        { title: 'Probiotiklər bağırsaq sağlamlığı üçün vacibdir', description: 'Yeni araşdırma probiotiklərin bağırsaq mikrobiomu üzərindəki müsbət təsirini təsdiqləyib. Fermentləşdirilmiş qidalar xüsusilə faydalıdır.', content: 'Probiotiklər sağlamlıq üçün vacibdir.', author: 'Gut Health', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-24T11:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&h=560&fit=crop', reactions: { like: 178, dislike: 6, love: 112 }, views: 14500, readTime: 4 },
        { title: 'Uşaqlarda ekran vaxtı azaldılmalıdır', description: 'Pediatrlər uşaqların gündəlik ekran vaxtının 2 saatdan çox olmamasını tövsiyə edirlər. Həddindən artıq ekran vaxtı göz sağlamlığına və yuxu kefiyyətinə mənfi təsir göstərir.', content: 'Uşaqlarda ekran vaxtının azaldılması vacibdir.', author: 'Child Health', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-23T14:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&h=560&fit=crop', reactions: { like: 198, dislike: 14, love: 89 }, views: 11200, readTime: 4 },
        { title: 'Azərbaycanda yeni xəstəxana kompleksi açıldı', description: 'Bakıda 500 çarpayılıq müasir xəstəxana kompleksi istifadəyə verilib. Xəstəxana ən son tibbi avadanlıqlarla təchiz olunub.', content: 'Yeni xəstəxana açılıb.', author: 'Səhiyyə Nazirliyi', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-22T10:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&h=560&fit=crop', reactions: { like: 267, dislike: 3, love: 178 }, views: 16800, readTime: 4 },
        { title: 'Pəhriz və sağlam qidalanma: yeni trendlər', description: 'Dietoloqlar 2026-cı ildə ən populyar sağlam qidalanma trendlərini açıqlayıblar. Aralıqlı oruc, bitki əsaslı qidalanma və fermentləşdirilmiş qidalar öndədir.', content: 'Sağlam qidalanma trendləri.', author: 'Nutrition Expert', source: { name: 'The Aghdam Times' }, publishedAt: '2026-02-21T09:00:00Z', url: '#', urlToImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&h=560&fit=crop', reactions: { like: 212, dislike: 8, love: 134 }, views: 13400, readTime: 5 }
    ],
};

/* ═══════════════════════════════════════════
   SECTION 2: APPLICATION STATE
   ═══════════════════════════════════════════ */
const state = {
    currentCategory: 'general',
    currentPage: 1,
    currentView: 'grid',
    articles: [],
    filteredArticles: [],
    isLoading: false,
    isDark: localStorage.getItem('aghdamTheme') === 'dark',
    bookmarks: JSON.parse(localStorage.getItem('aghdamBookmarks') || '[]'),
    lastScrollY: 0,
    liveApiUsed: false,
    currentLanguage: localStorage.getItem('aghdamLang') || 'az',
    selectedCountryCode: 'az',
    notifications: JSON.parse(localStorage.getItem('aghdamNotifs') || '[]'),
    // Filter & Sort state
    filterQuery: '',
    filterSource: '',
    filterDate: '',
    filterApi: '',
    filterReadtime: '',
    sortBy: 'date-desc',
    // Pagination state
    paginationPage: 1,
    itemsPerPage: 9,
    headerDateTimer: null,
};

const LOCALE_BY_LANG = {
    az: 'az-AZ',
    tr: 'tr-TR',
    ru: 'ru-RU',
    en: 'en-US',
};

const I18N = {
    az: {
        langSelectTitle: 'Dil Seçin',
        logoTagline: 'Truth • Integrity • Global Perspective',
        subscribeBtn: 'Abunə ol',
        bakuLabel: 'BAKI',
        searchTitle: 'Hekayələri Kəşf Et',
        searchSubtitle: 'Dünyadan minlərlə xəbər arasında axtarış et',
        searchPlaceholder: 'Xəbər, mövzu, hekayə axtar...',
        mobileLogo: 'The Aghdam Times',
        catGeneral: 'Əsas Xəbərlər',
        catBusiness: 'Biznes',
        catTech: 'Texnologiya',
        catScience: 'Elm',
        catSports: 'İdman',
        catEntertainment: 'Əyləncə',
        catHealth: 'Sağlamlıq',
        categoryTitle_general: 'Əsas Xəbərlər',
        categoryTitle_business: 'Biznes və Maliyyə',
        categoryTitle_technology: 'Texnologiya',
        categoryTitle_science: 'Elm və Kəşfiyyat',
        categoryTitle_sports: 'İdman',
        categoryTitle_entertainment: 'Əyləncə',
        categoryTitle_health: 'Sağlamlıq və Wellness',
        latestStories: 'Son Xəbərlər',
        noNewsTitle: 'Xəbər tapılmadı',
        noNewsDesc: 'Digər kateqoriyadan yoxlayın.',
        bookmark: 'Yadda saxla',
        readMore: 'Daha çox',
        minutesShort: 'dəq',
        like: 'Bəyən',
        love: 'Sevdim',
        share: 'Paylaş',
        copyLink: 'Linki kopyala',
        readAloud: 'Səslə oxu',
        searching: 'Axtarılır...',
        resultsFound: '{count} nəticə tapıldı',
        noResultsFound: 'Nəticə tapılmadı. Fərqli açar söz sınayın.',
        justNow: 'İndi',
        minutesAgo: '{count} dəq əvvəl',
        hoursAgo: '{count} saat əvvəl',
        daysAgo: '{count} gün əvvəl',
        darkModeOn: '🌙 Qaranlıq rejim aktivdir',
        lightModeOn: '☀️ İşıqlı rejim aktivdir',
        langChanged: '🌐 Dil dəyişdirildi: {name}',
        linkCopied: 'Link kopyalandı! 📋',
        // Stats
        statReaders: 'Aktiv Oxucu',
        statArticles: 'Bu günki Məqalə',
        statCountries: 'Ölkə',
        statSources: 'Mənbə',
        // Section
        sectionSubtitle: 'Kuratorluq edilmiş xəbərlərlə məlumatlandırılın',
        // Sort
        sortBy: 'Sırala',
        sortNewest: '🕐 Ən Yeni',
        sortOldest: '📅 Ən Köhnə',
        sortTitleAZ: '🔤 Başlıq A-Z',
        sortTitleZA: '🔤 Başlıq Z-A',
        sortPopular: '🔥 Populyar',
        sortShortRead: '⚡ Qısa Oxuma',
        sortLongRead: '📖 Uzun Oxuma',
        // Filter
        filterPlaceholder: 'Başlıq, mənbə, açar söz ilə axtar...',
        filterClear: 'Təmizlə',
        filterSource: 'Mənbə',
        filterDate: 'Tarix',
        filterApi: 'API',
        filterAll: 'Hamısı',
        filterToday: 'Bu gün',
        filterWeek: 'Bu həftə',
        filterMonth: 'Bu ay',
        filterOlder: 'Daha köhnə',
        filterReset: 'Sıfırla',
        fbReadTime: 'Oxuma müddəti',
        fbQuickReads: 'Qısa',
        fbMedReads: 'Orta',
        fbDeepDives: 'Uzun',
        fbArticles: 'məqalə',
        fbLive: 'Canlı',
        // Pagination
        paginationPrev: 'Əvvəlki',
        paginationNext: 'Növbəti',
        paginationPerPage: 'Hər səhifədə:',
        // Load more
        loadMoreBtn: 'Daha Çox Xəbər Yüklə',
        loadingMore: 'Yüklənir...',
        noMoreNews: 'Daha çox xəbər tapılmadı',
        loadMoreStats: '{total} xəbər · {apiCount} API · Səhifə {page}',
        lmLoaded: 'yüklənib',
        lmPage: 'səhifə',
        // Breaking
        breakingLabel: 'TƏCİLİ',
        // Currency
        currencyTitle: 'Azərbaycan Manatı — Valyuta Məzənnələri',
        currencySource: 'Məlumat mənbəyi: Azərbaycan Mərkəzi Bankı',
        currencyUpdated: 'Son yenilənmə: --:--',
        // Trending & Editor
        editorsPicks: 'Redaktorun Seçimi',
        trendingNow: 'İndi Trend',
        stayUpdated: 'Yenilənin',
        newsletterDesc: 'Hər səhər ən yaxşı hekayələri poçt qutunuza alın.',
        newsletterPlaceholder: 'E-poçt ünvanınız',
        // Weather
        weatherTitle: 'Hava Durumu',
        weatherLoading: 'Yüklənir...',
        weatherInfo: 'Hava məlumatı',
        weatherHumidity: 'Rütubət',
        weatherFeelsLike: 'Hiss olunan',
        weatherDays: ['Baz', 'B.e', 'Ç.a', 'Çər', 'C.a', 'Cüm', 'Şən'],
        weatherLive: 'CANLI',
        weatherWind: 'Külək',
        weatherUV: 'UV İndeks',
        weatherPressure: 'Təzyiq',
        weatherVisibility: 'Görünürlük',
        weatherAirQuality: 'Hava Keyfiyyəti',
        weatherHourly: 'Saatlıq Proqnoz',
        weatherWeekly: '7 Günlük Proqnoz',
        weatherUpdated: 'Son yenilənmə',
        weatherNow: 'İndi',
        weatherCitySearch: 'Şəhər axtar...',
        weatherFallback: 'Məlumat əldə edilə bilmədi',
        weatherUvLow: 'Aşağı',
        weatherUvMod: 'Orta',
        weatherUvHigh: 'Yüksək',
        weatherUvVeryHigh: 'Çox Yüksək',
        weatherUvExtreme: 'Həddindən artıq',
        weatherAqiGood: 'Yaxşı',
        weatherAqiFair: 'Normal',
        weatherAqiMod: 'Orta',
        weatherAqiPoor: 'Pis',
        weatherAqiVPoor: 'Çox Pis',
        weatherAqiUnknown: 'Bilinmir',
        weatherWindUnit: 'km/s',
        // Modal / Article details
        goBack: 'Geri qayıt',
        homePage: 'Ana Səhifə',
        newsLabel: 'Xəbərlər',
        articleLabel: 'Məqalə',
        journalist: 'Jurnalist',
        reporter: 'Müxbir',
        shareBtn: 'Paylaş',
        copyBtn: 'Kopyala',
        listenBtn: 'Dinlə',
        bookmarkSaved: 'Saxlanılıb',
        bookmarkSave: 'Yadda saxla',
        printBtn: 'Çap et',
        reactions: 'reaksiya',
        fullArticleSource: 'Tam məqaləni mənbədə oxuyun',
        readBtn: 'Oxu',
        fullArticleFallback: 'Bu məqalənin tam versiyası mənbə saytında mövcuddur. Aşağıdakı bağlantıdan oxuya bilərsiniz.',
        relatedNews: 'Oxşar Xəbərlər',
        // Chat
        chatTitle: 'Aghdam Times Dəstək',
        chatStatus: 'Online — Cavab müddəti: ~1 dəq',
        chatWelcome: 'Salam! 👋 The Aghdam Times-a xoş gəlmisiniz. Sizə necə kömək edə bilərəm?',
        chatPlaceholder: 'Mesajınızı yazın...',
        chatSubscription: '📰 Abunəlik',
        chatAd: '📢 Reklam',
        chatProblem: '🔧 Problem',
        chatContact: '📞 Əlaqə',
        chatSubMsg: 'Abunəlik haqqında',
        chatAdMsg: 'Reklam vermək istəyirəm',
        chatProblemMsg: 'Texniki problem var',
        chatContactMsg: 'Əlaqə məlumatları',
        // Subscribe modal
        subscribeTitle: 'The Aghdam Times-a Abunə Olun',
        subscribeDesc: 'Gündəlik xəbərləri üçün bizə güvənən minlərlə oxucuya qoşulun.',
        subscribeName: 'Ad Soyad',
        subscribeEmail: 'E-poçt ünvanı',
        subscribeStart: 'Pulsuz Sınağa Başla',
        subscribeFeature1: 'Limitsiz məqalə',
        subscribeFeature2: 'Reklamsız təcrübə',
        subscribeFeature3: 'Gündəlik bületen',
        // Footer
        footerDesc: 'Azərbaycanın qəlbindən dünyaya etibarlı jurnalistika. Müstəqil, cəsarətli və həqiqətə sadiq.',
        footerSections: 'Bölmələr',
        footerWorld: 'Dünya',
        footerBusiness: 'Biznes',
        footerTech: 'Texnologiya',
        footerScience: 'Elm',
        footerSports: 'İdman',
        footerCulture: 'Mədəniyyət',
        footerCompany: 'Şirkət',
        footerAbout: 'Haqqımızda',
        footerCareers: 'Karyera',
        footerAdvertise: 'Reklam',
        footerContact: 'Əlaqə',
        footerEthics: 'Etika Siyasəti',
        footerCorrections: 'Düzəlişlər',
        footerLegal: 'Hüquqi',
        footerTerms: 'İstifadə Şərtləri',
        footerPrivacy: 'Məxfilik Siyasəti',
        footerCookies: 'Çərəz Siyasəti',
        footerAccessibility: 'Əlçatanlıq',
        footerRSS: 'RSS Feeds',
        footerCopyright: '© 2024 The Aghdam Times. Bütün hüquqlar qorunur. Azərbaycanda',
        footerBuiltWith: 'ilə hazırlanıb.',
        // Toasts
        toastSubscribed: 'Uğurla abunə oldunuz! 🎉',
        toastWelcome: 'Xoş gəldiniz! Pulsuz sınaq başladı 🚀',
        toastBookmarkRemoved: 'Bookmark silindi',
        toastBookmarkAdded: 'Məqalə yadda saxlanıldı! 🔖',
        // Ad sections
        adLabel: 'REKLAM',
        adPartnerEducation: 'Təhsil Partnyoru',
        adCodeAcademyTitle: '💻 Code Academy — Gələcəyini Proqramlaşdır',
        adCodeAcademyDesc: 'Azərbaycanın #1 IT təhsil mərkəzi. Full Stack, Data Science, Cyber Security, UI/UX Design kursları. 5000+ məzun, 95% məşğulluq dərəcəsi.',
        adExplore: 'Kursları Kəşf Et',
        adPartnerAuto: 'Avtomobil Partnyoru',
        adAutoTitle: '🚗 Avto Hissələr — Orijinal Ehtiyat Hissələri',
        adAutoDesc: 'Azərbaycanın ən böyük onlayn avtomobil ehtiyat hissələri mağazası. BMW, Mercedes, Toyota, Hyundai və digər markaların orijinal hissələri. Sürətli çatdırılma, ən yaxşı qiymətlər.',
        adOrderNow: 'İndi Sifariş Et',
        moreStories: 'Sizin Üçün Daha Çox',
        // Chat bot responses
        botSubResponse: 'The Aghdam Times-a abunə olmaq üçün aylıq 4.99 AZN və ya illik 39.99 AZN plan seçə bilərsiniz. Hər iki planda limitsiz məqalə, reklamsız oxu və gündəlik newsletter daxildir. 📰',
        botAdResponse: 'Reklam üçün bizə reklam@aghdamtimes.az ünvanına yazın. Banner, native content və sponsorlu məqalə formatlarında reklam yerləşdirə bilərsiniz. Qiymətlər 50 AZN-dən başlayır. 📢',
        botProblemResponse: 'Texniki problemləri həll etmək üçün: 1) Brauzeri yeniləyin 2) Cache təmizləyin 3) Fərqli brauzerdə yoxlayın. Problem davam edərsə support@aghdamtimes.az yazın. 🔧',
        botContactResponse: '📞 Telefon: +994 12 555 0000\n📧 Email: info@aghdamtimes.az\n📍 Ünvan: Bakı, Nizami küç. 15\n🕐 İş saatları: 09:00 - 18:00 (B.e - Cüm)',
        botDefault1: 'Təşəkkür edirik! Mesajınız qeydə alındı. Qısa müddətdə cavablandırılacaq. 😊',
        botDefault2: 'Anlayıram. Mütəxəssislərimiz sizinlə əlaqə saxlayacaq. 📋',
        botDefault3: 'Bu barədə daha ətraflı məlumat üçün info@aghdamtimes.az yazın. 📧',
        botDefault4: 'Sualınız üçün təşəkkür edirik! Komandamız bunu araşdıracaq. 🔍',
        // Bookmark panel
        bpTitle: 'Saxlanılmış Məqalələr',
        bpClearAll: 'Hamısını Sil',
        bpEmpty: 'Hələ saxlanılmış məqalə yoxdur',
        bpEmptyHint: 'Saxlamaq üçün hər hansı məqalədəki bookmark ikonuna klikləyin',
        bpArticles: 'məqalə',
        bpRemove: 'Sil',
        bpRead: 'Oxu',
        // Notification panel
        npTitle: 'Bildirişlər',
        npMarkRead: 'Hamısını oxunmuş et',
        npAll: 'Hamısı',
        npBreaking: 'Təcili',
        npUpdates: 'Yeniliklər',
        npNotifications: 'bildiriş',
        npEmpty: 'Bildiriş yoxdur',
        npJustNow: 'İndicə',
        npMinAgo: '{m} dəq əvvəl',
        npNew: 'YENİ',
    },
    tr: {
        langSelectTitle: 'Dil Seçin',
        logoTagline: 'Truth • Integrity • Global Perspective',
        subscribeBtn: 'Abone ol',
        bakuLabel: 'BAKÜ',
        searchTitle: 'Hikayeleri Keşfet',
        searchSubtitle: 'Dünyadan binlerce haber içinde arama yapın',
        searchPlaceholder: 'Haber, konu, hikaye ara...',
        mobileLogo: 'The Aghdam Times',
        catGeneral: 'Manşetler',
        catBusiness: 'İş Dünyası',
        catTech: 'Teknoloji',
        catScience: 'Bilim',
        catSports: 'Spor',
        catEntertainment: 'Eğlence',
        catHealth: 'Sağlık',
        categoryTitle_general: 'Manşet Haberler',
        categoryTitle_business: 'İş ve Finans',
        categoryTitle_technology: 'Teknoloji',
        categoryTitle_science: 'Bilim ve Keşif',
        categoryTitle_sports: 'Spor',
        categoryTitle_entertainment: 'Eğlence',
        categoryTitle_health: 'Sağlık ve Wellness',
        latestStories: 'Son Haberler',
        noNewsTitle: 'Haber bulunamadı',
        noNewsDesc: 'Başka bir kategori deneyin.',
        bookmark: 'Kaydet',
        readMore: 'Devamı',
        minutesShort: 'dk',
        like: 'Beğen',
        love: 'Sevdim',
        share: 'Paylaş',
        copyLink: 'Linki kopyala',
        readAloud: 'Sesli oku',
        searching: 'Aranıyor...',
        resultsFound: '{count} sonuç bulundu',
        noResultsFound: 'Sonuç bulunamadı. Farklı anahtar kelime deneyin.',
        justNow: 'Şimdi',
        minutesAgo: '{count} dk önce',
        hoursAgo: '{count} sa önce',
        daysAgo: '{count} gün önce',
        darkModeOn: '🌙 Karanlık mod etkin',
        lightModeOn: '☀️ Aydınlık mod etkin',
        langChanged: '🌐 Dil değiştirildi: {name}',
        linkCopied: 'Bağlantı kopyalandı! 📋',
        statReaders: 'Aktif Okuyucu',
        statArticles: 'Bugünkü Makale',
        statCountries: 'Ülke',
        statSources: 'Kaynak',
        sectionSubtitle: 'Seçilmiş haberlerle bilgilenin',
        sortBy: 'Sırala',
        sortNewest: '🕐 En Yeni',
        sortOldest: '📅 En Eski',
        sortTitleAZ: '🔤 Başlık A-Z',
        sortTitleZA: '🔤 Başlık Z-A',
        sortPopular: '🔥 Popüler',
        sortShortRead: '⚡ Kısa Okuma',
        sortLongRead: '📖 Uzun Okuma',
        filterPlaceholder: 'Başlık, kaynak, anahtar kelime ara...',
        filterClear: 'Temizle',
        filterSource: 'Kaynak',
        filterDate: 'Tarih',
        filterApi: 'API',
        filterAll: 'Tümü',
        filterToday: 'Bugün',
        filterWeek: 'Bu hafta',
        filterMonth: 'Bu ay',
        filterOlder: 'Daha eski',
        filterReset: 'Sıfırla',
        fbReadTime: 'Okuma süresi',
        fbQuickReads: 'Kısa',
        fbMedReads: 'Orta',
        fbDeepDives: 'Uzun',
        fbArticles: 'makale',
        fbLive: 'Canlı',
        paginationPrev: 'Önceki',
        paginationNext: 'Sonraki',
        paginationPerPage: 'Sayfa başına:',
        loadMoreBtn: 'Daha Fazla Haber Yükle',
        loadingMore: 'Yükleniyor...',
        noMoreNews: 'Daha fazla haber bulunamadı',
        loadMoreStats: '{total} haber · {apiCount} API · Sayfa {page}',
        lmLoaded: 'yüklendi',
        lmPage: 'sayfa',
        breakingLabel: 'SON DAKİKA',
        currencyTitle: 'Azerbaycan Manatı — Döviz Kurları',
        currencySource: 'Veri kaynağı: Azerbaycan Merkez Bankası',
        currencyUpdated: 'Son güncelleme: --:--',
        editorsPicks: 'Editörün Seçimi',
        trendingNow: 'Şu An Trend',
        stayUpdated: 'Güncel Kalın',
        newsletterDesc: 'Her sabah en iyi haberleri e-postanıza alın.',
        newsletterPlaceholder: 'E-posta adresiniz',
        weatherTitle: 'Hava Durumu',
        weatherLoading: 'Yükleniyor...',
        weatherInfo: 'Hava bilgisi',
        weatherHumidity: 'Nem',
        weatherFeelsLike: 'Hissedilen',
        weatherDays: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
        weatherLive: 'CANLI',
        weatherWind: 'Rüzgâr',
        weatherUV: 'UV İndeksi',
        weatherPressure: 'Basınç',
        weatherVisibility: 'Görüş Mesafesi',
        weatherAirQuality: 'Hava Kalitesi',
        weatherHourly: 'Saatlik Tahmin',
        weatherWeekly: '7 Günlük Tahmin',
        weatherUpdated: 'Son güncelleme',
        weatherNow: 'Şimdi',
        weatherCitySearch: 'Şehir ara...',
        weatherFallback: 'Veri alınamadı',
        weatherUvLow: 'Düşük',
        weatherUvMod: 'Orta',
        weatherUvHigh: 'Yüksek',
        weatherUvVeryHigh: 'Çok Yüksek',
        weatherUvExtreme: 'Aşırı',
        weatherAqiGood: 'İyi',
        weatherAqiFair: 'Normal',
        weatherAqiMod: 'Orta',
        weatherAqiPoor: 'Kötü',
        weatherAqiVPoor: 'Çok Kötü',
        weatherAqiUnknown: 'Bilinmiyor',
        weatherWindUnit: 'km/s',
        goBack: 'Geri dön',
        homePage: 'Ana Sayfa',
        newsLabel: 'Haberler',
        articleLabel: 'Makale',
        journalist: 'Gazeteci',
        reporter: 'Muhabir',
        shareBtn: 'Paylaş',
        copyBtn: 'Kopyala',
        listenBtn: 'Dinle',
        bookmarkSaved: 'Kaydedildi',
        bookmarkSave: 'Kaydet',
        printBtn: 'Yazdır',
        reactions: 'tepki',
        fullArticleSource: 'Tam makaleyi kaynakta okuyun',
        readBtn: 'Oku',
        fullArticleFallback: 'Bu makalenin tam versiyonu kaynak sitede mevcuttur. Aşağıdaki bağlantıdan okuyabilirsiniz.',
        relatedNews: 'Benzer Haberler',
        chatTitle: 'Aghdam Times Destek',
        chatStatus: 'Çevrimiçi — Yanıt süresi: ~1 dk',
        chatWelcome: 'Merhaba! 👋 The Aghdam Times\'a hoş geldiniz. Size nasıl yardımcı olabilirim?',
        chatPlaceholder: 'Mesajınızı yazın...',
        chatSubscription: '📰 Abonelik',
        chatAd: '📢 Reklam',
        chatProblem: '🔧 Sorun',
        chatContact: '📞 İletişim',
        chatSubMsg: 'Abonelik hakkında',
        chatAdMsg: 'Reklam vermek istiyorum',
        chatProblemMsg: 'Teknik sorunum var',
        chatContactMsg: 'İletişim bilgileri',
        subscribeTitle: 'The Aghdam Times\'a Abone Olun',
        subscribeDesc: 'Günlük haberleri için bize güvenen binlerce okuyucuya katılın.',
        subscribeName: 'Ad Soyad',
        subscribeEmail: 'E-posta adresi',
        subscribeStart: 'Ücretsiz Denemeye Başla',
        subscribeFeature1: 'Sınırsız makale',
        subscribeFeature2: 'Reklamsız deneyim',
        subscribeFeature3: 'Günlük bülten',
        footerDesc: 'Azerbaycan\'ın kalbinden dünyaya güvenilir gazetecilik. Bağımsız, cesur ve gerçeğe adanmış.',
        footerSections: 'Bölümler',
        footerWorld: 'Dünya',
        footerBusiness: 'İş Dünyası',
        footerTech: 'Teknoloji',
        footerScience: 'Bilim',
        footerSports: 'Spor',
        footerCulture: 'Kültür',
        footerCompany: 'Şirket',
        footerAbout: 'Hakkımızda',
        footerCareers: 'Kariyer',
        footerAdvertise: 'Reklam',
        footerContact: 'İletişim',
        footerEthics: 'Etik Politikası',
        footerCorrections: 'Düzeltmeler',
        footerLegal: 'Yasal',
        footerTerms: 'Kullanım Şartları',
        footerPrivacy: 'Gizlilik Politikası',
        footerCookies: 'Çerez Politikası',
        footerAccessibility: 'Erişilebilirlik',
        footerRSS: 'RSS Akışları',
        footerCopyright: '© 2024 The Aghdam Times. Tüm hakları saklıdır. Azerbaycan\'da',
        footerBuiltWith: 'ile yapılmıştır.',
        toastSubscribed: 'Başarıyla abone oldunuz! 🎉',
        toastWelcome: 'Hoş geldiniz! Ücretsiz deneme başladı 🚀',
        toastBookmarkRemoved: 'Kayıt silindi',
        toastBookmarkAdded: 'Makale kaydedildi! 🔖',
        adLabel: 'REKLAM',
        adPartnerEducation: 'Eğitim Ortağı',
        adCodeAcademyTitle: '💻 Code Academy — Geleceğini Programla',
        adCodeAcademyDesc: 'Azerbaycan\'ın #1 IT eğitim merkezi. Full Stack, Data Science, Cyber Security, UI/UX Design kursları. 5000+ mezun, %95 istihdam oranı.',
        adExplore: 'Kursları Keşfet',
        adPartnerAuto: 'Otomobil Ortağı',
        adAutoTitle: '🚗 Oto Parçalar — Orijinal Yedek Parçalar',
        adAutoDesc: 'Azerbaycan\'ın en büyük online otomobil yedek parça mağazası. BMW, Mercedes, Toyota, Hyundai ve diğer markaların orijinal parçaları.',
        adOrderNow: 'Şimdi Sipariş Ver',
        moreStories: 'Sizin İçin Daha Fazlası',
        botSubResponse: 'The Aghdam Times\'a abone olmak için aylık 4.99 AZN veya yıllık 39.99 AZN plan seçebilirsiniz. Her iki planda sınırsız makale, reklamsız okuma ve günlük bülten dahildir. 📰',
        botAdResponse: 'Reklam için bize reklam@aghdamtimes.az adresine yazın. Banner, native content ve sponsorlu makale formatlarında reklam verebilirsiniz. Fiyatlar 50 AZN\'den başlar. 📢',
        botProblemResponse: 'Teknik sorunları çözmek için: 1) Tarayıcıyı yenileyin 2) Önbelleği temizleyin 3) Farklı tarayıcıda deneyin. Sorun devam ederse support@aghdamtimes.az yazın. 🔧',
        botContactResponse: '📞 Telefon: +994 12 555 0000\n📧 Email: info@aghdamtimes.az\n📍 Adres: Bakü, Nizami cad. 15\n🕐 Çalışma saatleri: 09:00 - 18:00 (Pzt - Cum)',
        botDefault1: 'Teşekkür ederiz! Mesajınız alındı. Kısa sürede yanıtlanacak. 😊',
        botDefault2: 'Anlıyorum. Uzmanlarımız sizinle iletişime geçecek. 📋',
        botDefault3: 'Bu konuda daha fazla bilgi için info@aghdamtimes.az yazın. 📧',
        botDefault4: 'Sorunuz için teşekkür ederiz! Ekibimiz bunu inceleyecek. 🔍',
        bpTitle: 'Kaydedilen Makaleler',
        bpClearAll: 'Tümünü Temizle',
        bpEmpty: 'Henüz kaydedilmiş makale yok',
        bpEmptyHint: 'Kaydetmek için herhangi bir makaledeki yer imi simgesine tıklayın',
        bpArticles: 'makale',
        bpRemove: 'Kaldır',
        bpRead: 'Oku',
        npTitle: 'Bildirimler',
        npMarkRead: 'Tümünü okundu işaretle',
        npAll: 'Tümü',
        npBreaking: 'Son Dakika',
        npUpdates: 'Güncellemeler',
        npNotifications: 'bildirim',
        npEmpty: 'Bildirim yok',
        npJustNow: 'Az önce',
        npMinAgo: '{m} dk önce',
        npNew: 'YENİ',
    },
    ru: {
        langSelectTitle: 'Выберите язык',
        logoTagline: 'Truth • Integrity • Global Perspective',
        subscribeBtn: 'Подписаться',
        bakuLabel: 'БАКУ',
        searchTitle: 'Откройте истории',
        searchSubtitle: 'Ищите среди тысяч новостей со всего мира',
        searchPlaceholder: 'Ищите новости, темы, истории...',
        mobileLogo: 'The Aghdam Times',
        catGeneral: 'Главные',
        catBusiness: 'Бизнес',
        catTech: 'Технологии',
        catScience: 'Наука',
        catSports: 'Спорт',
        catEntertainment: 'Развлечения',
        catHealth: 'Здоровье',
        categoryTitle_general: 'Главные новости',
        categoryTitle_business: 'Бизнес и финансы',
        categoryTitle_technology: 'Технологии',
        categoryTitle_science: 'Наука и открытия',
        categoryTitle_sports: 'Спорт',
        categoryTitle_entertainment: 'Развлечения',
        categoryTitle_health: 'Здоровье и wellness',
        latestStories: 'Последние новости',
        noNewsTitle: 'Новости не найдены',
        noNewsDesc: 'Попробуйте другую категорию.',
        bookmark: 'Сохранить',
        readMore: 'Подробнее',
        minutesShort: 'мин',
        like: 'Нравится',
        love: 'Люблю',
        share: 'Поделиться',
        copyLink: 'Копировать ссылку',
        readAloud: 'Озвучить',
        searching: 'Поиск...',
        resultsFound: 'Найдено: {count}',
        noResultsFound: 'Ничего не найдено. Попробуйте другие слова.',
        justNow: 'Только что',
        minutesAgo: '{count} мин назад',
        hoursAgo: '{count} ч назад',
        daysAgo: '{count} д назад',
        darkModeOn: '🌙 Тёмная тема включена',
        lightModeOn: '☀️ Светлая тема включена',
        langChanged: '🌐 Язык изменён: {name}',
        linkCopied: 'Ссылка скопирована! 📋',
        statReaders: 'Активных читателей',
        statArticles: 'Статей сегодня',
        statCountries: 'Стран',
        statSources: 'Источников',
        sectionSubtitle: 'Будьте в курсе с нашими избранными новостями',
        sortBy: 'Сортировка',
        sortNewest: '🕐 Новые',
        sortOldest: '📅 Старые',
        sortTitleAZ: '🔤 Заголовок А-Я',
        sortTitleZA: '🔤 Заголовок Я-А',
        sortPopular: '🔥 Популярные',
        sortShortRead: '⚡ Быстрое чтение',
        sortLongRead: '📖 Длинное чтение',
        filterPlaceholder: 'Поиск по заголовку, источнику...',
        filterClear: 'Очистить',
        filterSource: 'Источник',
        filterDate: 'Дата',
        filterApi: 'API',
        filterAll: 'Все',
        filterToday: 'Сегодня',
        filterWeek: 'Эта неделя',
        filterMonth: 'Этот месяц',
        filterOlder: 'Старше',
        filterReset: 'Сбросить',
        fbReadTime: 'Время чтения',
        fbQuickReads: 'Короткие',
        fbMedReads: 'Средние',
        fbDeepDives: 'Длинные',
        fbArticles: 'статей',
        fbLive: 'Прямой эфир',
        paginationPrev: 'Назад',
        paginationNext: 'Вперёд',
        paginationPerPage: 'На странице:',
        loadMoreBtn: 'Загрузить ещё',
        loadingMore: 'Загрузка...',
        noMoreNews: 'Больше новостей не найдено',
        loadMoreStats: '{total} новостей · {apiCount} API · Страница {page}',
        lmLoaded: 'загружено',
        lmPage: 'страница',
        breakingLabel: 'СРОЧНО',
        currencyTitle: 'Азербайджанский Манат — Курсы валют',
        currencySource: 'Источник данных: Центральный Банк Азербайджана',
        currencyUpdated: 'Последнее обновление: --:--',
        editorsPicks: 'Выбор редактора',
        trendingNow: 'Сейчас в тренде',
        stayUpdated: 'Будьте в курсе',
        newsletterDesc: 'Получайте лучшие новости каждое утро на почту.',
        newsletterPlaceholder: 'Ваш email',
        weatherTitle: 'Погода',
        weatherLoading: 'Загрузка...',
        weatherInfo: 'Информация о погоде',
        weatherHumidity: 'Влажность',
        weatherFeelsLike: 'Ощущается как',
        weatherDays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
        weatherLive: 'LIVE',
        weatherWind: 'Ветер',
        weatherUV: 'УФ-индекс',
        weatherPressure: 'Давление',
        weatherVisibility: 'Видимость',
        weatherAirQuality: 'Качество воздуха',
        weatherHourly: 'Почасовой прогноз',
        weatherWeekly: '7-дневный прогноз',
        weatherUpdated: 'Обновлено',
        weatherNow: 'Сейчас',
        weatherCitySearch: 'Поиск города...',
        weatherFallback: 'Не удалось получить данные',
        weatherUvLow: 'Низкий',
        weatherUvMod: 'Умеренный',
        weatherUvHigh: 'Высокий',
        weatherUvVeryHigh: 'Очень высокий',
        weatherUvExtreme: 'Экстремальный',
        weatherAqiGood: 'Хорошее',
        weatherAqiFair: 'Нормальное',
        weatherAqiMod: 'Среднее',
        weatherAqiPoor: 'Плохое',
        weatherAqiVPoor: 'Очень плохое',
        weatherAqiUnknown: 'Неизвестно',
        weatherWindUnit: 'км/ч',
        goBack: 'Назад',
        homePage: 'Главная',
        newsLabel: 'Новости',
        articleLabel: 'Статья',
        journalist: 'Журналист',
        reporter: 'Корреспондент',
        shareBtn: 'Поделиться',
        copyBtn: 'Копировать',
        listenBtn: 'Слушать',
        bookmarkSaved: 'Сохранено',
        bookmarkSave: 'Сохранить',
        printBtn: 'Печать',
        reactions: 'реакций',
        fullArticleSource: 'Читать полную статью на источнике',
        readBtn: 'Читать',
        fullArticleFallback: 'Полная версия статьи доступна на сайте источника. Перейдите по ссылке ниже.',
        relatedNews: 'Похожие новости',
        chatTitle: 'Поддержка Aghdam Times',
        chatStatus: 'Онлайн — Время ответа: ~1 мин',
        chatWelcome: 'Здравствуйте! 👋 Добро пожаловать в The Aghdam Times. Чем могу помочь?',
        chatPlaceholder: 'Введите сообщение...',
        chatSubscription: '📰 Подписка',
        chatAd: '📢 Реклама',
        chatProblem: '🔧 Проблема',
        chatContact: '📞 Контакты',
        chatSubMsg: 'О подписке',
        chatAdMsg: 'Хочу разместить рекламу',
        chatProblemMsg: 'Техническая проблема',
        chatContactMsg: 'Контактная информация',
        subscribeTitle: 'Подпишитесь на The Aghdam Times',
        subscribeDesc: 'Присоединяйтесь к тысячам читателей, которые доверяют нам.',
        subscribeName: 'Полное имя',
        subscribeEmail: 'Email адрес',
        subscribeStart: 'Начать бесплатный период',
        subscribeFeature1: 'Безлимитные статьи',
        subscribeFeature2: 'Без рекламы',
        subscribeFeature3: 'Ежедневная рассылка',
        footerDesc: 'Надёжная журналистика из сердца Азербайджана для всего мира. Независимая, смелая и преданная правде.',
        footerSections: 'Разделы',
        footerWorld: 'Мир',
        footerBusiness: 'Бизнес',
        footerTech: 'Технологии',
        footerScience: 'Наука',
        footerSports: 'Спорт',
        footerCulture: 'Культура',
        footerCompany: 'Компания',
        footerAbout: 'О нас',
        footerCareers: 'Карьера',
        footerAdvertise: 'Реклама',
        footerContact: 'Контакты',
        footerEthics: 'Этическая политика',
        footerCorrections: 'Исправления',
        footerLegal: 'Юридическое',
        footerTerms: 'Условия использования',
        footerPrivacy: 'Политика конфиденциальности',
        footerCookies: 'Политика cookies',
        footerAccessibility: 'Доступность',
        footerRSS: 'RSS ленты',
        footerCopyright: '© 2024 The Aghdam Times. Все права защищены. Сделано в Азербайджане',
        footerBuiltWith: 'с любовью.',
        toastSubscribed: 'Вы успешно подписались! 🎉',
        toastWelcome: 'Добро пожаловать! Бесплатный период начался 🚀',
        toastBookmarkRemoved: 'Закладка удалена',
        toastBookmarkAdded: 'Статья сохранена! 🔖',
        adLabel: 'РЕКЛАМА',
        adPartnerEducation: 'Образовательный партнёр',
        adCodeAcademyTitle: '💻 Code Academy — Программируй будущее',
        adCodeAcademyDesc: 'IT образовательный центр №1 в Азербайджане. Курсы Full Stack, Data Science, Cyber Security, UI/UX Design. 5000+ выпускников, 95% трудоустройство.',
        adExplore: 'Изучить курсы',
        adPartnerAuto: 'Автомобильный партнёр',
        adAutoTitle: '🚗 Авто Запчасти — Оригинальные запчасти',
        adAutoDesc: 'Крупнейший онлайн-магазин автозапчастей Азербайджана. Оригинальные запчасти BMW, Mercedes, Toyota, Hyundai и других марок.',
        adOrderNow: 'Заказать сейчас',
        moreStories: 'Ещё больше для вас',
        botSubResponse: 'Для подписки на The Aghdam Times вы можете выбрать ежемесячный план за 4.99 AZN или годовой за 39.99 AZN. Оба плана включают безлимитные статьи, без рекламы и ежедневную рассылку. 📰',
        botAdResponse: 'Для размещения рекламы напишите нам на reklam@aghdamtimes.az. Доступны баннеры, нативный контент и спонсорские статьи. Цены от 50 AZN. 📢',
        botProblemResponse: 'Для решения технических проблем: 1) Обновите браузер 2) Очистите кэш 3) Попробуйте другой браузер. Если проблема сохраняется, напишите на support@aghdamtimes.az. 🔧',
        botContactResponse: '📞 Телефон: +994 12 555 0000\n📧 Email: info@aghdamtimes.az\n📍 Адрес: Баку, ул. Низами 15\n🕐 Часы работы: 09:00 - 18:00 (Пн - Пт)',
        botDefault1: 'Спасибо! Ваше сообщение принято. Мы ответим в ближайшее время. 😊',
        botDefault2: 'Понятно. Наши специалисты свяжутся с вами. 📋',
        botDefault3: 'Для получения дополнительной информации напишите на info@aghdamtimes.az. 📧',
        botDefault4: 'Спасибо за ваш вопрос! Наша команда рассмотрит его. 🔍',
        bpTitle: 'Сохранённые статьи',
        bpClearAll: 'Очистить всё',
        bpEmpty: 'Нет сохранённых статей',
        bpEmptyHint: 'Нажмите на значок закладки на любой статье, чтобы сохранить её',
        bpArticles: 'статей',
        bpRemove: 'Удалить',
        bpRead: 'Читать',
        npTitle: 'Уведомления',
        npMarkRead: 'Отметить все прочитанными',
        npAll: 'Все',
        npBreaking: 'Срочно',
        npUpdates: 'Обновления',
        npNotifications: 'уведомлений',
        npEmpty: 'Нет уведомлений',
        npJustNow: 'Только что',
        npMinAgo: '{m} мин назад',
        npNew: 'НОВОЕ',
    },
    en: {
        langSelectTitle: 'Select Language',
        logoTagline: 'Truth • Integrity • Global Perspective',
        subscribeBtn: 'Subscribe',
        bakuLabel: 'BAKU',
        searchTitle: 'Discover Stories',
        searchSubtitle: 'Search across thousands of articles from around the world',
        searchPlaceholder: 'Search for news, topics, stories...',
        mobileLogo: 'The Aghdam Times',
        catGeneral: 'Top Stories',
        catBusiness: 'Business',
        catTech: 'Technology',
        catScience: 'Science',
        catSports: 'Sports',
        catEntertainment: 'Entertainment',
        catHealth: 'Health',
        categoryTitle_general: 'Top Stories',
        categoryTitle_business: 'Business & Finance',
        categoryTitle_technology: 'Technology',
        categoryTitle_science: 'Science & Discovery',
        categoryTitle_sports: 'Sports',
        categoryTitle_entertainment: 'Entertainment',
        categoryTitle_health: 'Health & Wellness',
        latestStories: 'Latest Stories',
        noNewsTitle: 'No news found',
        noNewsDesc: 'Try a different category.',
        bookmark: 'Bookmark',
        readMore: 'Read more',
        minutesShort: 'min',
        like: 'Like',
        love: 'Love',
        share: 'Share',
        copyLink: 'Copy link',
        readAloud: 'Read aloud',
        searching: 'Searching...',
        resultsFound: '{count} results found',
        noResultsFound: 'No results found. Try different keywords.',
        justNow: 'Just now',
        minutesAgo: '{count}m ago',
        hoursAgo: '{count}h ago',
        daysAgo: '{count}d ago',
        darkModeOn: '🌙 Dark mode activated',
        lightModeOn: '☀️ Light mode activated',
        langChanged: '🌐 Language changed: {name}',
        linkCopied: 'Link copied! 📋',
        statReaders: 'Active Readers',
        statArticles: 'Articles Today',
        statCountries: 'Countries',
        statSources: 'Sources',
        sectionSubtitle: 'Stay informed with our curated coverage',
        sortBy: 'Sort by',
        sortNewest: '🕐 Newest',
        sortOldest: '📅 Oldest',
        sortTitleAZ: '🔤 Title A-Z',
        sortTitleZA: '🔤 Title Z-A',
        sortPopular: '🔥 Popular',
        sortShortRead: '⚡ Short Read',
        sortLongRead: '📖 Long Read',
        filterPlaceholder: 'Search by title, source, keyword...',
        filterClear: 'Clear',
        filterSource: 'Source',
        filterDate: 'Date',
        filterApi: 'API',
        filterAll: 'All',
        filterToday: 'Today',
        filterWeek: 'This week',
        filterMonth: 'This month',
        filterOlder: 'Older',
        filterReset: 'Reset',
        fbReadTime: 'Read time',
        fbQuickReads: 'Quick',
        fbMedReads: 'Medium',
        fbDeepDives: 'Long',
        fbArticles: 'articles',
        fbLive: 'Live',
        paginationPrev: 'Previous',
        paginationNext: 'Next',
        paginationPerPage: 'Per page:',
        loadMoreBtn: 'Load More News',
        loadingMore: 'Loading...',
        noMoreNews: 'No more news found',
        loadMoreStats: '{total} articles · {apiCount} API · Page {page}',
        lmLoaded: 'loaded',
        lmPage: 'page',
        breakingLabel: 'BREAKING',
        currencyTitle: 'Azerbaijani Manat — Exchange Rates',
        currencySource: 'Data source: Central Bank of Azerbaijan',
        currencyUpdated: 'Last updated: --:--',
        editorsPicks: 'Editor\'s Picks',
        trendingNow: 'Trending Now',
        stayUpdated: 'Stay Updated',
        newsletterDesc: 'Get the best stories delivered to your inbox every morning.',
        newsletterPlaceholder: 'Your email address',
        weatherTitle: 'Weather',
        weatherLoading: 'Loading...',
        weatherInfo: 'Weather info',
        weatherLive: 'LIVE',
        weatherWind: 'Wind',
        weatherUV: 'UV Index',
        weatherPressure: 'Pressure',
        weatherVisibility: 'Visibility',
        weatherAirQuality: 'Air Quality',
        weatherHourly: 'Hourly Forecast',
        weatherWeekly: '7-Day Forecast',
        weatherUpdated: 'Last updated',
        weatherNow: 'Now',
        weatherCitySearch: 'Search city...',
        weatherFallback: 'Data unavailable',
        weatherUvLow: 'Low',
        weatherUvMod: 'Moderate',
        weatherUvHigh: 'High',
        weatherUvVeryHigh: 'Very High',
        weatherUvExtreme: 'Extreme',
        weatherAqiGood: 'Good',
        weatherAqiFair: 'Fair',
        weatherAqiMod: 'Moderate',
        weatherAqiPoor: 'Poor',
        weatherAqiVPoor: 'Very Poor',
        weatherAqiUnknown: 'Unknown',
        weatherWindUnit: 'km/h',
        weatherHumidity: 'Humidity',
        weatherFeelsLike: 'Feels like',
        weatherDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        goBack: 'Go back',
        homePage: 'Home',
        newsLabel: 'News',
        articleLabel: 'Article',
        journalist: 'Journalist',
        reporter: 'Reporter',
        shareBtn: 'Share',
        copyBtn: 'Copy',
        listenBtn: 'Listen',
        bookmarkSaved: 'Saved',
        bookmarkSave: 'Bookmark',
        printBtn: 'Print',
        reactions: 'reactions',
        fullArticleSource: 'Read full article at source',
        readBtn: 'Read',
        fullArticleFallback: 'The full version of this article is available on the source website. You can read it via the link below.',
        relatedNews: 'Related News',
        chatTitle: 'Aghdam Times Support',
        chatStatus: 'Online — Response time: ~1 min',
        chatWelcome: 'Hello! 👋 Welcome to The Aghdam Times. How can I help you?',
        chatPlaceholder: 'Type your message...',
        chatSubscription: '📰 Subscription',
        chatAd: '📢 Advertising',
        chatProblem: '🔧 Technical Issue',
        chatContact: '📞 Contact',
        chatSubMsg: 'About subscription',
        chatAdMsg: 'I want to advertise',
        chatProblemMsg: 'I have a technical problem',
        chatContactMsg: 'Contact information',
        subscribeTitle: 'Subscribe to The Aghdam Times',
        subscribeDesc: 'Join thousands of readers who trust us for their daily news.',
        subscribeName: 'Full Name',
        subscribeEmail: 'Email Address',
        subscribeStart: 'Start Free Trial',
        subscribeFeature1: 'Unlimited articles',
        subscribeFeature2: 'Ad-free experience',
        subscribeFeature3: 'Daily newsletter',
        footerDesc: 'Delivering trusted journalism from the heart of Azerbaijan to the world. Independent, fearless, and dedicated to truth.',
        footerSections: 'Sections',
        footerWorld: 'World',
        footerBusiness: 'Business',
        footerTech: 'Technology',
        footerScience: 'Science',
        footerSports: 'Sports',
        footerCulture: 'Culture',
        footerCompany: 'Company',
        footerAbout: 'About Us',
        footerCareers: 'Careers',
        footerAdvertise: 'Advertise',
        footerContact: 'Contact',
        footerEthics: 'Ethics Policy',
        footerCorrections: 'Corrections',
        footerLegal: 'Legal',
        footerTerms: 'Terms of Service',
        footerPrivacy: 'Privacy Policy',
        footerCookies: 'Cookie Policy',
        footerAccessibility: 'Accessibility',
        footerRSS: 'RSS Feeds',
        footerCopyright: '© 2024 The Aghdam Times. All rights reserved. Built in Azerbaijan',
        footerBuiltWith: 'with love.',
        toastSubscribed: 'Successfully subscribed! 🎉',
        toastWelcome: 'Welcome! Free trial started 🚀',
        toastBookmarkRemoved: 'Bookmark removed',
        toastBookmarkAdded: 'Article bookmarked! 🔖',
        adLabel: 'ADVERTISEMENT',
        adPartnerEducation: 'Education Partner',
        adCodeAcademyTitle: '💻 Code Academy — Program Your Future',
        adCodeAcademyDesc: 'Azerbaijan\'s #1 IT education center. Full Stack, Data Science, Cyber Security, UI/UX Design courses. 5000+ graduates, 95% employment rate.',
        adExplore: 'Explore Courses',
        adPartnerAuto: 'Automotive Partner',
        adAutoTitle: '🚗 Auto Parts — Original Spare Parts',
        adAutoDesc: 'Azerbaijan\'s largest online auto parts store. Original parts for BMW, Mercedes, Toyota, Hyundai and other brands.',
        adOrderNow: 'Order Now',
        moreStories: 'More Stories For You',
        botSubResponse: 'To subscribe to The Aghdam Times, choose a monthly plan at 4.99 AZN or annual at 39.99 AZN. Both plans include unlimited articles, ad-free reading, and daily newsletter. 📰',
        botAdResponse: 'For advertising, write to us at reklam@aghdamtimes.az. We offer banner, native content, and sponsored article formats. Prices start from 50 AZN. 📢',
        botProblemResponse: 'To resolve technical issues: 1) Refresh your browser 2) Clear cache 3) Try a different browser. If the problem persists, write to support@aghdamtimes.az. 🔧',
        botContactResponse: '📞 Phone: +994 12 555 0000\n📧 Email: info@aghdamtimes.az\n📍 Address: Baku, Nizami str. 15\n🕐 Working hours: 09:00 - 18:00 (Mon - Fri)',
        botDefault1: 'Thank you! Your message has been received. We\'ll respond shortly. 😊',
        botDefault2: 'I understand. Our specialists will contact you. 📋',
        botDefault3: 'For more information, write to info@aghdamtimes.az. 📧',
        botDefault4: 'Thank you for your question! Our team will look into it. 🔍',
        bpTitle: 'Saved Articles',
        bpClearAll: 'Clear All',
        bpEmpty: 'No saved articles yet',
        bpEmptyHint: 'Click the bookmark icon on any article to save it here',
        bpArticles: 'articles',
        bpRemove: 'Remove',
        bpRead: 'Read',
        npTitle: 'Notifications',
        npMarkRead: 'Mark all read',
        npAll: 'All',
        npBreaking: 'Breaking',
        npUpdates: 'Updates',
        npNotifications: 'notifications',
        npEmpty: 'No notifications',
        npJustNow: 'Just now',
        npMinAgo: '{m} min ago',
        npNew: 'NEW',
    }
};

function t(key, vars = {}) {
    const lang = state.currentLanguage || 'az';
    const fallback = I18N.az[key] || key;
    const val = (I18N[lang] && I18N[lang][key]) || fallback;
    // Arrays (like weatherDays) should be returned as-is
    if (Array.isArray(val)) return val;
    return String(val).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

function applyTranslations() {
    document.documentElement.lang = state.currentLanguage;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (el.tagName === 'OPTION') {
            el.textContent = t(key);
        } else {
            el.textContent = t(key);
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        el.setAttribute('placeholder', t(key));
    });
    if (DOM.langCurrentCode) DOM.langCurrentCode.textContent = state.currentLanguage.toUpperCase();
    updateCategoryTitle();
    initDate();
    // Re-render dynamic sections
    initWeatherWidget();
    if (state.articles?.length) applyFiltersAndSort();
}

/* ═══════════════════════════════════════════
   SECTION 3: DOM REFERENCES
   ═══════════════════════════════════════════ */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const DOM = {};

function cacheDom() {
    DOM.preloader = $('#preloader');
    DOM.header = $('#header');
    DOM.menuToggle = $('#menuToggle');
    DOM.mobileMenu = $('#mobileMenu');
    DOM.mobileMenuClose = $('#mobileMenuClose');
    DOM.searchToggle = $('#searchToggle');
    DOM.searchOverlay = $('#searchOverlay');
    DOM.searchClose = $('#searchClose');
    DOM.searchInput = $('#searchInput');
    DOM.searchResults = $('#searchResults');
    DOM.themeToggle = $('#themeToggle');
    DOM.categoryBtns = $$('.category-btn');
    DOM.mobileNavLinks = $$('.mobile-nav-link');
    DOM.heroMain = $('#heroMain');
    DOM.heroSide1 = $('#heroSide1');
    DOM.heroSide2 = $('#heroSide2');
    DOM.newsGrid = $('#newsGrid');
    DOM.sectionTitle = $('#sectionTitle');
    DOM.loadMoreBtn = $('#loadMoreBtn');
    DOM.loadMoreWrap = $('#loadMoreWrap');
    // DOM.sortSelect removed — replaced by premium sort dropdown
    DOM.viewBtns = $$('.view-btn');
    DOM.editorsPicks = $('#editorsPicks');
    DOM.trendingList = $('#trendingList');
    DOM.tickerContent = $('#tickerContent');
    DOM.articleModal = $('#articleModal');
    DOM.modalBackdrop = $('#modalBackdrop');
    DOM.modalClose = $('#modalClose');
    DOM.modalBody = $('#modalBody');
    DOM.subscribeBtn = $('#subscribeBtn');
    DOM.subscribeModal = $('#subscribeModal');
    DOM.subscribeBackdrop = $('#subscribeBackdrop');
    DOM.subscribeClose = $('#subscribeClose');
    DOM.backToTop = $('#backToTop');
    DOM.scrollProgress = $('#scrollProgress');
    DOM.toastContainer = $('#toastContainer');
    DOM.headerDate = $('#headerDatetime');
    DOM.langSelector = $('#langSelector');
    DOM.langSelectorBtn = $('#langSelectorBtn');
    DOM.langDropdown = $('#langDropdown');
    DOM.langCurrentCode = $('#langCurrentCode');
    DOM.cursorDot = $('#cursorDot');
    DOM.cursorRing = $('#cursorRing');
    DOM.newsletterForm = $('#newsletterForm');
    DOM.subscribeForm = $('#subscribeForm');
    // New components

    DOM.searchParticles = $('#searchParticles');
    DOM.searchResultsCount = $('#searchResultsCount');
    // Weather DOM is managed inside initWeatherWidget()
    DOM.newsGridExtra = $('#newsGridExtra');
    // DOM.loadMoreCount/loadMoreProgress removed — replaced by premium lm-stat components
    DOM.lmStatLoaded = $('#lmStatLoaded');
    DOM.lmStatPage = $('#lmStatPage');
    DOM.lmStatApi = $('#lmStatApi');
    DOM.lmProgressFill = $('#lmProgressFill');
    DOM.lmProgressPct = $('#lmProgressPct');
    DOM.pgProgressFill = $('#pgProgressFill');
    DOM.chatWidget = $('#chatWidget');
    DOM.chatToggle = $('#chatToggle');
    DOM.chatBadge = $('#chatBadge');
    DOM.chatWindow = $('#chatWindow');
    DOM.chatMessages = $('#chatMessages');
    DOM.chatQuickReplies = $('#chatQuickReplies');
    DOM.chatInput = $('#chatInput');
    DOM.chatSend = $('#chatSend');
    DOM.chatMinimize = $('#chatMinimize');
    // Filter system
    DOM.filterBar = $('#filterBar');
    DOM.filterSearchInput = $('#filterSearchInput');
    DOM.filterSearchClear = $('#filterSearchClear');
    DOM.filterResetBtn = $('#filterResetBtn');
    DOM.filterActiveTags = $('#filterActiveTags');
    DOM.filterResultsInfo = $('#filterResultsInfo');
    DOM.fbSortBtn = $('#fbSortBtn');
    DOM.fbSortDropdown = $('#fbSortDropdown');
    DOM.fbSortLabel = $('#fbSortLabel');
    DOM.fbChips = $('#fbChips');
    DOM.statTotal = $('#statTotal');
    // Pagination
    DOM.paginationWrap = $('#paginationWrap');
    DOM.paginationInfo = $('#paginationInfo');
    DOM.paginationControls = $('#paginationControls');
    DOM.paginationPages = $('#paginationPages');
    DOM.paginationPrev = $('#paginationPrev');
    DOM.paginationNext = $('#paginationNext');
    DOM.paginationPerPage = $('#paginationPerPage');
    // Details page
    DOM.detailsBackBtn = $('#detailsBackBtn');
    DOM.detailsBreadcrumb = $('#detailsBreadcrumb');
    DOM.breadcrumbCategory = $('#breadcrumbCategory');
    DOM.breadcrumbCurrent = $('#breadcrumbCurrent');
    DOM.detailsRelated = $('#detailsRelated');
    DOM.detailsRelatedGrid = $('#detailsRelatedGrid');
}

/* ═══════════════════════════════════════════
   SECTION 4: INITIALIZATION
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    cacheDom();

    // After card entrance animation ends, remove animation so hover effects work
    document.addEventListener('animationend', (e) => {
        if (e.target.classList.contains('news-card') && e.animationName === 'cardAppear') {
            e.target.style.animation = 'none';
            e.target.style.opacity = '1';
        }
    });

    initTheme();
    initLanguageSelector();
    initPreloader();
    initCursor();
    initScroll();
    initHeader();
    initMobileMenu();
    initSearch();
    initThemeToggle();
    initCategories();
    initViewToggle();
    initSort();
    initFilter();
    initPagination();
    initModals();
    initForms();
    initBackToTop();
    initStats();
    initCurrencyTicker();
    initDate();
    initWeatherWidget();
    initChatWidget();
    initBookmarkPanel();
    initNotificationPanel();
    initSearchParticles();
    initLoadMoreProgress();
    initLazyImages();
    initSectionReveal();
    loadNews();
    initInfiniteScroll();
});

/* ═══════════════════════════════════════════
   SECTION 4.5: CURRENCY TICKER
   Ultra-premium AZN currency rates with animation
   ═══════════════════════════════════════════ */

function initCurrencyTicker() {
    const CURRENCIES = [
        { code: 'USD', flag: '🇺🇸', name: 'ABŞ dolları',   rate: 1.7000, pair: 'AZN/USD' },
        { code: 'EUR', flag: '🇪🇺', name: 'Avro',          rate: 1.8420, pair: 'AZN/EUR' },
        { code: 'GBP', flag: '🇬🇧', name: 'Funt sterlinq', rate: 2.1530, pair: 'AZN/GBP' },
        { code: 'TRY', flag: '🇹🇷', name: 'Türk lirəsi',   rate: 0.0523, pair: 'AZN/TRY' },
        { code: 'RUB', flag: '🇷🇺', name: 'Rus rublu',      rate: 0.0183, pair: 'AZN/RUB' },
        { code: 'GEL', flag: '🇬🇪', name: 'Gürcü larisi',   rate: 0.6210, pair: 'AZN/GEL' },
        { code: 'JPY', flag: '🇯🇵', name: 'Yapon yeni',     rate: 0.0113, pair: 'AZN/JPY' },
        { code: 'CHF', flag: '🇨🇭', name: 'İsveçrə frankı', rate: 1.9150, pair: 'AZN/CHF' },
        { code: 'CNY', flag: '🇨🇳', name: 'Çin yuanı',      rate: 0.2340, pair: 'AZN/CNY' },
        { code: 'SAR', flag: '🇸🇦', name: 'Səudiyyə riyalı',rate: 0.4530, pair: 'AZN/SAR' },
        { code: 'UAH', flag: '🇺🇦', name: 'Ukrayna qrivnası',rate: 0.0410, pair: 'AZN/UAH' },
        { code: 'KZT', flag: '🇰🇿', name: 'Qazax tenqesi',  rate: 0.0034, pair: 'AZN/KZT' },
    ];

    // Generate random sparkline data
    function genSparkline(base, isUp) {
        const pts = [];
        let v = base;
        for (let i = 0; i < 12; i++) {
            v += (Math.random() - (isUp ? 0.4 : 0.6)) * base * 0.008;
            pts.push(v);
        }
        return pts;
    }

    // Create SVG sparkline
    function sparkSvg(data, isUp, w = 40, h = 20) {
        const min = Math.min(...data), max = Math.max(...data);
        const range = max - min || 1;
        const points = data.map((v, i) =>
            `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`
        ).join(' ');
        const cls = isUp ? 'spark-up' : 'spark-down';
        const fillColor = isUp ? 'rgba(0,230,118,0.1)' : 'rgba(255,82,82,0.1)';
        const areaPoints = points + ` ${w},${h} 0,${h}`;
        return `<svg class="currency-sparkline" viewBox="0 0 ${w} ${h}">
            <polyline class="spark-area ${cls}" points="${areaPoints}" fill="${fillColor}"/>
            <polyline class="${cls}" points="${points}"/>
        </svg>`;
    }

    // Init state for each currency
    const currencyState = CURRENCIES.map(c => {
        const changePercent = (Math.random() - 0.48) * 1.5;
        const isUp = changePercent >= 0;
        return {
            ...c,
            change: changePercent,
            isUp,
            sparkData: genSparkline(c.rate, isUp),
        };
    });

    // Render scrolling ticker — duplicate for seamless loop
    function renderScroll() {
        const scrollEl = document.getElementById('currencyScroll');
        if (!scrollEl) return;
        const items = currencyState.map(c => {
            const arrow = c.isUp ? '<i class="fas fa-caret-up"></i>' : '<i class="fas fa-caret-down"></i>';
            const cls = c.change === 0 ? 'neutral' : (c.isUp ? 'up' : 'down');
            const sign = c.isUp ? '+' : '';
            return `<div class="currency-item" data-code="${c.code}">
                <span class="currency-symbol">${c.code}</span>
                <span class="currency-pair">${c.pair}</span>
                <span class="currency-value">${c.rate.toFixed(4)}</span>
                ${sparkSvg(c.sparkData, c.isUp)}
                <span class="currency-change ${cls}">${arrow} ${sign}${c.change.toFixed(2)}%</span>
            </div>`;
        }).join('');
        scrollEl.innerHTML = items + items; // duplicate for seamless scroll
    }

    // Render expanded panel
    function renderPanel() {
        const grid = document.getElementById('currencyGrid');
        if (!grid) return;
        grid.innerHTML = currencyState.map(c => {
            const cls = c.isUp ? 'up' : 'down';
            const arrow = c.isUp ? '<i class="fas fa-arrow-up"></i>' : '<i class="fas fa-arrow-down"></i>';
            const sign = c.isUp ? '+' : '';
            return `<div class="currency-card">
                <div class="currency-card-header">
                    <div class="currency-card-name">
                        <span class="currency-card-flag">${c.flag}</span>
                        <div>
                            <div class="currency-card-code">${c.code}</div>
                            <div class="currency-card-fullname">${c.name}</div>
                        </div>
                    </div>
                    <span class="currency-card-change ${cls}">${arrow} ${sign}${c.change.toFixed(2)}%</span>
                </div>
                <div class="currency-card-body">
                    <div>
                        <div class="currency-card-rate">${c.rate.toFixed(4)}</div>
                        <div class="currency-card-sub">1 ${c.code} = ${c.rate.toFixed(4)} AZN</div>
                    </div>
                    <div class="currency-card-chart">
                        ${sparkSvg(c.sparkData, c.isUp, 80, 35)}
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    // Update time
    function updateTime() {
        const timeEl = document.getElementById('currencyTime');
        if (timeEl) {
            const locale = LOCALE_BY_LANG[state.currentLanguage] || 'az-AZ';
            timeEl.textContent = new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }
    }

    // Simulate live rate changes
    function simulateLive() {
        const idx = Math.floor(Math.random() * currencyState.length);
        const c = currencyState[idx];
        const delta = (Math.random() - 0.5) * c.rate * 0.003;
        c.rate = Math.max(0.0001, c.rate + delta);
        c.change += (Math.random() - 0.5) * 0.1;
        c.isUp = c.change >= 0;
        c.sparkData.shift();
        c.sparkData.push(c.rate);

        // Update scroll ticker values with flash animation
        const items = document.querySelectorAll(`.currency-item[data-code="${c.code}"]`);
        items.forEach(item => {
            const valEl = item.querySelector('.currency-value');
            const chgEl = item.querySelector('.currency-change');
            const sparkEl = item.querySelector('.currency-sparkline');
            if (valEl) {
                valEl.textContent = c.rate.toFixed(4);
                valEl.classList.remove('flash-up', 'flash-down');
                void valEl.offsetWidth; // trigger reflow
                valEl.classList.add(delta > 0 ? 'flash-up' : 'flash-down');
            }
            if (chgEl) {
                const cls = c.isUp ? 'up' : 'down';
                const arrow = c.isUp ? '<i class="fas fa-caret-up"></i>' : '<i class="fas fa-caret-down"></i>';
                const sign = c.isUp ? '+' : '';
                chgEl.className = `currency-change ${cls}`;
                chgEl.innerHTML = `${arrow} ${sign}${c.change.toFixed(2)}%`;
            }
            if (sparkEl) {
                sparkEl.outerHTML = sparkSvg(c.sparkData, c.isUp);
            }
        });
    }

    // Expand/collapse panel
    const expandBtn = document.getElementById('currencyExpandBtn');
    const panel = document.getElementById('currencyPanel');
    if (expandBtn && panel) {
        expandBtn.addEventListener('click', () => {
            const isOpen = panel.classList.toggle('open');
            expandBtn.classList.toggle('active', isOpen);
            if (isOpen) {
                renderPanel();
                const locale = LOCALE_BY_LANG[state.currentLanguage] || 'az-AZ';
                const dateEl = document.getElementById('currencyPanelDate');
                if (dateEl) dateEl.textContent = new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
                const updatedEl = document.getElementById('currencyUpdated');
                if (updatedEl) updatedEl.textContent = t('currencyUpdated').replace('--:--', new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }));
            }
        });
    }

    // Init
    renderScroll();
    updateTime();
    setInterval(updateTime, 1000);
    setInterval(simulateLive, 2500);
}

/* ═══════════════════════════════════════════
   SECTION 5: API FETCHING ENGINE (10+ APIs)
   ═══════════════════════════════════════════ */

// Article cache & stats for infinite content
const _engine = {
    cache: [],
    generated: 0,
    totalFetched: 0,
    apiStats: {},
    apiCallsMade: 0,
    apiCallsFailed: 0,
    lastFetchTime: 0,
    pageTokens: {},
    usedTitles: new Set(),
};

// Country-to-language mapping for APIs
const COUNTRY_LANG_MAP = {
    az: 'az', tr: 'tr', us: 'en', gb: 'en', de: 'de', fr: 'fr', ru: 'ru',
    cn: 'zh', jp: 'ja', kr: 'ko', in: 'en', br: 'pt', it: 'it', es: 'es',
    ca: 'en', au: 'en', sa: 'ar', ae: 'ar', ge: 'ka', ua: 'uk', pl: 'pl',
    nl: 'nl', se: 'sv', il: 'he', eg: 'ar', mx: 'es', ar: 'es', kz: 'ru',
    pk: 'en', ng: 'en'
};

// Better category-appropriate fallback images — ALL UNIQUE, HD
const CATEGORY_IMAGES = {
    general: [
        'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1478001517127-fccc92f54906?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1572949645841-094a3a494505?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900&h=560&fit=crop&q=85'
    ],
    business: [
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1553729459-afe8f2e2ed65?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=900&h=560&fit=crop&q=85'
    ],
    technology: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=900&h=560&fit=crop&q=85'
    ],
    science: [
        'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=900&h=560&fit=crop&q=85'
    ],
    sports: [
        'https://images.unsplash.com/photo-1461896836934-bd45ba788816?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1552674605-db6ffd79533?w=900&h=560&fit=crop&q=85'
    ],
    entertainment: [
        'https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1524985069830-381868686e58?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=900&h=560&fit=crop&q=85'
    ],
    health: [
        'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&h=560&fit=crop&q=85',
        'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&h=560&fit=crop&q=85'
    ]
};

/** Check if an image URL is likely valid and not a tiny thumbnail */
function isValidImageUrl(url) {
    if (!url) return false;
    if (url === 'None' || url === 'null' || url === 'self' || url === 'default' || url === 'nsfw' || url === 'spoiler' || url === 'image') return false;
    if (url.includes('icon') && url.includes('16x16')) return false;
    if (url.includes('1x1') || url.includes('pixel')) return false;
    if (url.length < 20) return false;
    return url.startsWith('http');
}

/** Get a good fallback image for a category */
function getCategoryImage(category) {
    const imgs = CATEGORY_IMAGES[category] || CATEGORY_IMAGES.general;
    return imgs[Math.floor(Math.random() * imgs.length)];
}

/** Reset engine cache — called when country changes */
function resetEngineCache() {
    _engine.cache = [];
    _engine.generated = 0;
    _engine.totalFetched = 0;
    _engine.apiStats = {};
    _engine.apiCallsMade = 0;
    _engine.apiCallsFailed = 0;
    _engine.lastFetchTime = 0;
    _engine.pageTokens = {};
    _engine.usedTitles.clear();
}

// ─── Normalize any API response to standard format ───
function normalizeArticle(raw, apiName, category) {
    const candidateImg = raw.urlToImage || raw.image || raw.image_url || raw.imageUrl || raw.thumbnail || null;
    const finalImg = isValidImageUrl(candidateImg) ? candidateImg : getCategoryImage(category || state.currentCategory);
    return {
        title: (raw.title || '').trim(),
        description: (raw.description || raw.summary || raw.title || '').trim(),
        content: (raw.content || raw.body || raw.description || '').trim(),
        author: raw.author || raw.creator || raw.source?.name || t('journalist'),
        source: { name: raw.source?.name || raw.source_name || raw.provider || apiName },
        publishedAt: raw.publishedAt || raw.pubDate || raw.published || raw.published_at || raw.created_at || new Date().toISOString(),
        url: raw.url || raw.link || raw.newsUrl || '#',
        urlToImage: finalImg,
        _api: apiName,
        _id: Math.random().toString(36).slice(2, 11),
        _country: state.selectedCountryCode || 'az',
        reactions: { like: Math.floor(Math.random() * 200), dislike: Math.floor(Math.random() * 15), love: Math.floor(Math.random() * 80) },
        views: Math.floor(Math.random() * 10000 + 500),
        readTime: Math.max(2, Math.floor(((raw.content || raw.description || '').length || 500) / 250)),
    };
}

/* ═══════════════════════════════════════════
   API FETCH FUNCTIONS — 7 News APIs Integrated
   GNews, NewsData, TheNewsAPI, Currents, NewsAPI, MediaStack, WorldNewsAPI
   ═══════════════════════════════════════════ */

// ─── Category Mapping for Each API ───
const API_CATEGORY_MAP = {
    gnews:      { general: 'general', business: 'business', technology: 'technology', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    newsdata:   { general: 'top', business: 'business', technology: 'technology', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    thenewsapi: { general: 'general', business: 'business', technology: 'tech', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    currents:   { general: 'general', business: 'business', technology: 'technology', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    newsapi:    { general: 'general', business: 'business', technology: 'technology', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    mediastack: { general: 'general', business: 'business', technology: 'technology', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    worldnews:  { general: 'general', business: 'business', technology: 'technology', science: 'science', sports: 'sports', entertainment: 'entertainment', health: 'health' },
    rss: {
        general:       ['https://feeds.bbci.co.uk/news/rss.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml', 'https://www.aljazeera.com/xml/rss/all.xml'],
        business:      ['https://feeds.bbci.co.uk/news/business/rss.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/Business.xml'],
        technology:    ['https://feeds.bbci.co.uk/news/technology/rss.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml'],
        science:       ['https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/Science.xml'],
        sports:        ['https://feeds.bbci.co.uk/sport/rss.xml', 'https://www.espn.com/espn/rss/news'],
        entertainment: ['https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/Arts.xml'],
        health:        ['https://feeds.bbci.co.uk/news/health/rss.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/Health.xml'],
    },
};

// ─── Helper: safe fetch with timeout ───
async function safeFetch(url, apiName, timeoutMs = 8000) {
    _engine.apiCallsMade++;
    const callNum = _engine.apiCallsMade;
    console.log(`%c🔗 API #${callNum}: ${apiName}`, 'color:#9C27B0;font-weight:bold');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (!res.ok) {
            _engine.apiCallsFailed++;
            console.warn(`%c❌ API #${callNum} ${apiName}: HTTP ${res.status}`, 'color:#F44336;font-weight:bold');
            throw new Error(`${apiName}: HTTP ${res.status}`);
        }
        console.log(`%c✅ API #${callNum} ${apiName}: OK`, 'color:#4CAF50;font-weight:bold');
        return await res.json();
    } catch (err) {
        clearTimeout(timer);
        if (!err.message.includes('HTTP')) _engine.apiCallsFailed++;
        console.warn(`%c⚠️ API #${callNum} ${apiName}: ${err.message}`, 'color:#FF9800');
        return null;
    }
}

// ─── 1. GNews.io ───
// Helper: generic GNews top-headlines fetcher
async function _gnewsHeadlines(label, category, lang, country) {
    if (!CONFIG.GNEWS_KEY) return [];
    const apiCat = API_CATEGORY_MAP.gnews[category] || 'general';
    let url = `${CONFIG.GNEWS_URL}/top-headlines?category=${apiCat}&lang=${lang}&max=10&apikey=${CONFIG.GNEWS_KEY}`;
    if (country) url += `&country=${country}`;
    const data = await safeFetch(url, label);
    if (!data?.articles) return [];
    _engine.apiStats[label] = (_engine.apiStats[label] || 0) + data.articles.length;
    return data.articles.map(a => normalizeArticle(a, label, category));
}

// Helper: generic GNews search fetcher
async function _gnewsSearch(label, category, q, lang) {
    if (!CONFIG.GNEWS_KEY) return [];
    const url = `${CONFIG.GNEWS_URL}/search?q=${encodeURIComponent(q)}&lang=${lang}&max=10&apikey=${CONFIG.GNEWS_KEY}`;
    const data = await safeFetch(url, label);
    if (!data?.articles) return [];
    _engine.apiStats[label] = (_engine.apiStats[label] || 0) + data.articles.length;
    return data.articles.map(a => normalizeArticle(a, label, category));
}

// 1a. Top Headlines — Turkish (TR)
async function fetchFromGNews(category) {
    return _gnewsHeadlines('GNews-TR', category, 'tr', 'tr');
}

// 1b. Top Headlines — English (US)
async function fetchFromGNewsEN(category) {
    return _gnewsHeadlines('GNews-EN-US', category, 'en', 'us');
}

// 1c. Top Headlines — English (GB)
async function fetchFromGNewsGB(category) {
    return _gnewsHeadlines('GNews-EN-GB', category, 'en', 'gb');
}

// 1d. Top Headlines — Russian (RU) — Caucasus/CIS news
async function fetchFromGNewsRU(category) {
    return _gnewsHeadlines('GNews-RU', category, 'ru', 'ru');
}

// 1e. Top Headlines — Arabic (world)
async function fetchFromGNewsAR(category) {
    return _gnewsHeadlines('GNews-AR', category, 'ar', null);
}

// 1f. Top Headlines — German (DE)
async function fetchFromGNewsDE(category) {
    return _gnewsHeadlines('GNews-DE', category, 'de', 'de');
}

// 1g. Top Headlines — French (FR)
async function fetchFromGNewsFR(category) {
    return _gnewsHeadlines('GNews-FR', category, 'fr', 'fr');
}

// 1h. Search — "Azerbaijan" + category keywords
const CATEGORY_KEYWORDS_EN = {
    general: '', business: 'economy finance business', technology: 'technology innovation',
    science: 'science research', sports: 'sports football', entertainment: 'culture entertainment', health: 'health medicine'
};
const CATEGORY_KEYWORDS_TR = {
    general: '', business: 'ekonomi finans', technology: 'teknoloji',
    science: 'bilim araştırma', sports: 'spor futbol', entertainment: 'kültür sanat', health: 'sağlık'
};

async function fetchFromGNewsSearch(category, searchTerm = 'Azerbaijan Baku', page = 1) {
    const catExtra = CATEGORY_KEYWORDS_EN[category] || '';
    const q = catExtra ? `${searchTerm} ${catExtra}` : searchTerm;
    return _gnewsSearch('GNews-Search-AZ', category, q, 'en');
}

// 1i. Search — "Azərbaycan" + kateqoriya (Türkçə)
async function fetchFromGNewsSearchAZ_TR(category) {
    const catExtra = CATEGORY_KEYWORDS_TR[category] || '';
    const base = 'Azerbaycan Bakü';
    const q = catExtra ? `${base} ${catExtra}` : base;
    return _gnewsSearch('GNews-Search-AZ-TR', category, q, 'tr');
}

// 1j. Search — "Qarabağ Ağdam" + category
async function fetchFromGNewsSearchKarabakh(category) {
    const catExtra = CATEGORY_KEYWORDS_EN[category] || '';
    const base = 'Karabakh OR Qarabag OR Aghdam';
    const q = catExtra ? `${base} ${catExtra}` : base;
    return _gnewsSearch('GNews-Search-Karabakh', category, q, 'en');
}

// 1k. Search — World news
async function fetchFromGNewsSearchWorld(category) {
    const worldTerms = {
        general: 'world news today',
        business: 'global economy finance markets',
        technology: 'technology AI innovation',
        science: 'science discovery research',
        sports: 'football soccer UEFA Champions League',
        entertainment: 'movies music celebrity Hollywood',
        health: 'health medicine WHO'
    };
    return _gnewsSearch('GNews-Search-World', category, worldTerms[category] || 'world news', 'en');
}

// 1l. Search — Turkey news + category
async function fetchFromGNewsSearchTurkey(category) {
    const catExtra = CATEGORY_KEYWORDS_TR[category] || '';
    const base = 'Türkiye İstanbul Ankara';
    const q = catExtra ? `${base} ${catExtra}` : base;
    return _gnewsSearch('GNews-Search-Turkey', category, q, 'tr');
}

// 1m. Search — CIS/Caucasus in Russian + category
async function fetchFromGNewsSearchCIS(category) {
    const catKeywordsRU = {
        general: '', business: 'экономика финансы', technology: 'технологии',
        science: 'наука', sports: 'спорт футбол', entertainment: 'культура кино', health: 'здоровье медицина'
    };
    const catExtra = catKeywordsRU[category] || '';
    const base = 'Азербайджан Баку Кавказ';
    const q = catExtra ? `${base} ${catExtra}` : base;
    return _gnewsSearch('GNews-Search-CIS', category, q, 'ru');
}

// ═══════════════════════════════════════════
// FREE APIs — No API key required
// ═══════════════════════════════════════════

// ─── FREE-1. Reddit JSON API ───
const REDDIT_CATEGORY_SUBREDDITS = {
    general:       ['worldnews', 'news', 'UpliftingNews'],
    business:      ['business', 'economics', 'finance', 'stocks'],
    technology:    ['technology', 'gadgets', 'Futurology', 'programming'],
    science:       ['science', 'space', 'EverythingScience'],
    sports:        ['sports', 'soccer', 'nba', 'formula1'],
    entertainment: ['entertainment', 'movies', 'Music', 'television'],
    health:        ['health', 'HealthyFood', 'medical'],
};

async function fetchFromReddit(category) {
    const subs = REDDIT_CATEGORY_SUBREDDITS[category] || REDDIT_CATEGORY_SUBREDDITS.general;
    const allArticles = [];
    for (const sub of subs) {
        try {
            const url = `https://www.reddit.com/r/${sub}/hot.json?limit=8&raw_json=1`;
            const data = await safeFetch(url, `Reddit-r/${sub}`, 10000);
            if (!data?.data?.children) continue;
            const posts = data.data.children
                .filter(c => c.kind === 't3' && !c.data.stickied && c.data.title)
                .map(c => {
                    const d = c.data;
                    // Find best image
                    let img = null;
                    if (d.preview?.images?.[0]?.source?.url) {
                        img = d.preview.images[0].source.url.replace(/&amp;/g, '&');
                    } else if (d.thumbnail && d.thumbnail.startsWith('http')) {
                        img = d.thumbnail;
                    } else if (d.url_overridden_by_dest && /\.(jpg|jpeg|png|webp)/i.test(d.url_overridden_by_dest)) {
                        img = d.url_overridden_by_dest;
                    }
                    return normalizeArticle({
                        title: d.title,
                        description: d.selftext ? d.selftext.substring(0, 300) : d.title,
                        content: d.selftext || d.title,
                        author: d.author || 'Reddit',
                        source: { name: `r/${d.subreddit}` },
                        publishedAt: new Date(d.created_utc * 1000).toISOString(),
                        url: d.url_overridden_by_dest || `https://reddit.com${d.permalink}`,
                        urlToImage: img,
                    }, 'Reddit', category);
                });
            allArticles.push(...posts);
            _engine.apiStats[`Reddit-r/${sub}`] = (_engine.apiStats[`Reddit-r/${sub}`] || 0) + posts.length;
        } catch (e) { console.warn(`Reddit r/${sub} error:`, e); }
    }
    return allArticles;
}

async function fetchFromRedditSearch(query) {
    try {
        const url = `https://www.reddit.com/search.json?q=${encodeURIComponent(query)}&sort=relevance&limit=10&raw_json=1`;
        const data = await safeFetch(url, 'Reddit-Search', 10000);
        if (!data?.data?.children) return [];
        return data.data.children
            .filter(c => c.kind === 't3' && c.data.title)
            .map(c => {
                const d = c.data;
                let img = null;
                if (d.preview?.images?.[0]?.source?.url) img = d.preview.images[0].source.url.replace(/&amp;/g, '&');
                else if (d.thumbnail && d.thumbnail.startsWith('http')) img = d.thumbnail;
                return normalizeArticle({
                    title: d.title,
                    description: d.selftext ? d.selftext.substring(0, 300) : d.title,
                    author: d.author || 'Reddit',
                    source: { name: `r/${d.subreddit}` },
                    publishedAt: new Date(d.created_utc * 1000).toISOString(),
                    url: d.url_overridden_by_dest || `https://reddit.com${d.permalink}`,
                    urlToImage: img,
                }, 'Reddit', state.currentCategory);
            });
    } catch (e) {
        console.warn('Reddit search error:', e);
        return [];
    }
}

// ─── FREE-3. Spaceflight News API (science & technology only) ───
async function fetchFromSpaceflightNews(category) {
    // Only fetch space news for relevant categories
    if (category !== 'science' && category !== 'technology' && category !== 'general') return [];
    try {
        const url = 'https://api.spaceflightnewsapi.net/v4/articles?limit=10&ordering=-published_at';
        const data = await safeFetch(url, 'SpaceflightNews', 8000);
        if (!data?.results) return [];
        const articles = data.results.map(a => normalizeArticle({
            title: a.title,
            description: a.summary || a.title,
            content: a.summary || a.title,
            author: a.news_site || 'Space News',
            source: { name: a.news_site || 'Spaceflight News' },
            publishedAt: a.published_at,
            url: a.url,
            urlToImage: a.image_url,
        }, 'SpaceflightNews', 'science'));
        _engine.apiStats['SpaceflightNews'] = (_engine.apiStats['SpaceflightNews'] || 0) + articles.length;
        return articles;
    } catch (e) {
        console.warn('SpaceflightNews error:', e);
        return [];
    }
}

// ─── FREE-4. RSS2JSON — BBC, NYT, Al Jazeera, ESPN etc. ───
async function fetchFromRSS(category) {
    const feeds = API_CATEGORY_MAP.rss[category] || API_CATEGORY_MAP.rss.general;
    const allArticles = [];
    for (const feedUrl of feeds) {
        try {
            const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;
            const data = await safeFetch(apiUrl, 'RSS-' + feedUrl.split('/')[2], 10000);
            if (!data?.items || data.status !== 'ok') continue;
            const articles = data.items.map(item => {
                // Extract image from content if not in thumbnail/enclosure
                let img = item.thumbnail || item.enclosure?.link || null;
                if (!img && item.content) {
                    const match = item.content.match(/<img[^>]+src=["']([^"']+)["']/i);
                    if (match) img = match[1];
                }
                return normalizeArticle({
                    title: item.title,
                    description: (item.description || item.content || '').replace(/<[^>]*>/g, '').substring(0, 300),
                    content: (item.content || item.description || '').replace(/<[^>]*>/g, ''),
                    author: item.author || data.feed?.title || 'RSS',
                    source: { name: data.feed?.title || feedUrl.split('/')[2] || 'RSS Feed' },
                    publishedAt: item.pubDate,
                    url: item.link || item.guid,
                    urlToImage: img,
                }, 'RSS', category);
            });
            allArticles.push(...articles);
            _engine.apiStats['RSS-' + (data.feed?.title || feedUrl.split('/')[2])] = articles.length;
        } catch (e) {
            console.warn('RSS feed error:', feedUrl, e);
        }
    }
    return allArticles;
}

// ─── FREE-5. Wikipedia Current Events (DuckDuckGo Instant) ───
async function fetchFromDDGInstant(category) {
    const searchTerms = {
        general:       'world news today 2026',
        business:      'global economy markets 2026',
        technology:    'artificial intelligence technology news',
        science:       'scientific discovery research 2026',
        sports:        'world cup champions league football',
        entertainment: 'movies music awards 2026',
        health:        'health medicine WHO',
    };
    const q = searchTerms[category] || searchTerms.general;
    try {
        const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_redirect=1&no_html=1&skip_disambig=1`;
        const data = await safeFetch(url, 'DDG-Instant', 8000);
        if (!data) return [];
        const articles = [];
        // Extract related topics
        const topics = [...(data.RelatedTopics || []), ...(data.Results || [])];
        for (const topic of topics) {
            if (topic.Topics) {
                // Nested category
                for (const sub of topic.Topics) {
                    if (sub.Text && sub.FirstURL) {
                        articles.push(normalizeArticle({
                            title: sub.Text.substring(0, 120),
                            description: sub.Text,
                            content: sub.Text,
                            source: { name: 'DuckDuckGo' },
                            url: sub.FirstURL,
                            urlToImage: sub.Icon?.URL || null,
                            publishedAt: new Date().toISOString(),
                        }, 'DDG', category));
                    }
                }
            } else if (topic.Text && topic.FirstURL) {
                articles.push(normalizeArticle({
                    title: topic.Text.substring(0, 120),
                    description: topic.Text,
                    content: topic.Text,
                    source: { name: 'DuckDuckGo' },
                    url: topic.FirstURL,
                    urlToImage: topic.Icon?.URL || null,
                    publishedAt: new Date().toISOString(),
                }, 'DDG', category));
            }
        }
        _engine.apiStats['DDG-Instant'] = (_engine.apiStats['DDG-Instant'] || 0) + articles.length;
        return articles;
    } catch (e) {
        console.warn('DDG Instant error:', e);
        return [];
    }
}

// ─── 2. NewsData.io ───
async function _fetchNewsData(label, category, params, pageTokenKey) {
    if (!CONFIG.NEWSDATA_KEY) return [];
    const apiCat = API_CATEGORY_MAP.newsdata[category] || 'top';
    let url = `${CONFIG.NEWSDATA_URL}/latest?apikey=${CONFIG.NEWSDATA_KEY}&category=${apiCat}${params}`;
    const data = await safeFetch(url, label);
    if (!data?.results) return [];
    if (data.nextPage && pageTokenKey) _engine.pageTokens[pageTokenKey] = data.nextPage;
    _engine.apiStats[label] = (_engine.apiStats[label] || 0) + data.results.length;
    return data.results.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.description,
        content: raw.content,
        author: raw.creator?.[0] || raw.source_id,
        source: { name: raw.source_name || raw.source_id || 'NewsData' },
        publishedAt: raw.pubDate,
        url: raw.link,
        urlToImage: raw.image_url,
    }, 'NewsData', category));
}

// NewsData — AZ & TR
async function fetchFromNewsData(category, page = null) {
    let p = '&country=az,tr&language=az,tr';
    if (page && page !== 1) p += `&page=${page}`;
    return _fetchNewsData('NewsData-AZ/TR', category, p, 'newsdata');
}
// NewsData — World English
async function fetchFromNewsDataWorld(category) {
    return _fetchNewsData('NewsData-World', category, '&language=en&country=us,gb,au,ca', 'newsdata-world');
}
// NewsData — Europe
async function fetchFromNewsDataEurope(category) {
    return _fetchNewsData('NewsData-Europe', category, '&country=de,fr,it,es,nl,pl,se', 'newsdata-eu');
}
// NewsData — Middle East
async function fetchFromNewsDataMiddleEast(category) {
    return _fetchNewsData('NewsData-MidEast', category, '&country=ae,sa,eg,il,pk', 'newsdata-me');
}
// NewsData — Asia
async function fetchFromNewsDataAsia(category) {
    return _fetchNewsData('NewsData-Asia', category, '&country=in,jp,kr,cn,sg,my', 'newsdata-asia');
}
// NewsData — Russia & CIS
async function fetchFromNewsDataRussia(category) {
    return _fetchNewsData('NewsData-Russia', category, '&language=ru&country=ru,ua,kz', 'newsdata-ru');
}
// NewsData — Latin America
async function fetchFromNewsDataLatAm(category) {
    return _fetchNewsData('NewsData-LatAm', category, '&country=br,mx,ar,co,cl', 'newsdata-latam');
}
// NewsData — Africa
async function fetchFromNewsDataAfrica(category) {
    return _fetchNewsData('NewsData-Africa', category, '&country=ng,za,ke,eg,et', 'newsdata-africa');
}

// ─── 3. TheNewsAPI ───
async function fetchFromTheNewsAPI(category, page = 1) {
    if (!CONFIG.THENEWSAPI_KEY) return [];
    const apiCat = API_CATEGORY_MAP.thenewsapi[category] || 'general';
    const url = `${CONFIG.THENEWSAPI_URL}/news/top?api_token=${CONFIG.THENEWSAPI_KEY}&locale=tr&categories=${apiCat}&language=tr&limit=10&page=${page}`;
    const data = await safeFetch(url, 'TheNewsAPI');
    if (!data?.data) return [];
    _engine.apiStats['TheNewsAPI'] = (_engine.apiStats['TheNewsAPI'] || 0) + data.data.length;
    return data.data.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.description || raw.snippet,
        content: raw.snippet,
        source: { name: raw.source || 'TheNewsAPI' },
        publishedAt: raw.published_at,
        url: raw.url,
        urlToImage: raw.image_url,
    }, 'TheNewsAPI', category));
}

// ─── 3b. TheNewsAPI Search (AZ/TR keywords) ───
async function fetchFromTheNewsAPISearch(category, searchTerm = 'Azerbaijan', page = 1) {
    if (!CONFIG.THENEWSAPI_KEY) return [];
    const catExtra = CATEGORY_KEYWORDS_EN[category] || '';
    const fullSearch = catExtra ? `${searchTerm} ${catExtra}` : searchTerm;
    const q = encodeURIComponent(fullSearch);
    const apiCat = API_CATEGORY_MAP.thenewsapi[category];
    const catParam = apiCat && apiCat !== 'general' ? `&categories=${apiCat}` : '';
    const url = `${CONFIG.THENEWSAPI_URL}/news/all?api_token=${CONFIG.THENEWSAPI_KEY}&search=${q}&language=en,tr,az${catParam}&limit=10&page=${page}`;
    const data = await safeFetch(url, 'TheNewsAPI-Search');
    if (!data?.data) return [];
    _engine.apiStats['TheNewsAPI-Search'] = (_engine.apiStats['TheNewsAPI-Search'] || 0) + data.data.length;
    return data.data.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.description || raw.snippet,
        content: raw.snippet,
        source: { name: raw.source || 'TheNewsAPI' },
        publishedAt: raw.published_at,
        url: raw.url,
        urlToImage: raw.image_url,
    }, 'TheNewsAPI', category));
}

// ─── 4. Currents API ───
async function fetchFromCurrents(category) {
    if (!CONFIG.CURRENTS_KEY) return [];
    const apiCat = API_CATEGORY_MAP.currents[category] || 'general';
    const lang = state.currentLanguage === 'az' ? 'tr' : (state.currentLanguage || 'en');
    const url = `${CONFIG.CURRENTS_URL}/latest-news?apiKey=${CONFIG.CURRENTS_KEY}&language=${lang}&category=${apiCat}`;
    const data = await safeFetch(url, 'Currents');
    if (!data?.news) return [];
    _engine.apiStats['Currents'] = (_engine.apiStats['Currents'] || 0) + data.news.length;
    return data.news.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.description,
        content: raw.description,
        author: raw.author,
        source: { name: raw.author || 'Currents' },
        publishedAt: raw.published,
        url: raw.url,
        urlToImage: raw.image !== 'None' ? raw.image : null,
    }, 'Currents', category));
}

// ─── 4b. Currents API Search ───
async function fetchFromCurrentsSearch(category, searchTerm = 'Turkey Azerbaijan') {
    if (!CONFIG.CURRENTS_KEY) return [];
    const catExtra = CATEGORY_KEYWORDS_EN[category] || '';
    const fullSearch = catExtra ? `${searchTerm} ${catExtra}` : searchTerm;
    const q = encodeURIComponent(fullSearch);
    const apiCat = API_CATEGORY_MAP.currents[category] || 'general';
    const url = `${CONFIG.CURRENTS_URL}/search?apiKey=${CONFIG.CURRENTS_KEY}&keywords=${q}&category=${apiCat}&language=en`;
    const data = await safeFetch(url, 'Currents-Search');
    if (!data?.news) return [];
    _engine.apiStats['Currents-Search'] = (_engine.apiStats['Currents-Search'] || 0) + data.news.length;
    return data.news.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.description,
        content: raw.description,
        author: raw.author,
        source: { name: raw.author || 'Currents' },
        publishedAt: raw.published,
        url: raw.url,
        urlToImage: raw.image !== 'None' ? raw.image : null,
    }, 'Currents', category));
}

// ─── 5. NewsAPI.org ───
async function fetchFromNewsAPI(category, page = 1) {
    if (!CONFIG.NEWSAPI_KEY) return [];
    const apiCat = API_CATEGORY_MAP.newsapi[category] || 'general';
    const url = `${CONFIG.NEWSAPI_URL}/top-headlines?country=tr&category=${apiCat}&pageSize=10&page=${page}&apiKey=${CONFIG.NEWSAPI_KEY}`;
    const data = await safeFetch(url, 'NewsAPI');
    if (!data?.articles) return [];
    _engine.apiStats['NewsAPI'] = (_engine.apiStats['NewsAPI'] || 0) + data.articles.length;
    return data.articles.filter(a => a.title !== '[Removed]').map(a => normalizeArticle(a, 'NewsAPI', category));
}

// ─── 5b. NewsAPI Search (AZ keywords) ───
async function fetchFromNewsAPISearch(category, searchTerm = 'Azerbaijan OR Azerbaycan', page = 1) {
    if (!CONFIG.NEWSAPI_KEY) return [];
    const catExtra = CATEGORY_KEYWORDS_EN[category] || '';
    const fullSearch = catExtra ? `(${searchTerm}) AND (${catExtra})` : searchTerm;
    const q = encodeURIComponent(fullSearch);
    const url = `${CONFIG.NEWSAPI_URL}/everything?q=${q}&sortBy=publishedAt&pageSize=10&page=${page}&apiKey=${CONFIG.NEWSAPI_KEY}`;
    const data = await safeFetch(url, 'NewsAPI-Search');
    if (!data?.articles) return [];
    _engine.apiStats['NewsAPI-Search'] = (_engine.apiStats['NewsAPI-Search'] || 0) + data.articles.length;
    return data.articles.filter(a => a.title !== '[Removed]').map(a => normalizeArticle(a, 'NewsAPI', category));
}

// ─── 6. MediaStack ───
async function fetchFromMediaStack(category, page = 1) {
    if (!CONFIG.MEDIASTACK_KEY) return [];
    const apiCat = API_CATEGORY_MAP.mediastack[category] || 'general';
    const url = `${CONFIG.MEDIASTACK_URL}/news?access_key=${CONFIG.MEDIASTACK_KEY}&countries=tr,az&categories=${apiCat}&languages=tr,en&limit=10&offset=${(page - 1) * 10}`;
    const data = await safeFetch(url, 'MediaStack');
    if (!data?.data) return [];
    _engine.apiStats['MediaStack'] = (_engine.apiStats['MediaStack'] || 0) + data.data.length;
    return data.data.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.description,
        content: raw.description,
        author: raw.author,
        source: { name: raw.source || 'MediaStack' },
        publishedAt: raw.published_at,
        url: raw.url,
        urlToImage: raw.image,
    }, 'MediaStack', category));
}

// ─── 7. WorldNewsAPI ───
const WORLDNEWS_CATEGORY_TOPICS = {
    general: '', business: 'economy+OR+finance+OR+business', technology: 'technology+OR+AI+OR+innovation',
    science: 'science+OR+research+OR+space', sports: 'sports+OR+football+OR+soccer',
    entertainment: 'entertainment+OR+movies+OR+music', health: 'health+OR+medicine+OR+WHO'
};
async function fetchFromWorldNews(category, page = 1) {
    if (!CONFIG.WORLDNEWS_KEY) return [];
    const lang = state.currentLanguage === 'az' ? 'az' : (state.currentLanguage || 'en');
    const catText = WORLDNEWS_CATEGORY_TOPICS[category];
    const searchText = catText ? `(Turkey+OR+Azerbaijan)+AND+(${catText})` : 'Turkey+OR+Azerbaijan';
    const url = `${CONFIG.WORLDNEWS_URL}/search-news?api-key=${CONFIG.WORLDNEWS_KEY}&text=${searchText}&language=${lang}&number=10&offset=${(page - 1) * 10}&sort=publish-time&sort-direction=DESC`;
    const data = await safeFetch(url, 'WorldNewsAPI');
    if (!data?.news) return [];
    _engine.apiStats['WorldNewsAPI'] = (_engine.apiStats['WorldNewsAPI'] || 0) + data.news.length;
    return data.news.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.text?.substring(0, 300),
        content: raw.text,
        author: raw.author,
        source: { name: raw.source_country || 'WorldNews' },
        publishedAt: raw.publish_date,
        url: raw.url,
        urlToImage: raw.image,
    }, 'WorldNewsAPI', category));
}

// ─── 7b. WorldNewsAPI Turkish News ───
async function fetchFromWorldNewsTR(category, page = 1) {
    if (!CONFIG.WORLDNEWS_KEY) return [];
    const catText = WORLDNEWS_CATEGORY_TOPICS[category];
    const textParam = catText ? `&text=${catText}` : '';
    const url = `${CONFIG.WORLDNEWS_URL}/search-news?api-key=${CONFIG.WORLDNEWS_KEY}&source-countries=tr&language=tr${textParam}&number=10&offset=${(page - 1) * 10}&sort=publish-time&sort-direction=DESC`;
    const data = await safeFetch(url, 'WorldNewsAPI-TR');
    if (!data?.news) return [];
    _engine.apiStats['WorldNewsAPI-TR'] = (_engine.apiStats['WorldNewsAPI-TR'] || 0) + data.news.length;
    return data.news.map(raw => normalizeArticle({
        title: raw.title,
        description: raw.text?.substring(0, 300),
        content: raw.text,
        author: raw.author,
        source: { name: raw.source_country || 'WorldNews' },
        publishedAt: raw.publish_date,
        url: raw.url,
        urlToImage: raw.image,
    }, 'WorldNewsAPI', category));
}

/**
 * MASTER FETCHER — Tries ALL configured APIs in parallel, merges results.
 * Falls back to FALLBACK_NEWS if no API keys are configured or all fail.
 */
async function fetchLiveNews(category) {
    console.log(`%c📰 Fetching news: ${category}`, 'color:#FF9800;font-weight:bold;font-size:14px');
    _engine.lastFetchTime = Date.now();

    // Build list of API promises — only for APIs that have keys configured
    const apiPromises = [];
    const apiNames = [];

    if (CONFIG.GNEWS_KEY) {
        // Top Headlines — multiple regions & languages
        apiPromises.push(fetchFromGNews(category));
        apiNames.push('GNews-TR');
        apiPromises.push(fetchFromGNewsEN(category));
        apiNames.push('GNews-EN-US');
        apiPromises.push(fetchFromGNewsGB(category));
        apiNames.push('GNews-EN-GB');
        apiPromises.push(fetchFromGNewsRU(category));
        apiNames.push('GNews-RU');
        apiPromises.push(fetchFromGNewsAR(category));
        apiNames.push('GNews-AR');
        apiPromises.push(fetchFromGNewsDE(category));
        apiNames.push('GNews-DE');
        apiPromises.push(fetchFromGNewsFR(category));
        apiNames.push('GNews-FR');
        // Search — different terms & languages
        apiPromises.push(fetchFromGNewsSearch(category, 'Azerbaijan Baku'));
        apiNames.push('GNews-Search-AZ');
        apiPromises.push(fetchFromGNewsSearchAZ_TR(category));
        apiNames.push('GNews-Search-AZ-TR');
        apiPromises.push(fetchFromGNewsSearchKarabakh(category));
        apiNames.push('GNews-Search-Karabakh');
        apiPromises.push(fetchFromGNewsSearchWorld(category));
        apiNames.push('GNews-Search-World');
        apiPromises.push(fetchFromGNewsSearchTurkey(category));
        apiNames.push('GNews-Search-Turkey');
        apiPromises.push(fetchFromGNewsSearchCIS(category));
        apiNames.push('GNews-Search-CIS');
    }
    if (CONFIG.NEWSDATA_KEY) {
        apiPromises.push(fetchFromNewsData(category));
        apiNames.push('NewsData-AZ/TR');
        apiPromises.push(fetchFromNewsDataWorld(category));
        apiNames.push('NewsData-World');
    }
    if (CONFIG.THENEWSAPI_KEY) {
        apiPromises.push(fetchFromTheNewsAPI(category));
        apiNames.push('TheNewsAPI');
        apiPromises.push(fetchFromTheNewsAPISearch(category, 'Azerbaijan Turkey'));
        apiNames.push('TheNewsAPI-Search');
    }
    if (CONFIG.CURRENTS_KEY) {
        apiPromises.push(fetchFromCurrents(category));
        apiNames.push('Currents');
        apiPromises.push(fetchFromCurrentsSearch(category, 'Turkey Azerbaijan Baku Istanbul'));
        apiNames.push('Currents-Search');
    }
    if (CONFIG.NEWSAPI_KEY) {
        apiPromises.push(fetchFromNewsAPI(category));
        apiNames.push('NewsAPI-TR');
        apiPromises.push(fetchFromNewsAPISearch(category, 'Azerbaijan OR Azerbaycan OR Bakü'));
        apiNames.push('NewsAPI-AZ');
    }
    if (CONFIG.MEDIASTACK_KEY) {
        apiPromises.push(fetchFromMediaStack(category));
        apiNames.push('MediaStack');
    }
    if (CONFIG.WORLDNEWS_KEY) {
        apiPromises.push(fetchFromWorldNews(category));
        apiNames.push('WorldNewsAPI');
        apiPromises.push(fetchFromWorldNewsTR(category));
        apiNames.push('WorldNewsAPI-TR');
    }

    // ═══ FREE APIs — No key required ═══
    apiPromises.push(fetchFromReddit(category));             apiNames.push('Reddit');
    apiPromises.push(fetchFromSpaceflightNews(category));    apiNames.push('SpaceflightNews');
    apiPromises.push(fetchFromRSS(category));                apiNames.push('RSS-Feeds');
    apiPromises.push(fetchFromDDGInstant(category));         apiNames.push('DDG-Instant');

    let allArticles = [];

    if (apiPromises.length > 0) {
        // Fetch from all APIs in parallel
        const results = await Promise.allSettled(apiPromises);
        results.forEach((result, idx) => {
            if (result.status === 'fulfilled' && result.value?.length > 0) {
                console.log(`%c✅ ${apiNames[idx]}: ${result.value.length} xəbər`, 'color:#4CAF50;font-weight:bold');
                allArticles.push(...result.value);
            } else {
                console.log(`%c❌ ${apiNames[idx]}: 0 xəbər`, 'color:#F44336');
            }
        });
        state.liveApiUsed = allArticles.length > 0;
    }

    // Dedup by title
    allArticles = allArticles.filter(a => {
        if (!a.title || a.title.length < 5) return false;
        const key = a.title.substring(0, 60).toLowerCase().replace(/[^a-z0-9əüöğışçа-яА-Я]/g, '');
        if (_engine.usedTitles.has(key)) return false;
        _engine.usedTitles.add(key);
        return true;
    });

    // ALWAYS merge with FALLBACK data so the page is full from the start
    const fallback = FALLBACK_NEWS[category] || FALLBACK_NEWS.general;
    const fallbackArticles = fallback.map(a => ({
        ...a,
        _id: Math.random().toString(36).slice(2, 11),
        _api: 'Offline',
        _country: state.selectedCountryCode || 'az',
    })).filter(a => {
        const key = (a.title || '').substring(0, 60).toLowerCase().replace(/[^a-z0-9əüöğışçа-яА-Я]/g, '');
        if (_engine.usedTitles.has(key)) return false;
        _engine.usedTitles.add(key);
        return true;
    });

    // API articles first, then fallback — always a full page
    allArticles = [...allArticles, ...fallbackArticles];

    if (allArticles.length === 0) {
        console.log('%c📦 No articles found at all', 'color:#FF9800;font-weight:bold');
    }

    _engine.totalFetched += allArticles.length;
    _engine.cache.push(...allArticles);

    const apiCount = Object.keys(_engine.apiStats).length;
    console.log(`%c📊 CƏMİ: ${allArticles.length} xəbər (${apiCount > 0 ? apiCount + ' API' : 'fallback'})`, 'color:#2196F3;font-weight:bold;font-size:14px');
    return allArticles.length > 0 ? allArticles : null;
}

/**
 * Generate more articles for infinite scroll — country-aware, WITH dedup.
 * Pass 1: try truly unique articles from the pool.
 * Pass 2: if pool exhausted, recycle articles with fresh IDs/dates/metadata.
 *          Recycled articles get unique _id so they render as separate cards.
 */
function generateMoreArticles(count = 9) {
    const country = state.selectedCountryCode || 'az';
    const isDefault = (country === 'az');
    const allPool = isDefault
        ? [...Object.values(FALLBACK_NEWS).flat(), ..._engine.cache]
        : [..._engine.cache];
    if (allPool.length === 0) return [];
    const shuffled = shuffleArray([...allPool]);
    const result = [];

    // ── Pass 1: unique articles only ──
    for (let i = 0; i < shuffled.length && result.length < count; i++) {
        const base = { ...shuffled[i] };
        const key = (base.title || '').substring(0, 60).toLowerCase().replace(/[^a-z0-9əüöğışçа-яА-Я]/g, '');
        if (_engine.usedTitles.has(key)) continue;
        _engine.usedTitles.add(key);
        _engine.generated++;
        base._id = Math.random().toString(36).slice(2, 11);
        base.publishedAt = new Date(Date.now() - Math.random() * 604800000).toISOString();
        base.views = Math.floor(Math.random() * 8000 + 200);
        base.reactions = { like: Math.floor(Math.random() * 300), dislike: Math.floor(Math.random() * 20), love: Math.floor(Math.random() * 120) };
        base.readTime = Math.max(2, Math.floor(Math.random() * 8 + 2));
        result.push(base);
    }

    // ── Pass 2: recycle if pool exhausted — fresh metadata to avoid visual duplication ──
    if (result.length < count) {
        const remaining = count - result.length;
        const recycled = shuffleArray([...allPool]).slice(0, remaining);
        recycled.forEach(src => {
            _engine.generated++;
            const base = { ...src };
            // Give each recycled article a unique ID so it renders as its own card
            base._id = 'rc_' + _engine.generated + '_' + Math.random().toString(36).slice(2, 7);
            base._api = 'More';
            // Shift date so it appears as newer/different content
            base.publishedAt = new Date(Date.now() - _engine.generated * 3600000 - Math.random() * 172800000).toISOString();
            base.views = Math.floor(Math.random() * 6000 + 300);
            base.reactions = { like: Math.floor(Math.random() * 250), dislike: Math.floor(Math.random() * 15), love: Math.floor(Math.random() * 90) };
            base.readTime = Math.max(2, Math.floor(Math.random() * 8 + 2));
            result.push(base);
        });
        console.log(`%c♻️ Recycled ${remaining} articles (unique pool exhausted)`, 'color:#FF9800;font-weight:bold');
    }

    return result;
}

/** Fetch more from APIs — handles pagination for infinite scroll */
async function fetchMoreFromAPIs(page) {
    const category = state.currentCategory;
    const apiPromises = [];

    // Try API pagination if tokens available
    if (CONFIG.NEWSDATA_KEY) {
        const nextPage = _engine.pageTokens['newsdata'] || null;
        if (nextPage) {
            apiPromises.push(fetchFromNewsData(category, nextPage));
        } else {
            // Try a different region each time for variety
            const regions = [
                () => fetchFromNewsDataWorld(category),
                () => fetchFromNewsDataEurope(category),
                () => fetchFromNewsDataMiddleEast(category),
                () => fetchFromNewsDataRussia(category),
            ];
            const regionIdx = (page - 2) % regions.length;
            apiPromises.push(regions[regionIdx]());
        }
    }
    if (CONFIG.GNEWS_KEY) apiPromises.push(fetchFromGNews(category, page));
    if (CONFIG.THENEWSAPI_KEY) apiPromises.push(fetchFromTheNewsAPI(category, page));
    if (CONFIG.CURRENTS_KEY) apiPromises.push(fetchFromCurrents(category));
    if (CONFIG.NEWSAPI_KEY) apiPromises.push(fetchFromNewsAPI(category, page));
    if (CONFIG.MEDIASTACK_KEY) apiPromises.push(fetchFromMediaStack(category, page));
    if (CONFIG.WORLDNEWS_KEY) apiPromises.push(fetchFromWorldNews(category, page));

    // Free APIs — rotate different sources per page for variety
    const freeAPIs = [
        () => fetchFromReddit(category),
        () => fetchFromSpaceflightNews(category),
        () => fetchFromRSS(category),
        () => fetchFromDDGInstant(category),
    ];
    const freeIdx = (page - 2) % freeAPIs.length;
    apiPromises.push(freeAPIs[freeIdx]());
    // Also add Reddit search with category keywords
    const catSearchTerms = { general: 'world news', business: 'economy finance', technology: 'tech AI', science: 'science space', sports: 'football soccer', entertainment: 'movies music', health: 'health medicine' };
    apiPromises.push(fetchFromRedditSearch(catSearchTerms[category] || 'news'));

    let articles = [];

    if (apiPromises.length > 0) {
        const results = await Promise.allSettled(apiPromises);
        results.forEach(r => {
            if (r.status === 'fulfilled' && r.value?.length > 0) articles.push(...r.value);
        });
    }

    // Pull from other FALLBACK categories — ROTATE 2 per page for sustained loads
    const allCategories = Object.keys(FALLBACK_NEWS);
    const otherCategories = allCategories.filter(c => c !== category);
    const catsPerPage = 2;
    const catStartIdx = ((page - 2) * catsPerPage) % otherCategories.length;
    for (let ci = 0; ci < catsPerPage && ci < otherCategories.length; ci++) {
        const cat = otherCategories[(catStartIdx + ci) % otherCategories.length];
        const pool = FALLBACK_NEWS[cat] || [];
        pool.forEach(a => {
            articles.push({
                ...a,
                _id: Math.random().toString(36).slice(2, 11),
                _api: 'Offline',
                _country: state.selectedCountryCode || 'az',
                publishedAt: new Date(Date.now() - Math.random() * 604800000).toISOString(),
            });
        });
    }
    console.log(`%c📦 Load More page ${page}: ${articles.length} candidates from ${catsPerPage} categories`, 'color:#2196F3;font-weight:bold');

    // Dedup
    articles = articles.filter(a => {
        if (!a.title || a.title.length < 5) return false;
        const key = a.title.substring(0, 60).toLowerCase().replace(/[^a-z0-9əüöğışçа-яА-Я]/g, '');
        if (_engine.usedTitles.has(key)) return false;
        _engine.usedTitles.add(key);
        return true;
    });

    _engine.totalFetched += articles.length;
    _engine.cache.push(...articles);
    return articles;
}

/* ═══════════════════════════════════════════
   SECTION 5.5: ARTICLE UTILITY FUNCTIONS
   Share, copy link, reactions, text-to-speech
   ═══════════════════════════════════════════ */

/** Share article via Web Share API or clipboard */
function shareArticle(article) {
    const shareData = {
        title: article.title,
        text: article.description,
        url: article.url !== '#' ? article.url : window.location.href
    };
    if (navigator.share) {
        navigator.share(shareData).catch(() => {});
    } else {
        copyToClipboard(shareData.url);
        toast(t('linkCopied'), 'success');
    }
}

/** Copy text to clipboard */
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    window.prompt('Mətni kopyalayın (Ctrl+C, Enter):', text);
}

/** Text-to-speech — read article aloud */
let _speechInstance = null;
function readArticleAloud(article) {
    if ('speechSynthesis' in window) {
        if (_speechInstance && speechSynthesis.speaking) {
            speechSynthesis.cancel();
            _speechInstance = null;
            toast('Oxunma dayandırıldı 🔇', 'info');
            return;
        }
        const text = `${article.title}. ${article.description}`;
        _speechInstance = new SpeechSynthesisUtterance(text);
        _speechInstance.lang = LOCALE_BY_LANG[state.currentLanguage] || 'az-AZ';
        _speechInstance.rate = 0.9;
        _speechInstance.pitch = 1;
        // Try Azerbaijani, fall back to Turkish, then English
        const voices = speechSynthesis.getVoices();
        const azVoice = voices.find(v => v.lang.startsWith('az')) || voices.find(v => v.lang.startsWith('tr')) || voices[0];
        if (azVoice) _speechInstance.voice = azVoice;
        _speechInstance.onend = () => { _speechInstance = null; };
        speechSynthesis.speak(_speechInstance);
        toast('Oxunur... 🔊', 'info');
    } else {
        toast('Brauzeriniz səsli oxumağı dəstəkləmir', 'error');
    }
}

/** Toggle article reaction */
function toggleReaction(article, type) {
    if (!article.reactions) article.reactions = { like: 0, dislike: 0, love: 0 };
    const key = `reaction_${article._id}_${type}`;
    if (localStorage.getItem(key)) {
        article.reactions[type] = Math.max(0, article.reactions[type] - 1);
        localStorage.removeItem(key);
    } else {
        article.reactions[type]++;
        localStorage.setItem(key, '1');
    }
    return article.reactions[type];
}

/** Get reading time display */
function getReadTime(article) {
    const words = ((article.content || article.description || '').split(/\s+/).length) || 100;
    return Math.max(1, Math.ceil(words / 200));
}

/** Format view count */
function formatViews(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toString();
}

/**
 * Main loading — tries ALL live APIs, falls back to built-in data
 */
async function loadNews(loadMore = false) {
    if (state.isLoading) return;
    state.isLoading = true;

    if (!loadMore) {
        showSkeletons();
    } else {
        DOM.loadMoreBtn.classList.add('loading');
    }

    try {
        if (!loadMore) {
            /* ── INITIAL LOAD ── */
            let articles = await fetchLiveNews(state.currentCategory);
            if (!articles || articles.length === 0) {
                articles = FALLBACK_NEWS[state.currentCategory] || FALLBACK_NEWS.general;
            }
            state.articles = articles;
            state.paginationPage = 1;

            renderHero(articles.slice(0, 3));
            renderTicker(articles);
            renderEditorsPicks(articles.slice(0, 4));
            renderTrending(articles.slice(0, 5));
            populateFilterDropdowns();
            applyFiltersAndSort();
            renderExtraNews();
        } else {
            /* ── LOAD MORE ── */
            const prevCount = state.articles.length;
            state.currentPage++;
            console.log(`%c🔄 Load More: requesting page ${state.currentPage}`, 'color:#2196F3;font-weight:bold;font-size:13px');

            let newArticles = await fetchMoreFromAPIs(state.currentPage);
            console.log(`%c📥 API returned: ${newArticles.length} articles`, 'color:#4CAF50;font-weight:bold');

            // Fill remaining with generated articles if not enough
            if (newArticles.length < CONFIG.PAGE_SIZE) {
                const generated = generateMoreArticles(CONFIG.PAGE_SIZE - newArticles.length);
                console.log(`%c📝 Generated: ${generated.length} articles`, 'color:#FF9800;font-weight:bold');
                newArticles = [...newArticles, ...generated];
            }

            if (newArticles.length > 0) {
                // Append new articles to the master list
                state.articles = [...state.articles, ...newArticles];

                // Calculate target page BEFORE rendering to avoid double-render flash
                const oldTotalPages = Math.ceil(prevCount / state.itemsPerPage);
                const estimatedNewTotal = Math.ceil(state.articles.length / state.itemsPerPage);
                // Navigate to first page that shows new content
                state.paginationPage = Math.min(oldTotalPages + 1, estimatedNewTotal);

                // Single apply — renders cards + pagination at the correct page
                applyFiltersAndSort();
                scrollToNewsSection();

                toast(`+${newArticles.length} ${t('loadMoreBtn')}`, 'success');
                console.log(`%c✅ Total articles now: ${state.articles.length}`, 'color:#4CAF50;font-weight:bold;font-size:13px');
            } else {
                // Truly exhausted — revert page counter+ disable button
                state.currentPage--;
                console.log(`%c⛔ No more unique articles available (total: ${state.articles.length})`, 'color:#F44336;font-weight:bold;font-size:13px');
                toast(`${t('noMoreNews') || 'Daha çox xəbər tapılmadı'} (${state.articles.length})`, 'info');
                // Disable Load More button
                if (DOM.loadMoreBtn) {
                    DOM.loadMoreBtn.disabled = true;
                    const btnText = DOM.loadMoreBtn.querySelector('.lm-btn-text');
                    if (btnText) btnText.textContent = 'Bütün xəbərlər yükləndi';
                }
            }
        }
    } catch (err) {
        console.error('loadNews error:', err);
        if (!loadMore && state.articles.length === 0) {
            state.articles = FALLBACK_NEWS[state.currentCategory] || FALLBACK_NEWS.general;
            state.paginationPage = 1;
            applyFiltersAndSort();
        }
    }

    DOM.loadMoreWrap.style.display = '';
    state.isLoading = false;
    DOM.loadMoreBtn.classList.remove('loading');
    updateLoadMoreCount();
}

/* ═══════════════════════════════════════════
   SECTION 6: RENDER FUNCTIONS
   ═══════════════════════════════════════════ */

function renderHero(articles) {
    if (!articles || articles.length < 1) return;
    const main = articles[0];

    DOM.heroMain.style.opacity = '0';
    DOM.heroMain.innerHTML = `
        <img class="hero-main-img" src="${main.urlToImage || CONFIG.FALLBACK_IMG}" 
             onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="">
        <div class="hero-main-overlay">
            <span class="hero-main-category"><i class="fas fa-bolt"></i> ${state.currentCategory.toUpperCase()}</span>
            <h1 class="hero-main-title">${esc(main.title)}</h1>
            <p class="hero-main-excerpt">${esc(main.description)}</p>
            <div class="hero-main-meta">
                <span><i class="fas fa-newspaper"></i> ${esc(main.source?.name || '')}</span>
                <span><i class="far fa-clock"></i> ${timeAgo(main.publishedAt)}</span>
                <span><i class="far fa-eye"></i> ${formatViews(main.views || 0)} reads</span>
            </div>
        </div>`;
    DOM.heroMain.onclick = () => openModal(main);
    raf(() => { DOM.heroMain.style.transition = 'opacity 0.8s ease'; DOM.heroMain.style.opacity = '1'; });

    [DOM.heroSide1, DOM.heroSide2].forEach((el, i) => {
        const a = articles[i + 1];
        if (!a) { el.innerHTML = ''; return; }
        el.style.opacity = '0';
        el.innerHTML = `
            <img class="hero-side-img" src="${a.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="">
            <div class="hero-side-overlay">
                <div class="hero-side-category">${esc(a.source?.name || '')}</div>
                <h3 class="hero-side-title">${esc(a.title)}</h3>
                <div class="hero-side-meta"><i class="far fa-clock"></i> ${timeAgo(a.publishedAt)}</div>
            </div>`;
        el.onclick = () => openModal(a);
        raf(() => { el.style.transition = 'opacity 0.8s ease 0.2s'; el.style.opacity = '1'; });
    });
}

function renderNewsCards(articles, append = false) {
    if (!append) DOM.newsGrid.innerHTML = '';
    if (!articles || articles.length === 0) {
        if (!append) DOM.newsGrid.innerHTML = `<div class="no-results"><i class="fas fa-search"></i><h3>${t('noNewsTitle')}</h3><p>${t('noNewsDesc')}</p></div>`;
        return;
    }

    const frag = document.createDocumentFragment();
    articles.forEach((article, i) => {
        if (!article._id) article._id = Math.random().toString(36).slice(2, 11);
        if (!article.readTime) article.readTime = getReadTime(article);
        if (!article.views) article.views = Math.floor(Math.random() * 10000 + 500);
        if (!article.reactions) article.reactions = { like: Math.floor(Math.random() * 200), dislike: 0, love: Math.floor(Math.random() * 80) };

        const card = document.createElement('article');
        card.className = 'news-card';
        card.style.animationDelay = `${i * 0.08}s`;
        const saved = state.bookmarks.some(b => b.title === article.title);
        const likeActive = localStorage.getItem(`reaction_${article._id}_like`) ? 'active' : '';
        const loveActive = localStorage.getItem(`reaction_${article._id}_love`) ? 'active' : '';

        card.innerHTML = `
            <div class="news-card-img-wrap">
                <img class="news-card-img" src="${article.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="" loading="lazy">
                <span class="news-card-category">${esc(article.source?.name || t('newsLabel'))}</span>
                <button class="news-card-bookmark ${saved ? 'saved' : ''}" aria-label="Bookmark" title="${t('bookmark')}">
                    <i class="fa${saved ? 's' : 'r'} fa-bookmark"></i>
                </button>
                <div class="news-card-badges">
                    <span class="news-card-badge badge-read-time"><i class="fas fa-book-reader"></i> ${article.readTime} ${t('minutesShort')}</span>
                    <span class="news-card-badge badge-views"><i class="fas fa-eye"></i> ${formatViews(article.views)}</span>
                </div>
            </div>
            <div class="news-card-body">
                <div class="news-card-source">
                    <i class="fas fa-circle" style="font-size:5px"></i> ${esc(article.source?.name || t('newsLabel'))}
                    ${article._api ? `<span class="news-card-api-tag">${article._api}</span>` : ''}
                </div>
                <h3 class="news-card-title">${esc(article.title)}</h3>
                <p class="news-card-excerpt">${esc(article.description)}</p>
                <div class="news-card-actions">
                    <div class="news-card-reactions">
                        <button class="reaction-btn ${likeActive}" data-type="like" title="${t('like')}">
                            <i class="fas fa-thumbs-up"></i> <span>${article.reactions.like}</span>
                        </button>
                        <button class="reaction-btn ${loveActive}" data-type="love" title="${t('love')}">
                            <i class="fas fa-heart"></i> <span>${article.reactions.love}</span>
                        </button>
                    </div>
                    <div class="news-card-tools">
                        <button class="card-tool-btn" data-action="share" title="${t('share')}"><i class="fas fa-share-alt"></i></button>
                        <button class="card-tool-btn" data-action="copy" title="${t('copyLink')}"><i class="fas fa-link"></i></button>
                        <button class="card-tool-btn" data-action="speak" title="${t('readAloud')}"><i class="fas fa-volume-up"></i></button>
                    </div>
                </div>
                <div class="news-card-footer">
                    <span class="news-card-time"><i class="far fa-clock"></i> ${timeAgo(article.publishedAt)}</span>
                    <span class="news-card-read">${t('readMore')} <i class="fas fa-arrow-right"></i></span>
                </div>
            </div>`;

        // ─── Event listeners ───
        card.querySelector('.news-card-bookmark').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(e.currentTarget, article);
        });

        // Reactions
        card.querySelectorAll('.reaction-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const type = btn.dataset.type;
                const newCount = toggleReaction(article, type);
                btn.querySelector('span').textContent = newCount;
                btn.classList.toggle('active');
            });
        });

        // Tools (share, copy, speak)
        card.querySelectorAll('.card-tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.dataset.action;
                if (action === 'share') shareArticle(article);
                else if (action === 'copy') { copyToClipboard(article.url !== '#' ? article.url : article.title); toast(t('linkCopied'), 'success'); }
                else if (action === 'speak') readArticleAloud(article);
            });
        });

        card.addEventListener('click', () => openModal(article));
        frag.appendChild(card);
    });
    DOM.newsGrid.appendChild(frag);

    // Trigger entrance animation
    requestAnimationFrame(() => {
        DOM.newsGrid.querySelectorAll('.news-card:not(.card-visible)').forEach(c => c.classList.add('card-visible'));
    });
}

function renderTicker(articles) {
    const tickerArticles = articles.slice(0, 10);
    if (!tickerArticles.length) return;

    // Store reference for click handlers
    window._tickerArticles = tickerArticles;

    const items = tickerArticles.map((a, i) => {
        const source = a.source?.name || '';
        const ago = timeAgo(a.publishedAt);
        return `<div class="ticker-item" data-ticker-idx="${i}">
            <span class="ticker-item-dot"></span>
            ${source ? `<span class="ticker-item-source">${esc(source)}</span>` : ''}
            <span class="ticker-item-title">${esc(a.title)}</span>
            <span class="ticker-item-time">${ago}</span>
        </div>`;
    }).join('');

    // Duplicate for seamless loop
    DOM.tickerContent.innerHTML = items + items;

    // Click handlers
    DOM.tickerContent.querySelectorAll('.ticker-item').forEach(el => {
        el.addEventListener('click', () => {
            const idx = parseInt(el.dataset.tickerIdx);
            const article = window._tickerArticles[idx];
            if (article) openModal(article);
        });
    });

    // Navigation controls
    const prevBtn = document.getElementById('tickerPrev');
    const nextBtn = document.getElementById('tickerNext');
    if (prevBtn && nextBtn) {
        const scrollAmount = 300;
        prevBtn.onclick = () => {
            DOM.tickerContent.style.animationPlayState = 'paused';
            DOM.tickerContent.style.transition = 'transform 0.4s ease';
            const current = DOM.tickerContent.getBoundingClientRect();
            const parent = DOM.tickerContent.parentElement.getBoundingClientRect();
            const offset = current.left - parent.left + scrollAmount;
            DOM.tickerContent.style.transform = `translateX(${Math.min(offset, 0)}px)`;
            setTimeout(() => {
                DOM.tickerContent.style.transition = '';
                DOM.tickerContent.style.animationPlayState = 'running';
            }, 3000);
        };
        nextBtn.onclick = () => {
            DOM.tickerContent.style.animationPlayState = 'paused';
            DOM.tickerContent.style.transition = 'transform 0.4s ease';
            const current = DOM.tickerContent.getBoundingClientRect();
            const parent = DOM.tickerContent.parentElement.getBoundingClientRect();
            const offset = current.left - parent.left - scrollAmount;
            DOM.tickerContent.style.transform = `translateX(${offset}px)`;
            setTimeout(() => {
                DOM.tickerContent.style.transition = '';
                DOM.tickerContent.style.animationPlayState = 'running';
            }, 3000);
        };
    }
}

function renderEditorsPicks(articles) {
    if (!articles || !articles.length) return;
    DOM.editorsPicks.innerHTML = articles.map((a, i) => `
        <article class="editor-card" data-eidx="${i}">
            <div class="editor-card-img-wrap">
                <img class="editor-card-img" src="${a.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="" loading="lazy">
            </div>
            <div class="editor-card-body">
                <div class="editor-card-source">${esc(a.source?.name || '')}</div>
                <h4 class="editor-card-title">${esc(a.title)}</h4>
            </div>
        </article>`).join('');
    DOM.editorsPicks.querySelectorAll('.editor-card').forEach((c, i) => {
        c.addEventListener('click', () => openModal(articles[i]));
    });
}

function renderTrending(articles) {
    if (!articles || !articles.length) return;
    DOM.trendingList.innerHTML = articles.map((a, i) => `
        <div class="trending-item" data-tidx="${i}">
            <div class="trending-rank">0${i + 1}</div>
            <div class="trending-info">
                <h4>${esc(a.title)}</h4>
                <p>${esc(a.source?.name || '')} · ${timeAgo(a.publishedAt)}</p>
            </div>
        </div>`).join('');
    DOM.trendingList.querySelectorAll('.trending-item').forEach((el, i) => {
        el.addEventListener('click', () => openModal(articles[i]));
    });
}

function showSkeletons() {
    DOM.heroMain.innerHTML = '<div class="hero-main-skeleton skeleton-animate"></div>';
    DOM.heroSide1.innerHTML = '<div class="hero-side-skeleton skeleton-animate"></div>';
    DOM.heroSide2.innerHTML = '<div class="hero-side-skeleton skeleton-animate"></div>';
    DOM.newsGrid.innerHTML = Array(6).fill('').map(() => `
        <article class="news-card" style="opacity:1;transform:none;animation:none">
            <div class="news-card-img-wrap"><div class="skeleton-animate" style="width:100%;height:100%;aspect-ratio:16/10"></div></div>
            <div class="news-card-body">
                <div class="skeleton-animate" style="width:60%;height:12px;border-radius:4px;margin-bottom:12px"></div>
                <div class="skeleton-animate" style="width:100%;height:18px;border-radius:4px;margin-bottom:8px"></div>
                <div class="skeleton-animate" style="width:90%;height:18px;border-radius:4px;margin-bottom:12px"></div>
                <div class="skeleton-animate" style="width:100%;height:14px;border-radius:4px;margin-bottom:8px"></div>
                <div class="skeleton-animate" style="width:70%;height:14px;border-radius:4px"></div>
            </div>
        </article>`).join('');
}

/* ═══════════════════════════════════════════
   SECTION 7: ARTICLE MODAL
   ═══════════════════════════════════════════ */
function openModal(article) {
    if (!article) return;
    if (!article._id) article._id = Math.random().toString(36).slice(2, 11);
    const readTime = article.readTime || getReadTime(article);
    const views = article.views || Math.floor(Math.random() * 10000 + 500);
    const reactions = article.reactions || { like: 0, love: 0, dislike: 0 };
    const saved = state.bookmarks.some(b => b.title === article.title);

    // Update breadcrumb
    if (DOM.breadcrumbCategory) DOM.breadcrumbCategory.textContent = article.source?.name || state.currentCategory;
    if (DOM.breadcrumbCurrent) DOM.breadcrumbCurrent.textContent = (article.title || '').substring(0, 50) + (article.title?.length > 50 ? '...' : '');

    // Build the full details page content
    const publishDate = article.publishedAt ? new Date(article.publishedAt).toLocaleDateString(LOCALE_BY_LANG[state.currentLanguage] || 'az-AZ', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';

    DOM.modalBody.innerHTML = `
        <div class="details-hero">
            <img class="details-hero-img" src="${article.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="">
            <div class="details-hero-overlay">
                <div class="details-hero-category">
                    <i class="fas fa-tag"></i> ${esc(article.source?.name || state.currentCategory)}
                </div>
            </div>
        </div>
        <div class="details-content">
            <div class="details-main">
                <h1 class="details-title">${esc(article.title)}</h1>
                <div class="details-meta">
                    <div class="details-meta-left">
                        <div class="details-author">
                            <div class="details-author-avatar"><i class="fas fa-user-edit"></i></div>
                            <div class="details-author-info">
                                <span class="details-author-name">${esc(article.author || t('journalist'))}</span>
                                <span class="details-author-role">${t('reporter')}</span>
                            </div>
                        </div>
                    </div>
                    <div class="details-meta-right">
                        <span class="details-meta-item"><i class="far fa-calendar-alt"></i> ${publishDate}</span>
                        <span class="details-meta-item"><i class="far fa-clock"></i> ${timeAgo(article.publishedAt)}</span>
                        <span class="details-meta-item"><i class="fas fa-book-reader"></i> ${readTime} ${t('minutesShort')}</span>
                        <span class="details-meta-item"><i class="fas fa-eye"></i> ${formatViews(views)}</span>
                        ${article._api ? `<span class="details-api-badge"><i class="fas fa-rss"></i> ${article._api}</span>` : ''}
                    </div>
                </div>
                <div class="details-toolbar">
                    <button class="details-tool-btn" id="modalShare"><i class="fas fa-share-alt"></i> ${t('shareBtn')}</button>
                    <button class="details-tool-btn" id="modalCopy"><i class="fas fa-link"></i> ${t('copyBtn')}</button>
                    <button class="details-tool-btn" id="modalSpeak"><i class="fas fa-volume-up"></i> ${t('listenBtn')}</button>
                    <button class="details-tool-btn ${saved ? 'active' : ''}" id="modalBookmark"><i class="fa${saved ? 's' : 'r'} fa-bookmark"></i> ${saved ? t('bookmarkSaved') : t('bookmarkSave')}</button>
                    <button class="details-tool-btn" id="modalPrint"><i class="fas fa-print"></i> ${t('printBtn')}</button>
                </div>
                <div class="details-reactions-bar">
                    <button class="details-reaction ${localStorage.getItem('reaction_'+article._id+'_like') ? 'active' : ''}" data-type="like">
                        <i class="fas fa-thumbs-up"></i> <span class="details-reaction-label">${t('like')}</span> <span class="reaction-count">${reactions.like}</span>
                    </button>
                    <button class="details-reaction ${localStorage.getItem('reaction_'+article._id+'_love') ? 'active' : ''}" data-type="love">
                        <i class="fas fa-heart"></i> <span class="details-reaction-label">${t('love')}</span> <span class="reaction-count">${reactions.love}</span>
                    </button>
                    <div class="details-reaction-divider"></div>
                    <span class="details-reaction-summary"><i class="fas fa-chart-bar"></i> ${reactions.like + reactions.love} ${t('reactions')}</span>
                </div>
                <div class="details-body-text">
                    <p class="details-lead">${esc(article.description)}</p>
                    <div class="details-separator"><span>◆</span></div>
                    <p>${esc((article.content || '').replace(/\[\+\d+ chars\]/, '') || t('fullArticleFallback'))}</p>
                </div>
                ${article.url && article.url !== '#' ? `
                <div class="details-source-link">
                    <div class="details-source-icon"><i class="fas fa-external-link-alt"></i></div>
                    <div class="details-source-info">
                        <span class="details-source-label">${t('fullArticleSource')}</span>
                        <a href="${article.url}" target="_blank" rel="noopener" class="details-source-url">${article.url}</a>
                    </div>
                    <a href="${article.url}" target="_blank" rel="noopener" class="details-source-btn">${t('readBtn')} <i class="fas fa-arrow-right"></i></a>
                </div>` : ''}
                <div class="details-tags">
                    <span class="details-tag"><i class="fas fa-tag"></i> ${esc(state.currentCategory)}</span>
                    <span class="details-tag"><i class="fas fa-newspaper"></i> ${esc(article.source?.name || t('newsLabel'))}</span>
                    ${article._api ? `<span class="details-tag"><i class="fas fa-rss"></i> ${article._api}</span>` : ''}
                </div>
            </div>
        </div>`;

    // Toolbar events
    document.getElementById('modalShare')?.addEventListener('click', () => shareArticle(article));
    document.getElementById('modalCopy')?.addEventListener('click', () => { copyToClipboard(article.url !== '#' ? article.url : article.title); toast(t('linkCopied'), 'success'); });
    document.getElementById('modalSpeak')?.addEventListener('click', () => readArticleAloud(article));
    document.getElementById('modalBookmark')?.addEventListener('click', function() {
        toggleBookmark(this, article);
        const isSaved = state.bookmarks.some(b => b.title === article.title);
        this.innerHTML = `<i class="fa${isSaved ? 's' : 'r'} fa-bookmark"></i> ${isSaved ? t('bookmarkSaved') : t('bookmarkSave')}`;
        this.classList.toggle('active', isSaved);
    });
    document.getElementById('modalPrint')?.addEventListener('click', () => {
        window.print();
    });

    // Reaction events
    DOM.modalBody.querySelectorAll('.details-reaction[data-type]').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.type;
            const newCount = toggleReaction(article, type);
            btn.querySelector('.reaction-count').textContent = newCount;
            btn.classList.toggle('active');
            // Update summary
            const sumEl = DOM.modalBody.querySelector('.details-reaction-summary');
            if (sumEl) {
                const total = (article.reactions?.like || 0) + (article.reactions?.love || 0);
                sumEl.innerHTML = `<i class="fas fa-chart-bar"></i> ${total} ${t('reactions')}`;
            }
        });
    });

    // Render related articles
    renderRelatedArticles(article);

    DOM.articleModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Scroll to top of details
    const content = DOM.articleModal.querySelector('.details-page-content');
    if (content) content.scrollTop = 0;
}

function renderRelatedArticles(currentArticle) {
    if (!DOM.detailsRelatedGrid) return;
    const allArticles = [...state.articles, ...Object.values(FALLBACK_NEWS).flat(), ..._engine.cache];
    const category = currentArticle.source?.name || state.currentCategory;
    
    // Find related by same source/category, exclude current
    let related = allArticles.filter(a => 
        a.title !== currentArticle.title && 
        ((a.source?.name || '').toLowerCase() === category.toLowerCase() || 
         Math.random() > 0.5)
    );
    
    // Deduplicate
    const seen = new Set();
    related = related.filter(a => {
        if (seen.has(a.title)) return false;
        seen.add(a.title);
        return true;
    }).slice(0, 4);

    if (related.length === 0) {
        DOM.detailsRelated.style.display = 'none';
        return;
    }
    DOM.detailsRelated.style.display = '';

    DOM.detailsRelatedGrid.innerHTML = related.map((a, i) => `
        <article class="related-card" data-ridx="${i}">
            <div class="related-card-img-wrap">
                <img class="related-card-img" src="${a.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="" loading="lazy">
            </div>
            <div class="related-card-body">
                <span class="related-card-source">${esc(a.source?.name || t('newsLabel'))}</span>
                <h4 class="related-card-title">${esc(a.title)}</h4>
                <span class="related-card-time"><i class="far fa-clock"></i> ${timeAgo(a.publishedAt)}</span>
            </div>
        </article>
    `).join('');

    DOM.detailsRelatedGrid.querySelectorAll('.related-card').forEach((el, i) => {
        el.addEventListener('click', () => openModal(related[i]));
    });
}

function closeModal() {
    DOM.articleModal.classList.remove('active');
    document.body.style.overflow = '';
    // Stop any speech
    if (window.speechSynthesis) window.speechSynthesis.cancel();
}

/* ═══════════════════════════════════════════
   SECTION 8: ALL UI SETUP FUNCTIONS
   ═══════════════════════════════════════════ */

function initPreloader() {
    // ── Particle Canvas System ──
    const canvas = document.getElementById('preloaderCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animFrame;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.fadeDir = Math.random() > 0.5 ? 1 : -1;
                this.isGold = Math.random() > 0.7;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.opacity += this.fadeDir * 0.003;
                if (this.opacity <= 0.05 || this.opacity >= 0.6) this.fadeDir *= -1;
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.reset();
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                const color = this.isGold ? '201, 168, 76' : '196, 30, 58';
                ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Create particles
        const particleCount = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Draw connection lines between close particles
        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        const alpha = (1 - dist / 120) * 0.08;
                        ctx.strokeStyle = `rgba(201, 168, 76, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            animFrame = requestAnimationFrame(animateParticles);
        }
        animateParticles();

        // Cleanup when preloader hides
        setTimeout(() => {
            cancelAnimationFrame(animFrame);
        }, 5500);
    }

    // ── Animated Progress Counter ──
    const progressFill = document.querySelector('.preloader-progress-fill');
    const progressGlow = document.querySelector('.preloader-progress-glow');
    const percentEl = document.getElementById('preloaderPercent');

    let progress = 0;
    const totalDuration = 3200; // ms
    const startTime = Date.now();

    function updateProgress() {
        const elapsed = Date.now() - startTime;
        const rawProgress = Math.min(elapsed / totalDuration, 1);
        // Easing: ease-out cubic
        progress = 1 - Math.pow(1 - rawProgress, 3);
        const percent = Math.round(progress * 100);

        if (progressFill) progressFill.style.width = percent + '%';
        if (progressGlow) {
            progressGlow.style.opacity = percent > 0 ? '1' : '0';
            progressGlow.style.left = percent + '%';
        }
        if (percentEl) percentEl.textContent = percent + '%';

        if (rawProgress < 1) {
            requestAnimationFrame(updateProgress);
        }
    }

    // Start progress after initial animations
    setTimeout(() => {
        requestAnimationFrame(updateProgress);
    }, 2600);

    // ── Exit Animation ──
    const hide = () => {
        const preloader = DOM.preloader;
        if (!preloader) return;
        preloader.classList.add('loaded');
        // Remove from DOM after transition
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 1500);
    };

    window.addEventListener('load', () => setTimeout(hide, 4500));
    setTimeout(hide, 6000); // Safety fallback
}

function initDate() {
    const el = document.getElementById('headerDatetime');
    if (!el) return;
    const $day = document.getElementById('hdtDay');
    const $monthYear = document.getElementById('hdtMonthYear');
    const $time = document.getElementById('hdtTime');
    const $weekday = document.getElementById('hdtWeekday');
    const $seconds = document.getElementById('hdtSeconds');
    const $ring = document.getElementById('hdtRingFill');
    const circumference = 2 * Math.PI * 15.5;
    if ($ring) {
        $ring.style.strokeDasharray = circumference;
        $ring.style.strokeDashoffset = circumference;
    }
    let prevSec = -1;

    function update() {
        const locale = LOCALE_BY_LANG[state.currentLanguage] || 'en-US';
        const now = new Date();
        const fmt = (opts) => new Intl.DateTimeFormat(locale, { timeZone: 'Asia/Baku', ...opts }).format(now);

        // Day number
        if ($day) $day.textContent = fmt({ day: '2-digit' });

        // Month + Year
        if ($monthYear) $monthYear.textContent = fmt({ month: 'short', year: 'numeric' });

        // Time HH:MM
        if ($time) $time.textContent = fmt({ hour: '2-digit', minute: '2-digit', hour12: false });

        // Weekday
        if ($weekday) $weekday.textContent = fmt({ weekday: 'long' });

        // Seconds ring
        const sec = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', second: '2-digit' }).format(now));
        if ($seconds) $seconds.textContent = sec < 10 ? `0${sec}` : sec;
        if ($ring) {
            const offset = circumference - (sec / 60) * circumference;
            $ring.style.strokeDashoffset = offset;
        }
        // Tick animation on second change
        if (sec !== prevSec) {
            prevSec = sec;
            if ($seconds) {
                $seconds.classList.remove('hdt-tick');
                requestAnimationFrame(() => $seconds.classList.add('hdt-tick'));
            }
        }
    }

    update();
    if (state.headerDateTimer) clearInterval(state.headerDateTimer);
    state.headerDateTimer = setInterval(update, 1000);
}

function initLanguageSelector() {
    if (!DOM.langSelector || !DOM.langSelectorBtn) {
        applyTranslations();
        return;
    }

    const options = DOM.langSelector.querySelectorAll('.lang-option');
    const dropdown = DOM.langDropdown;

    const updateActive = () => {
        options.forEach(opt => {
            const isActive = opt.dataset.lang === state.currentLanguage;
            opt.classList.toggle('active', isActive);
        });
        if (DOM.langCurrentCode) DOM.langCurrentCode.textContent = state.currentLanguage.toUpperCase();
    };

    // Magnetic hover effect on button
    DOM.langSelectorBtn.addEventListener('mousemove', (e) => {
        const rect = DOM.langSelectorBtn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
        DOM.langSelectorBtn.style.transform = `translateY(-2px) perspective(600px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });

    DOM.langSelectorBtn.addEventListener('mouseleave', () => {
        DOM.langSelectorBtn.style.transform = '';
    });

    // Toggle dropdown with entrance animation
    DOM.langSelectorBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpening = !DOM.langSelector.classList.contains('open');
        DOM.langSelector.classList.toggle('open');
        
        if (isOpening) {
            // Reset option animations for re-entrance
            options.forEach(opt => {
                opt.style.transitionDelay = '';
            });
        }
    });

    if (dropdown) {
        dropdown.addEventListener('click', (e) => e.stopPropagation());
    }

    // Option click with ripple effect
    options.forEach(opt => {
        // Hover tilt
        opt.addEventListener('mousemove', (e) => {
            const rect = opt.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
            opt.style.transform = `translateX(4px) perspective(800px) rotateX(${-y * 0.5}deg) rotateY(${x * 0.3}deg)`;
        });

        opt.addEventListener('mouseleave', () => {
            opt.style.transform = '';
        });

        opt.addEventListener('click', (e) => {
            const lang = opt.dataset.lang;

            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(196,30,58,0.2), transparent 70%);
                width: 200px; height: 200px;
                left: ${e.offsetX - 100}px;
                top: ${e.offsetY - 100}px;
                transform: scale(0);
                animation: langRippleAnim 0.6s ease-out forwards;
                pointer-events: none;
                z-index: 0;
            `;
            opt.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);

            if (!lang || lang === state.currentLanguage) {
                DOM.langSelector.classList.remove('open');
                return;
            }

            state.currentLanguage = lang;
            localStorage.setItem('aghdamLang', lang);
            updateActive();
            applyTranslations();

            // Close with a slight delay for visual feedback
            setTimeout(() => {
                DOM.langSelector.classList.remove('open');
            }, 200);

            const langName = opt.querySelector('.lang-option-native')?.textContent || lang.toUpperCase();
            toast(t('langChanged', { name: langName }), 'success');
        });
    });

    document.addEventListener('click', (e) => {
        if (!DOM.langSelector.contains(e.target)) DOM.langSelector.classList.remove('open');
    });

    // Add ripple animation keyframes dynamically
    if (!document.querySelector('#langRippleStyle')) {
        const style = document.createElement('style');
        style.id = 'langRippleStyle';
        style.textContent = `
            @keyframes langRippleAnim {
                to { transform: scale(2); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    updateActive();
    applyTranslations();
}

function initTheme() {
    if (state.isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (DOM.themeToggle) DOM.themeToggle.querySelector('i').className = 'fas fa-sun';
    }
}

function initThemeToggle() {
    DOM.themeToggle.addEventListener('click', () => {
        state.isDark = !state.isDark;
        document.documentElement.setAttribute('data-theme', state.isDark ? 'dark' : '');
        DOM.themeToggle.querySelector('i').className = state.isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('aghdamTheme', state.isDark ? 'dark' : 'light');
        toast(state.isDark ? t('darkModeOn') : t('lightModeOn'));
    });
}

function initCursor() {
    if (window.innerWidth <= 768) return;
    let mx = 0, my = 0, dx = 0, dy = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function loop() {
        dx += (mx - dx) * 0.35; dy += (my - dy) * 0.35;
        DOM.cursorDot.style.left = dx + 'px'; DOM.cursorDot.style.top = dy + 'px';
        rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
        DOM.cursorRing.style.left = rx + 'px'; DOM.cursorRing.style.top = ry + 'px';
        requestAnimationFrame(loop);
    })();
    const sel = 'a,button,.news-card,.hero-main,.hero-side-card,.editor-card,.trending-item,.search-tag,input,select';
    document.addEventListener('mouseover', e => { if (e.target.closest(sel)) document.body.classList.add('cursor-hover'); });
    document.addEventListener('mouseout', e => { if (e.target.closest(sel)) document.body.classList.remove('cursor-hover'); });
}

function initScroll() {
    window.addEventListener('scroll', () => {
        const st = window.scrollY;
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        if (DOM.scrollProgress) DOM.scrollProgress.style.width = (dh > 0 ? (st / dh * 100) : 0) + '%';

        if (st > 200) {
            DOM.header.classList.add('scrolled');
            if (st > state.lastScrollY && st > 400) DOM.header.classList.add('hidden');
            else DOM.header.classList.remove('hidden');
        } else {
            DOM.header.classList.remove('scrolled', 'hidden');
        }
        state.lastScrollY = st;
        DOM.backToTop.classList.toggle('visible', st > 600);
    }, { passive: true });
}

/* ── Lazy Image Fade-In ── */
function initLazyImages() {
    document.addEventListener('load', e => {
        if (e.target.tagName === 'IMG') e.target.classList.add('loaded');
    }, true);
    document.querySelectorAll('img').forEach(img => {
        if (img.complete) img.classList.add('loaded');
    });
}

/* ── Section Reveal on Scroll ── */
function initSectionReveal() {
    const els = document.querySelectorAll('.news-grid, .extra-news-grid, .hero-grid, .editor-picks, .trending-sidebar, .stats-bar');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-reveal', 'revealed');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => {
        el.classList.add('section-reveal');
        obs.observe(el);
    });
}

function initHeader() {
    DOM.heroMain.addEventListener('mousemove', e => {
        const r = DOM.heroMain.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        DOM.heroMain.style.transform = `perspective(1000px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
    });
    DOM.heroMain.addEventListener('mouseleave', () => { DOM.heroMain.style.transform = ''; });
}

function initMobileMenu() {
    DOM.menuToggle.addEventListener('click', () => {
        DOM.menuToggle.classList.toggle('active');
        DOM.mobileMenu.classList.toggle('active');
    });
    DOM.mobileMenuClose.addEventListener('click', () => {
        DOM.menuToggle.classList.remove('active');
        DOM.mobileMenu.classList.remove('active');
    });
}

function initSearch() {
    DOM.searchToggle.addEventListener('click', () => {
        DOM.searchOverlay.classList.add('active');
        setTimeout(() => DOM.searchInput.focus(), 300);
    });
    DOM.searchClose.addEventListener('click', () => DOM.searchOverlay.classList.remove('active'));

    $$('.search-tag').forEach(t => t.addEventListener('click', () => {
        DOM.searchInput.value = t.dataset.query;
        doSearch(t.dataset.query);
    }));

    let debounce;
    DOM.searchInput.addEventListener('input', e => {
        clearTimeout(debounce);
        debounce = setTimeout(() => { if (e.target.value.length > 2) doSearch(e.target.value); }, 400);
    });
    DOM.searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target.value) doSearch(e.target.value);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            DOM.searchOverlay.classList.remove('active');
            closeModal();
            DOM.subscribeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            DOM.searchOverlay.classList.add('active');
            setTimeout(() => DOM.searchInput.focus(), 300);
        }
    });
}

async function doSearch(query) {
    DOM.searchResults.innerHTML = `<div style="text-align:center;color:rgba(255,255,255,0.5);padding:20px"><i class="fas fa-spinner fa-spin"></i> ${t('searching')}</div>`;
    const q = query.toLowerCase().trim();
    if (!q) { DOM.searchResults.innerHTML = ''; return; }

    // 1) Search in already-loaded articles + fallback data
    const localPool = [
        ...state.articles,
        ..._engine.cache,
        ...Object.values(FALLBACK_NEWS).flat()
    ];
    // Deduplicate by title
    const seenTitles = new Set();
    const uniquePool = localPool.filter(a => {
        const key = (a.title || '').substring(0, 60).toLowerCase();
        if (seenTitles.has(key)) return false;
        seenTitles.add(key);
        return true;
    });
    const localResults = uniquePool.filter(a =>
        (a.title || '').toLowerCase().includes(q) ||
        (a.description || '').toLowerCase().includes(q) ||
        (a.content || '').toLowerCase().includes(q) ||
        (a.source?.name || '').toLowerCase().includes(q)
    );

    // 2) Search via multiple APIs in parallel
    const searchPromises = [];

    // Reddit search — always available (free)
    searchPromises.push(fetchFromRedditSearch(query).catch(() => []));

    // GNews search — if key available
    if (CONFIG.GNEWS_KEY) {
        searchPromises.push(_gnewsSearch('GNews-Search-Q', state.currentCategory, query, 'en').catch(() => []));
        searchPromises.push(_gnewsSearch('GNews-Search-Q-TR', state.currentCategory, query, 'tr').catch(() => []));
    }

    // NewsData search — if key available
    if (CONFIG.NEWSDATA_KEY) {
        searchPromises.push((async () => {
            try {
                const encodedQ = encodeURIComponent(query);
                const url = `${CONFIG.NEWSDATA_URL}/latest?apikey=${CONFIG.NEWSDATA_KEY}&q=${encodedQ}&language=az,tr,en`;
                const data = await safeFetch(url, 'NewsData-Search', 10000);
                if (data?.results && data.results.length > 0) {
                    return data.results.map(raw => normalizeArticle({
                        title: raw.title,
                        description: raw.description,
                        content: raw.content,
                        author: raw.creator?.[0] || raw.source_id,
                        source: { name: raw.source_name || raw.source_id || 'NewsData' },
                        publishedAt: raw.pubDate,
                        url: raw.link,
                        urlToImage: raw.image_url,
                    }, 'NewsData', state.currentCategory));
                }
                return [];
            } catch (err) { console.warn('NewsData search error:', err); return []; }
        })());
    }

    const searchResults = await Promise.allSettled(searchPromises);
    let apiResults = [];
    searchResults.forEach(r => {
        if (r.status === 'fulfilled' && r.value?.length > 0) apiResults.push(...r.value);
    });

    // 3) Merge: API results first, then local, dedup by title
    const mergedTitles = new Set();
    const allResults = [];
    for (const a of [...apiResults, ...localResults]) {
        const key = (a.title || '').substring(0, 60).toLowerCase();
        if (!key || mergedTitles.has(key)) continue;
        mergedTitles.add(key);
        allResults.push(a);
    }
    const results = allResults.slice(0, 30);

    // 4) Render results
    if (results.length) {
        const countEl = document.getElementById('searchResultsCount');
        if (countEl) countEl.textContent = t('resultsFound', { count: results.length });
        DOM.searchResults.innerHTML = results.map((a, i) => `
            <div class="search-result-item" data-si="${i}">
                <img class="search-result-img" src="${a.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="">
                <div class="search-result-info"><h4>${esc(a.title)}</h4><p>${a.source?.name || ''} · ${timeAgo(a.publishedAt)}</p></div>
            </div>`).join('');
        DOM.searchResults.querySelectorAll('.search-result-item').forEach((el, i) => {
            el.addEventListener('click', () => { openModal(results[i]); DOM.searchOverlay.classList.remove('active'); });
        });
    } else {
        const countEl = document.getElementById('searchResultsCount');
        if (countEl) countEl.textContent = t('resultsFound', { count: 0 });
        DOM.searchResults.innerHTML = `<div style="text-align:center;color:rgba(255,255,255,0.5);padding:20px">${t('noResultsFound')}</div>`;
    }
}

function initCategories() {
    const indicator = document.getElementById('catIndicator');

    /* ── Sliding indicator positioning ── */
    function moveCatIndicator(activeBtn, instant) {
        if (!indicator || !activeBtn) return;
        const inner = activeBtn.closest('.category-nav-inner');
        if (!inner) return;
        const innerRect = inner.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();
        const left = btnRect.left - innerRect.left;
        indicator.style.transition = instant ? 'none' : '';
        indicator.style.left = left + 'px';
        indicator.style.width = btnRect.width + 'px';
        if (!indicator.classList.contains('ready')) {
            requestAnimationFrame(() => indicator.classList.add('ready'));
        }
    }

    /* ── Click ripple effect ── */
    function triggerRipple(btn) {
        const pulse = btn.querySelector('.cat-pulse');
        if (!pulse) return;
        pulse.classList.remove('ripple');
        void pulse.offsetWidth;          // reflow
        pulse.classList.add('ripple');
        pulse.addEventListener('animationend', () => pulse.classList.remove('ripple'), { once: true });
    }

    /* Initial position (after layout settles) */
    requestAnimationFrame(() => {
        const active = document.querySelector('.category-btn.active');
        if (active) moveCatIndicator(active, true);
    });

    /* Recalculate on resize / font load */
    let catResizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(catResizeTimer);
        catResizeTimer = setTimeout(() => {
            const active = document.querySelector('.category-btn.active');
            if (active) moveCatIndicator(active, true);
        }, 100);
    });

    DOM.categoryBtns.forEach(btn => btn.addEventListener('click', () => {
        DOM.categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        moveCatIndicator(btn);
        triggerRipple(btn);
        state.currentCategory = btn.dataset.category;
        state.currentPage = 1;
        // Clear cache for fresh category-specific results
        resetEngineCache();
        state.articles = [];
        state.filteredArticles = [];
        state.paginationPage = 1;
        // Re-enable Load More button (may have been disabled from exhaustion)
        if (DOM.loadMoreBtn) {
            DOM.loadMoreBtn.disabled = false;
            DOM.loadMoreBtn.style.opacity = '';
            const btnText = DOM.loadMoreBtn.querySelector('.lm-btn-text');
            if (btnText) btnText.textContent = t('loadMoreBtn');
        }
        loadNews();
        updateCategoryTitle();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }));

    DOM.mobileNavLinks.forEach(link => link.addEventListener('click', e => {
        e.preventDefault();
        DOM.mobileNavLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        state.currentCategory = link.dataset.category;
        state.currentPage = 1;
        // Clear cache for fresh category-specific results
        resetEngineCache();
        state.articles = [];
        state.filteredArticles = [];
        state.paginationPage = 1;
        // Re-enable Load More button
        if (DOM.loadMoreBtn) {
            DOM.loadMoreBtn.disabled = false;
            DOM.loadMoreBtn.style.opacity = '';
            const btnText = DOM.loadMoreBtn.querySelector('.lm-btn-text');
            if (btnText) btnText.textContent = t('loadMoreBtn');
        }
        DOM.categoryBtns.forEach(b => {
            b.classList.toggle('active', b.dataset.category === state.currentCategory);
            if (b.dataset.category === state.currentCategory) moveCatIndicator(b);
        });
        DOM.menuToggle.classList.remove('active');
        DOM.mobileMenu.classList.remove('active');
        loadNews();
        updateCategoryTitle();
    }));
}

function updateCategoryTitle() {
    const map = {
        general: t('categoryTitle_general'),
        business: t('categoryTitle_business'),
        technology: t('categoryTitle_technology'),
        science: t('categoryTitle_science'),
        sports: t('categoryTitle_sports'),
        entertainment: t('categoryTitle_entertainment'),
        health: t('categoryTitle_health')
    };
    const title = map[state.currentCategory] || t('latestStories');
    DOM.sectionTitle.innerHTML = `<span class="section-title-accent"></span><span data-i18n="latestStories">${title}</span>`;
}

function initViewToggle() {
    DOM.viewBtns.forEach(btn => btn.addEventListener('click', () => {
        DOM.viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentView = btn.dataset.view;
        DOM.newsGrid.classList.toggle('list-view', state.currentView === 'list');
    }));
}

function initSort() {
    if (!DOM.fbSortBtn || !DOM.fbSortDropdown) return;
    const wrap = DOM.fbSortBtn.closest('.fb-sort-wrap');

    // Toggle dropdown
    DOM.fbSortBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        wrap.classList.toggle('open');
    });

    // Option click
    DOM.fbSortDropdown.querySelectorAll('.fb-sort-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const val = opt.dataset.value;
            state.sortBy = val;
            state.paginationPage = 1;
            // Update active state
            DOM.fbSortDropdown.querySelectorAll('.fb-sort-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            // Update label text
            const labelEl = opt.querySelector('.fb-sort-option-text');
            if (DOM.fbSortLabel && labelEl) DOM.fbSortLabel.textContent = labelEl.textContent;
            // Close with micro delay for visual feedback
            setTimeout(() => wrap.classList.remove('open'), 150);
            applyFiltersAndSort();
        });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) wrap.classList.remove('open');
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') wrap.classList.remove('open');
    });

    // Keep old sortSelect in sync if it exists
    if (DOM.sortSelect) {
        DOM.sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            state.paginationPage = 1;
            applyFiltersAndSort();
        });
    }
}

function initModals() {
    DOM.modalClose.addEventListener('click', closeModal);
    DOM.modalBackdrop.addEventListener('click', closeModal);
    if (DOM.detailsBackBtn) DOM.detailsBackBtn.addEventListener('click', closeModal);
    DOM.subscribeBtn.addEventListener('click', () => DOM.subscribeModal.classList.add('active'));
    DOM.subscribeClose.addEventListener('click', () => DOM.subscribeModal.classList.remove('active'));
    DOM.subscribeBackdrop.addEventListener('click', () => DOM.subscribeModal.classList.remove('active'));
}

function initForms() {
    DOM.newsletterForm.addEventListener('submit', e => {
        e.preventDefault();
        toast(t('toastSubscribed'), 'success');
        DOM.newsletterForm.reset();
    });
    DOM.subscribeForm.addEventListener('submit', e => {
        e.preventDefault();
        toast(t('toastWelcome'), 'success');
        DOM.subscribeForm.reset();
        DOM.subscribeModal.classList.remove('active');
    });
    // Load More is handled by initInfiniteScroll
}

function initBackToTop() {
    DOM.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initStats() {
    const targets = { statReaders: 127843, statArticles: 2847, statCountries: 195, statSources: 840 };
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                Object.entries(targets).forEach(([id, val]) => countUp(document.getElementById(id), val, 2000));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    const el = document.querySelector('.stats-banner');
    if (el) observer.observe(el);
}

function countUp(el, target, duration) {
    if (!el) return;
    const start = performance.now();
    function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

/* ═══════════════════════════════════════════
   SECTION 9: BOOKMARKS & NOTIFICATIONS
   ═══════════════════════════════════════════ */
function toggleBookmark(btn, article) {
    const idx = state.bookmarks.findIndex(b => b.title === article.title);
    if (idx > -1) {
        state.bookmarks.splice(idx, 1);
        btn.classList.remove('saved');
        btn.querySelector('i').className = 'far fa-bookmark';
        toast(t('toastBookmarkRemoved'));
    } else {
        state.bookmarks.push({ title: article.title, url: article.url, image: article.urlToImage || '', source: article.source?.name || '', savedAt: Date.now() });
        btn.classList.add('saved');
        btn.querySelector('i').className = 'fas fa-bookmark';
        toast(t('toastBookmarkAdded'), 'success');
    }
    localStorage.setItem('aghdamBookmarks', JSON.stringify(state.bookmarks));
    renderBookmarkPanel();
}

function initBookmarkPanel() {
    const wrap = document.getElementById('bookmarkWrap');
    const toggle = document.getElementById('bookmarkToggle');
    const panel = document.getElementById('bookmarkPanel');
    const clearBtn = document.getElementById('bpClearAll');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        // Close notif panel if open
        document.getElementById('notifPanel')?.classList.remove('open');
        document.getElementById('notifWrap')?.classList.remove('open');
        panel.classList.toggle('open');
        wrap.classList.toggle('open');
        if (panel.classList.contains('open')) renderBookmarkPanel();
    });

    clearBtn?.addEventListener('click', () => {
        state.bookmarks = [];
        localStorage.setItem('aghdamBookmarks', JSON.stringify(state.bookmarks));
        renderBookmarkPanel();
        // Also update card bookmark buttons
        document.querySelectorAll('.news-card-bookmark.saved').forEach(b => {
            b.classList.remove('saved');
            b.querySelector('i').className = 'far fa-bookmark';
        });
        toast(t('toastBookmarkRemoved'));
    });

    document.addEventListener('click', (e) => {
        if (wrap && !wrap.contains(e.target)) {
            panel.classList.remove('open');
            wrap.classList.remove('open');
        }
    });

    renderBookmarkPanel();
}

function renderBookmarkPanel() {
    const list = document.getElementById('bpList');
    const badge = document.getElementById('bookmarkBadge');
    const count = document.getElementById('bpCount');
    const empty = document.getElementById('bpEmpty');
    const toggle = document.getElementById('bookmarkToggle');
    if (!list) return;

    const items = state.bookmarks;
    if (badge) {
        badge.textContent = items.length;
        badge.classList.toggle('has-items', items.length > 0);
    }
    if (count) count.textContent = items.length;
    if (toggle) toggle.querySelector('i').className = items.length > 0 ? 'fas fa-bookmark' : 'far fa-bookmark';

    // Clear existing items (keep empty state)
    list.querySelectorAll('.bp-item').forEach(el => el.remove());

    if (items.length === 0) {
        if (empty) empty.style.display = '';
        return;
    }
    if (empty) empty.style.display = 'none';

    items.slice().reverse().forEach((bm, i) => {
        const item = document.createElement('div');
        item.className = 'bp-item';
        item.style.animationDelay = `${i * 0.05}s`;
        const timeLabel = bm.savedAt ? _bpTimeAgo(bm.savedAt) : '';
        item.innerHTML = `
            <div class="bp-item-img" style="background-image:url('${bm.image || CONFIG.FALLBACK_IMG}')"></div>
            <div class="bp-item-info">
                <span class="bp-item-title">${esc(bm.title)}</span>
                <span class="bp-item-meta">${esc(bm.source)}${timeLabel ? ' · ' + timeLabel : ''}</span>
            </div>
            <button class="bp-item-remove" title="${t('bpRemove')}"><i class="fas fa-times"></i></button>
        `;
        item.querySelector('.bp-item-info').addEventListener('click', () => {
            if (bm.url) window.open(bm.url, '_blank');
        });
        item.querySelector('.bp-item-remove').addEventListener('click', (e) => {
            e.stopPropagation();
            item.classList.add('bp-removing');
            setTimeout(() => {
                const idx = state.bookmarks.findIndex(b => b.title === bm.title);
                if (idx > -1) state.bookmarks.splice(idx, 1);
                localStorage.setItem('aghdamBookmarks', JSON.stringify(state.bookmarks));
                renderBookmarkPanel();
                // Update card buttons
                document.querySelectorAll('.news-card-bookmark').forEach(btn => {
                    const card = btn.closest('.news-card');
                    if (card) {
                        const title = card.querySelector('.news-card-title')?.textContent;
                        if (title === bm.title) {
                            btn.classList.remove('saved');
                            btn.querySelector('i').className = 'far fa-bookmark';
                        }
                    }
                });
            }, 300);
        });
        list.appendChild(item);
    });
}

function _bpTimeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return t('npJustNow');
    if (diff < 3600) return t('npMinAgo', { m: Math.floor(diff / 60) });
    if (diff < 86400) return t('hoursAgo', { count: Math.floor(diff / 3600) });
    return t('daysAgo', { count: Math.floor(diff / 86400) });
}

/* ── Notification System ── */
function initNotificationPanel() {
    const wrap = document.getElementById('notifWrap');
    const toggle = document.getElementById('notifToggle');
    const panel = document.getElementById('notifPanel');
    const markRead = document.getElementById('npMarkRead');
    if (!toggle || !panel) return;

    // Init notifications state
    if (!state.notifications) {
        state.notifications = JSON.parse(localStorage.getItem('aghdamNotifs') || '[]');
    }

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        // Close bookmark panel if open
        document.getElementById('bookmarkPanel')?.classList.remove('open');
        document.getElementById('bookmarkWrap')?.classList.remove('open');
        panel.classList.toggle('open');
        wrap.classList.toggle('open');
        if (panel.classList.contains('open')) renderNotifPanel();
    });

    markRead?.addEventListener('click', () => {
        state.notifications.forEach(n => n.read = true);
        localStorage.setItem('aghdamNotifs', JSON.stringify(state.notifications));
        renderNotifPanel();
    });

    // Tab filtering
    panel.querySelectorAll('.np-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            panel.querySelectorAll('.np-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderNotifPanel(tab.dataset.filter);
        });
    });

    document.addEventListener('click', (e) => {
        if (wrap && !wrap.contains(e.target)) {
            panel.classList.remove('open');
            wrap.classList.remove('open');
        }
    });

    // Generate initial notifications from breaking news / loaded articles
    if (state.notifications.length === 0) {
        _generateInitialNotifs();
    }
    renderNotifPanel();

    // Periodically add new notifications (simulate real-time)
    setInterval(() => {
        if (state.articles.length > 0) {
            const randomArticle = state.articles[Math.floor(Math.random() * state.articles.length)];
            const types = ['breaking', 'update', 'update'];
            const type = types[Math.floor(Math.random() * types.length)];
            const icons = { breaking: 'fas fa-bolt', update: 'fas fa-newspaper' };
            addNotification({
                type,
                icon: icons[type],
                title: randomArticle.title,
                source: randomArticle.source?.name || '',
                image: randomArticle.urlToImage || '',
                url: randomArticle.url || '',
                time: Date.now(),
                read: false
            });
        }
    }, 45000); // Every 45 seconds
}

function _generateInitialNotifs() {
    const breakingData = [
        { type: 'breaking', icon: 'fas fa-bolt', title: 'The Aghdam Times — Real-time xəbər sistemi aktivdir', source: 'System', time: Date.now() - 120000, read: false },
        { type: 'update', icon: 'fas fa-newspaper', title: 'Yeni məqalələr yükləndi. Ən son xəbərləri izləyin!', source: 'Editor', time: Date.now() - 300000, read: false },
        { type: 'breaking', icon: 'fas fa-bolt', title: 'Abunəlik planlarımız yeniləndi — indi daha sərfəli!', source: 'The Aghdam Times', time: Date.now() - 600000, read: true },
    ];
    state.notifications = breakingData;
    localStorage.setItem('aghdamNotifs', JSON.stringify(state.notifications));
}

function addNotification(notif) {
    state.notifications.unshift(notif);
    if (state.notifications.length > 50) state.notifications.pop();
    localStorage.setItem('aghdamNotifs', JSON.stringify(state.notifications));
    renderNotifPanel();
    // Ping animation
    const ping = document.querySelector('.notif-ping');
    if (ping) {
        ping.classList.remove('active');
        requestAnimationFrame(() => ping.classList.add('active'));
    }
}

function renderNotifPanel(filter = 'all') {
    const list = document.getElementById('npList');
    const badge = document.getElementById('notifBadge');
    const countEl = document.getElementById('npCount');
    if (!list) return;

    const notifs = state.notifications || [];
    const unread = notifs.filter(n => !n.read).length;
    if (badge) {
        badge.textContent = unread;
        badge.classList.toggle('has-items', unread > 0);
    }
    if (countEl) countEl.textContent = notifs.length;

    const filtered = filter === 'all' ? notifs : notifs.filter(n => n.type === filter);
    list.innerHTML = '';

    if (filtered.length === 0) {
        list.innerHTML = `<div class="np-empty"><i class="far fa-bell-slash"></i><p>${t('npEmpty')}</p></div>`;
        return;
    }

    filtered.forEach((n, i) => {
        const item = document.createElement('div');
        item.className = `np-item ${n.read ? '' : 'unread'} np-type-${n.type}`;
        item.style.animationDelay = `${i * 0.04}s`;
        const ago = _bpTimeAgo(n.time);
        item.innerHTML = `
            <div class="np-item-icon"><i class="${n.icon || 'fas fa-bell'}"></i></div>
            <div class="np-item-content">
                <p class="np-item-title">${esc(n.title)}</p>
                <span class="np-item-meta">${esc(n.source)} · ${ago}</span>
            </div>
            ${!n.read ? `<span class="np-new-badge">${t('npNew')}</span>` : ''}
        `;
        item.addEventListener('click', () => {
            n.read = true;
            localStorage.setItem('aghdamNotifs', JSON.stringify(state.notifications));
            renderNotifPanel(filter);
            if (n.url) window.open(n.url, '_blank');
        });
        list.appendChild(item);
    });
}

/* ═══════════════════════════════════════════
   SECTION 10: UTILITIES
   ═══════════════════════════════════════════ */
function timeAgo(dateStr) {
    if (!dateStr) return '';
    const s = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (s < 60) return t('justNow');
    if (s < 3600) return t('minutesAgo', { count: Math.floor(s / 60) });
    if (s < 86400) return t('hoursAgo', { count: Math.floor(s / 3600) });
    if (s < 604800) return t('daysAgo', { count: Math.floor(s / 86400) });
    const locale = LOCALE_BY_LANG[state.currentLanguage] || 'en-US';
    return new Date(dateStr).toLocaleDateString(locale, { month: 'short', day: 'numeric' });
}

function esc(str) {
    if (!str) return '';
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
}

function raf(fn) { requestAnimationFrame(fn); }

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.random() * (i + 1) | 0;
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function toast(message, type = 'info') {
    // Prevent duplicate toasts — skip if same message already visible
    const existing = DOM.toastContainer.querySelectorAll('.toast');
    for (const el of existing) {
        if (el.textContent === message && !el.classList.contains('removing')) return;
    }
    // Limit max visible toasts to 3
    const visible = DOM.toastContainer.querySelectorAll('.toast:not(.removing)');
    if (visible.length >= 3) visible[0].classList.add('removing');
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = message;
    DOM.toastContainer.appendChild(t);
    setTimeout(() => { t.classList.add('removing'); setTimeout(() => t.remove(), 400); }, 3000);
}

/* ═══════════════════════════════════════════
   SECTION 11: (Country selector removed)
   ═══════════════════════════════════════════ */

/* ═══════════════════════════════════════════
   SECTION 12: (Baku clock merged into header date)
   ═══════════════════════════════════════════ */

/* ═══════════════════════════════════════════
   SECTION 13: WEATHER DASHBOARD — ULTRA PREMIUM
   ═══════════════════════════════════════════ */
function initWeatherWidget() {
    // ═══ OpenWeatherMap API key ═══
    const WX_KEY = '4d8fb5b93d4af21d66a2948710284366';

    // ═══ OpenWeatherMap language map ═══
    const wxLangMap = { az: 'az', tr: 'tr', ru: 'ru', en: 'en' };
    function wxLang() { return wxLangMap[state.currentLanguage] || 'en'; }

    // ═══ Cities database (multi-language names) ═══
    const wxCityNames = {
        az: { az: 'Bakı', tr: 'Bakü', ru: 'Баку', en: 'Baku' },
        tr: { az: 'İstanbul', tr: 'İstanbul', ru: 'Стамбул', en: 'Istanbul' },
        us: { az: 'Vaşinqton', tr: 'Washington', ru: 'Вашингтон', en: 'Washington' },
        gb: { az: 'London', tr: 'Londra', ru: 'Лондон', en: 'London' },
        de: { az: 'Berlin', tr: 'Berlin', ru: 'Берлин', en: 'Berlin' },
        fr: { az: 'Paris', tr: 'Paris', ru: 'Париж', en: 'Paris' },
        ru: { az: 'Moskva', tr: 'Moskova', ru: 'Москва', en: 'Moscow' },
        cn: { az: 'Pekin', tr: 'Pekin', ru: 'Пекин', en: 'Beijing' },
        jp: { az: 'Tokio', tr: 'Tokyo', ru: 'Токио', en: 'Tokyo' },
        kr: { az: 'Seul', tr: 'Seul', ru: 'Сеул', en: 'Seoul' },
        in: { az: 'Dehli', tr: 'Delhi', ru: 'Дели', en: 'Delhi' },
        br: { az: 'Braziliya', tr: 'Brezilya', ru: 'Бразилиа', en: 'Brasilia' },
        it: { az: 'Roma', tr: 'Roma', ru: 'Рим', en: 'Rome' },
        es: { az: 'Madrid', tr: 'Madrid', ru: 'Мадрид', en: 'Madrid' },
        ca: { az: 'Ottava', tr: 'Ottawa', ru: 'Оттава', en: 'Ottawa' },
        au: { az: 'Kanberra', tr: 'Kanberra', ru: 'Канберра', en: 'Canberra' },
        sa: { az: 'Riyad', tr: 'Riyad', ru: 'Эр-Рияд', en: 'Riyadh' },
        ae: { az: 'Abu-Dabi', tr: 'Abu Dabi', ru: 'Абу-Даби', en: 'Abu Dhabi' },
        ge: { az: 'Tbilisi', tr: 'Tiflis', ru: 'Тбилиси', en: 'Tbilisi' },
        ua: { az: 'Kiyev', tr: 'Kiev', ru: 'Киев', en: 'Kyiv' },
        eg: { az: 'Qahirə', tr: 'Kahire', ru: 'Каир', en: 'Cairo' },
        ir: { az: 'Tehran', tr: 'Tahran', ru: 'Тегеран', en: 'Tehran' },
        pk: { az: 'İslamabad', tr: 'İslamabad', ru: 'Исламабад', en: 'Islamabad' },
        mx: { az: 'Mexiko', tr: 'Meksika', ru: 'Мехико', en: 'Mexico City' },
        ar: { az: 'Buenos Ayres', tr: 'Buenos Aires', ru: 'Буэнос-Айрес', en: 'Buenos Aires' }
    };
    const wxCities = {};
    Object.keys(wxCityNames).forEach(code => {
        const names = wxCityNames[code];
        wxCities[code] = { city: names[state.currentLanguage] || names.en, lat: 0, lon: 0 };
    });
    // Coordinates
    const wxCoords = {
        az:[40.41,49.87], tr:[41.01,28.98], us:[38.90,-77.04], gb:[51.51,-0.13],
        de:[52.52,13.41], fr:[48.86,2.35], ru:[55.76,37.62], cn:[39.90,116.40],
        jp:[35.69,139.69], kr:[37.57,126.98], in:[28.61,77.21], br:[-15.79,-47.88],
        it:[41.90,12.50], es:[40.42,-3.70], ca:[45.42,-75.70], au:[-35.28,149.13],
        sa:[24.69,46.72], ae:[24.45,54.65], ge:[41.69,44.80], ua:[50.45,30.52],
        eg:[30.04,31.24], ir:[35.69,51.39], pk:[33.69,73.04], mx:[19.43,-99.13],
        ar:[-34.60,-58.38]
    };
    Object.keys(wxCoords).forEach(code => {
        if (wxCities[code]) {
            wxCities[code].lat = wxCoords[code][0];
            wxCities[code].lon = wxCoords[code][1];
        }
    });

    // ═══ State ═══
    let wxUnit = 'C';
    let wxCurrentCity = state.selectedCountryCode || 'az';
    let wxData = null;
    let wxForecastData = null;
    let wxAqiData = null;
    let wxRefreshTimer = null;

    // ═══ DOM cache ═══
    const wxEl = {
        dashboard: document.getElementById('wxDashboard'),
        inner: document.getElementById('wxInner'),
        toggleBtn: document.getElementById('wxToggleBtn'),
        toggleMini: document.getElementById('wxToggleMini'),
        toggleMiniTemp: document.getElementById('wxToggleMiniTemp'),
        toggleEmoji: document.getElementById('wxToggleEmoji'),
        toggleHum: document.getElementById('wxToggleHum'),
        toggleWind: document.getElementById('wxToggleWind'),
        toggleVis: document.getElementById('wxToggleVis'),
        stars: document.getElementById('wxStars'),
        unitToggle: document.getElementById('wxUnitToggle'),
        refresh: document.getElementById('wxRefresh'),
        citySelector: document.getElementById('wxCitySelector'),
        cityBtn: document.getElementById('wxCityBtn'),
        cityName: document.getElementById('wxCityName'),
        cityDropdown: document.getElementById('wxCityDropdown'),
        citySearch: document.getElementById('wxCitySearch'),
        cityList: document.getElementById('wxCityList'),
        hero: document.getElementById('wxHero'),
        humidityFill: document.getElementById('wxHumidityFill'),
        humidity: document.getElementById('wxHumidity'),
        windNeedle: document.getElementById('wxWindNeedle'),
        windSpeed: document.getElementById('wxWindSpeed'),
        uvMarker: document.getElementById('wxUvMarker'),
        uvVal: document.getElementById('wxUvVal'),
        uvLevel: document.getElementById('wxUvLevel'),
        pressureFill: document.getElementById('wxPressureFill'),
        pressure: document.getElementById('wxPressure'),
        visibility: document.getElementById('wxVisibility'),
        feelsLike: document.getElementById('wxFeelsLike'),
        sunDot: document.getElementById('wxSunDot'),
        sunrise: document.getElementById('wxSunrise'),
        sunset: document.getElementById('wxSunset'),
        aqiFill: document.getElementById('wxAqiFill'),
        aqiVal: document.getElementById('wxAqiVal'),
        aqiLabel: document.getElementById('wxAqiLabel'),
        hourlyScroll: document.getElementById('wxHourlyScroll'),
        weekly: document.getElementById('wxWeekly'),
        updated: document.getElementById('wxUpdated')
    };

    if (!wxEl.dashboard) return;

    // ═══ Toggle expand/collapse (guard against duplicate binding) ═══
    if (wxEl.toggleBtn && !wxEl.toggleBtn._wxBound) {
        wxEl.toggleBtn._wxBound = true;
        wxEl.toggleBtn.addEventListener('click', () => {
            const isCollapsed = wxEl.dashboard.classList.toggle('wx-collapsed');
            wxEl.toggleBtn.setAttribute('aria-expanded', !isCollapsed);
        });
    }

    // ═══ Weather icons map ═══
    const wxIconMap = {
        '01d': '☀️', '01n': '🌙',
        '02d': '⛅', '02n': '☁️',
        '03d': '☁️', '03n': '☁️',
        '04d': '☁️', '04n': '☁️',
        '09d': '🌧️', '09n': '🌧️',
        '10d': '🌦️', '10n': '🌧️',
        '11d': '⛈️', '11n': '⛈️',
        '13d': '🌨️', '13n': '🌨️',
        '50d': '🌫️', '50n': '🌫️'
    };

    // ═══ UV level labels ═══
    function getUvLabel(uv) {
        if (uv <= 2) return t('weatherUvLow');
        if (uv <= 5) return t('weatherUvMod');
        if (uv <= 7) return t('weatherUvHigh');
        if (uv <= 10) return t('weatherUvVeryHigh');
        return t('weatherUvExtreme');
    }

    // ═══ AQI labels ═══
    function getAqiLabel(aqi) {
        const labels = [t('weatherAqiGood'), t('weatherAqiFair'), t('weatherAqiMod'), t('weatherAqiPoor'), t('weatherAqiVPoor')];
        return labels[(aqi || 1) - 1] || t('weatherAqiUnknown');
    }
    function getAqiColor(aqi) {
        const colors = ['#66bb6a', '#ffee58', '#ffa726', '#ef5350', '#ab47bc'];
        return colors[(aqi || 1) - 1] || '#66bb6a';
    }

    // ═══ Temperature conversion ═══
    function toUnit(celsius) {
        if (wxUnit === 'F') return Math.round(celsius * 9 / 5 + 32);
        return Math.round(celsius);
    }
    function unitSymbol() { return wxUnit === 'F' ? '°F' : '°C'; }

    // ═══ Format time from unix ═══
    function fmtTime(unix, tz) {
        const d = new Date((unix + tz) * 1000);
        const h = d.getUTCHours().toString().padStart(2, '0');
        const m = d.getUTCMinutes().toString().padStart(2, '0');
        return `${h}:${m}`;
    }
    function fmtHour(unix, tz) {
        const d = new Date((unix + tz) * 1000);
        return d.getUTCHours().toString().padStart(2, '0') + ':00';
    }

    // ═══ Generate stars ═══
    function generateStars() {
        if (!wxEl.stars) return;
        wxEl.stars.innerHTML = '';
        for (let i = 0; i < 40; i++) {
            const star = document.createElement('div');
            star.className = 'wx-star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = (Math.random() * 3) + 's';
            star.style.width = star.style.height = (Math.random() * 2 + 1) + 'px';
            wxEl.stars.appendChild(star);
        }
    }

    // ═══ Set time-based background ═══
    function setTimePeriod(sunrise, sunset, tz) {
        const now = Math.floor(Date.now() / 1000);
        const sr = sunrise;
        const ss = sunset;
        let period = 'night';
        if (now >= sr && now < ss - 3600) period = 'day';
        else if (now >= ss - 3600 && now < ss + 1800) period = 'sunset';
        wxEl.dashboard.setAttribute('data-period', period);
        if (wxEl.stars) {
            wxEl.stars.style.opacity = period === 'night' ? '1' : '0';
        }
    }

    // ═══ Build city dropdown ═══
    function buildCityList(filter) {
        if (!wxEl.cityList) return;
        const q = (filter || '').toLowerCase();
        wxEl.cityList.innerHTML = Object.entries(wxCities)
            .filter(([, v]) => !q || v.city.toLowerCase().includes(q))
            .map(([code, v]) => `
                <div class="wx-city-item ${code === wxCurrentCity ? 'wx-city--active' : ''}" data-code="${code}">
                    <i class="fas fa-location-dot"></i>
                    ${v.city}
                </div>
            `).join('');

        wxEl.cityList.querySelectorAll('.wx-city-item').forEach(item => {
            item.addEventListener('click', () => {
                const code = item.dataset.code;
                wxCurrentCity = code;
                wxEl.cityName.textContent = wxCities[code].city;
                wxEl.citySelector.classList.remove('wx-open');
                fetchWeather();
            });
        });
    }

    // ═══ City selector events ═══
    if (wxEl.cityBtn) {
        wxEl.cityBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            wxEl.citySelector.classList.toggle('wx-open');
            if (wxEl.citySelector.classList.contains('wx-open')) {
                buildCityList();
                setTimeout(() => wxEl.citySearch && wxEl.citySearch.focus(), 100);
            }
        });
    }
    if (wxEl.citySearch) {
        wxEl.citySearch.addEventListener('input', (e) => buildCityList(e.target.value));
    }
    document.addEventListener('click', (e) => {
        if (wxEl.citySelector && !wxEl.citySelector.contains(e.target)) {
            wxEl.citySelector.classList.remove('wx-open');
        }
    });

    // ═══ Unit toggle ═══
    if (wxEl.unitToggle) {
        wxEl.unitToggle.addEventListener('click', () => {
            wxUnit = wxUnit === 'C' ? 'F' : 'C';
            const cEl = wxEl.unitToggle.querySelector('.wx-unit-c');
            const fEl = wxEl.unitToggle.querySelector('.wx-unit-f');
            if (cEl) cEl.classList.toggle('wx-unit--active', wxUnit === 'C');
            if (fEl) fEl.classList.toggle('wx-unit--active', wxUnit === 'F');
            if (wxData) renderWeather();
        });
    }

    // ═══ Refresh button ═══
    if (wxEl.refresh) {
        wxEl.refresh.addEventListener('click', () => {
            wxEl.refresh.classList.add('wx-spinning');
            fetchWeather().finally(() => {
                setTimeout(() => wxEl.refresh.classList.remove('wx-spinning'), 800);
            });
        });
    }

    // ═══ Intersection observer for entrance ═══
    const wxObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('wx-visible');
                wxObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    wxObserver.observe(wxEl.dashboard);

    // ═══ Fetch all weather data ═══
    async function fetchWeather() {
        const city = wxCities[wxCurrentCity] || wxCities.az;
        const { lat, lon } = city;

        try {
            // Parallel fetch: current weather + 5-day forecast + air quality
            const [currentRes, forecastRes, aqiRes] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=${wxLang()}&appid=${WX_KEY}`),
                fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=${wxLang()}&appid=${WX_KEY}`),
                fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${WX_KEY}`)
            ]);

            if (!currentRes.ok || !forecastRes.ok) throw new Error('API error');

            wxData = await currentRes.json();
            wxForecastData = await forecastRes.json();
            wxAqiData = aqiRes.ok ? await aqiRes.json() : null;

            renderWeather();
        } catch (err) {
            console.warn('Weather fetch failed, using fallback:', err);
            renderFallback();
        }
    }

    // ═══ Render all weather data ═══
    function renderWeather() {
        if (!wxData) return;
        const d = wxData;
        const tz = d.timezone || 0;
        const city = wxCities[wxCurrentCity] || wxCities.az;

        // Set background based on time
        setTimePeriod(d.sys.sunrise, d.sys.sunset, tz);

        // ─── Hero section ───
        const icon = wxIconMap[d.weather[0].icon] || '🌤️';
        const temp = toUnit(d.main.temp);
        const tempMin = toUnit(d.main.temp_min);
        const tempMax = toUnit(d.main.temp_max);
        const desc = d.weather[0].description;
        const us = unitSymbol();

        wxEl.hero.innerHTML = `
            <div class="wx-hero-icon">${icon}</div>
            <div class="wx-hero-temp">${temp}<sup>${us}</sup></div>
            <div class="wx-hero-city">${city.city}</div>
            <div class="wx-hero-desc">${desc}</div>
            <div class="wx-hero-minmax">
                <span class="wx-hi"><i class="fas fa-arrow-up"></i> ${tempMax}${us}</span>
                <span class="wx-lo"><i class="fas fa-arrow-down"></i> ${tempMin}${us}</span>
            </div>
        `;

        // ─── Humidity ring (SVG circle stroke-dashoffset) ───
        const hum = d.main.humidity;
        const circumference = 2 * Math.PI * 42;
        const humOffset = circumference - (hum / 100) * circumference;
        if (wxEl.humidityFill) {
            wxEl.humidityFill.style.strokeDasharray = circumference;
            setTimeout(() => { wxEl.humidityFill.style.strokeDashoffset = humOffset; }, 100);
        }
        if (wxEl.humidity) wxEl.humidity.textContent = hum + '%';

        // ─── Wind compass ───
        const windDeg = d.wind.deg || 0;
        const windSpd = (d.wind.speed * 3.6).toFixed(1);
        if (wxEl.windNeedle) {
            setTimeout(() => {
                wxEl.windNeedle.style.transform = `translate(-50%, 0) rotate(${windDeg}deg)`;
            }, 100);
        }
        if (wxEl.windSpeed) wxEl.windSpeed.textContent = windSpd + ' ' + t('weatherWindUnit');

        // ─── UV index (estimate from forecast or set 0) ───
        let uvIndex = 0;
        // Get UV from forecast data clouds/clear sky estimation
        if (d.clouds && d.clouds.all !== undefined) {
            const cloudCover = d.clouds.all;
            const solarAlt = getSolarAltitude(city.lat, city.lon);
            uvIndex = Math.max(0, Math.round((1 - cloudCover / 100) * solarAlt * 0.15));
        }
        if (wxEl.uvVal) wxEl.uvVal.textContent = uvIndex;
        if (wxEl.uvLevel) wxEl.uvLevel.textContent = getUvLabel(uvIndex);
        if (wxEl.uvMarker) {
            const uvPct = Math.min(uvIndex / 11 * 100, 100);
            setTimeout(() => { wxEl.uvMarker.style.left = uvPct + '%'; }, 200);
        }

        // ─── Pressure dial ───
        const pressure = d.main.pressure;
        if (wxEl.pressure) wxEl.pressure.textContent = pressure + ' hPa';
        if (wxEl.pressureFill) {
            // Map pressure 950-1060 to 0-200 stroke offset
            const pNorm = Math.min(Math.max((pressure - 950) / 110, 0), 1);
            const arcLen = 200;
            const pOffset = arcLen - pNorm * arcLen;
            wxEl.pressureFill.style.strokeDasharray = arcLen;
            setTimeout(() => { wxEl.pressureFill.style.strokeDashoffset = pOffset; }, 200);
        }

        // ─── Visibility ───
        const visKm = ((d.visibility || 10000) / 1000).toFixed(1);
        if (wxEl.visibility) wxEl.visibility.textContent = visKm + ' km';

        // ─── Feels like ───
        const feelsLike = toUnit(d.main.feels_like);
        if (wxEl.feelsLike) wxEl.feelsLike.textContent = feelsLike + us;

        // ─── Sunrise / Sunset ───
        if (wxEl.sunrise) wxEl.sunrise.textContent = fmtTime(d.sys.sunrise, tz);
        if (wxEl.sunset) wxEl.sunset.textContent = fmtTime(d.sys.sunset, tz);

        // ─── Sun arc position ───
        if (wxEl.sunDot) {
            const now = Math.floor(Date.now() / 1000);
            const sr = d.sys.sunrise;
            const ss = d.sys.sunset;
            let progress = 0;
            if (now >= sr && now <= ss) {
                progress = (now - sr) / (ss - sr);
            } else if (now > ss) {
                progress = 1;
            }
            // Quadratic bezier approximation on Q 100,-10
            const t2 = progress;
            const px = 10 + t2 * 180;
            const py = (1 - t2) * (1 - t2) * 100 + 2 * (1 - t2) * t2 * (-10) + t2 * t2 * 100;
            wxEl.sunDot.setAttribute('cx', px);
            wxEl.sunDot.setAttribute('cy', Math.max(5, py));
        }

        // ─── Air Quality ───
        if (wxAqiData && wxAqiData.list && wxAqiData.list.length > 0) {
            const aqi = wxAqiData.list[0].main.aqi;
            const aqiColor = getAqiColor(aqi);
            if (wxEl.aqiVal) wxEl.aqiVal.textContent = aqi;
            if (wxEl.aqiLabel) wxEl.aqiLabel.textContent = getAqiLabel(aqi);
            if (wxEl.aqiFill) {
                wxEl.aqiFill.style.background = aqiColor;
                setTimeout(() => { wxEl.aqiFill.style.width = (aqi / 5 * 100) + '%'; }, 300);
            }
        }

        // ─── Hourly forecast (from 5-day/3-hour) ───
        if (wxForecastData && wxForecastData.list && wxEl.hourlyScroll) {
            const nowUnix = Math.floor(Date.now() / 1000);
            const hourlyItems = wxForecastData.list.slice(0, 12);
            wxEl.hourlyScroll.innerHTML = hourlyItems.map((h, i) => {
                const hIcon = wxIconMap[h.weather[0].icon] || '🌤️';
                const hTemp = toUnit(h.main.temp);
                const hTime = fmtHour(h.dt, tz);
                const isNow = i === 0;
                const pop = h.pop ? Math.round(h.pop * 100) : 0;
                return `
                    <div class="wx-hour-card ${isNow ? 'wx-hour--now' : ''}">
                        <div class="wx-hour-time">${isNow ? t('weatherNow') : hTime}</div>
                        <div class="wx-hour-icon">${hIcon}</div>
                        <div class="wx-hour-temp">${hTemp}°</div>
                        ${pop > 0 ? `<div class="wx-hour-pop">💧${pop}%</div>` : ''}
                    </div>
                `;
            }).join('');
        }

        // ─── 7-day forecast (from 5-day/3-hour, group by day) ───
        if (wxForecastData && wxForecastData.list && wxEl.weekly) {
            const days = t('weatherDays') || ['Baz', 'B.e', 'Ç.a', 'Çər', 'C.a', 'Cüm', 'Şən'];
            const dailyMap = {};
            wxForecastData.list.forEach(item => {
                const date = new Date((item.dt + tz) * 1000);
                const key = date.getUTCFullYear() + '-' + (date.getUTCMonth() + 1) + '-' + date.getUTCDate();
                if (!dailyMap[key]) {
                    dailyMap[key] = { temps: [], icons: [], pops: [],
                        day: days[date.getUTCDay()],
                        date: date.getUTCDate()
                    };
                }
                dailyMap[key].temps.push(item.main.temp);
                dailyMap[key].icons.push(item.weather[0].icon);
                dailyMap[key].pops.push(item.pop || 0);
            });

            const dailyArr = Object.values(dailyMap).slice(0, 7);
            const today = new Date();
            const todayKey = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();

            wxEl.weekly.innerHTML = dailyArr.map((dd, i) => {
                const hi = toUnit(Math.max(...dd.temps));
                const lo = toUnit(Math.min(...dd.temps));
                // Most frequent icon
                const iconCounts = {};
                dd.icons.forEach(ic => { iconCounts[ic] = (iconCounts[ic] || 0) + 1; });
                const bestIcon = Object.entries(iconCounts).sort((a,b) => b[1] - a[1])[0][0];
                const dIcon = wxIconMap[bestIcon] || '🌤️';
                const pop = Math.round(Math.max(...dd.pops) * 100);
                return `
                    <div class="wx-day-card ${i === 0 ? 'wx-day--today' : ''}">
                        <div class="wx-day-name">${dd.day}</div>
                        <div class="wx-day-icon">${dIcon}</div>
                        <div class="wx-day-temps">
                            <span class="wx-day-hi">${hi}°</span>
                            <span class="wx-day-lo">${lo}°</span>
                        </div>
                        ${pop > 10 ? `<div class="wx-day-pop">💧${pop}%</div>` : ''}
                    </div>
                `;
            }).join('');
        }

        // ─── Updated timestamp ───
        if (wxEl.updated) {
            const now = new Date();
            wxEl.updated.textContent = t('weatherUpdated') + ': ' +
                now.getHours().toString().padStart(2, '0') + ':' +
                now.getMinutes().toString().padStart(2, '0');
        }

        // ─── Toggle button mini preview ───
        if (wxEl.toggleMini) {
            wxEl.toggleMini.textContent = city.city + ' • ' + desc;
        }
        if (wxEl.toggleMiniTemp) {
            wxEl.toggleMiniTemp.textContent = temp + us;
        }
        if (wxEl.toggleEmoji) {
            wxEl.toggleEmoji.textContent = icon;
        }
        // Mini stats on the toggle bar
        if (wxEl.toggleHum) wxEl.toggleHum.textContent = hum + '%';
        if (wxEl.toggleWind) wxEl.toggleWind.textContent = windSpd + ' ' + t('weatherWindUnit');
        if (wxEl.toggleVis) wxEl.toggleVis.textContent = visKm + ' km';
    }

    // ═══ Solar altitude estimation for UV ═══
    function getSolarAltitude(lat, lon) {
        const now = new Date();
        const dayOfYear = Math.floor((now - new Date(now.getFullYear(),0,0)) / 86400000);
        const declination = -23.45 * Math.cos((360/365) * (dayOfYear + 10) * Math.PI / 180);
        const hourAngle = (now.getUTCHours() + lon/15 - 12) * 15;
        const latRad = lat * Math.PI / 180;
        const decRad = declination * Math.PI / 180;
        const haRad = hourAngle * Math.PI / 180;
        const alt = Math.asin(
            Math.sin(latRad) * Math.sin(decRad) +
            Math.cos(latRad) * Math.cos(decRad) * Math.cos(haRad)
        ) * 180 / Math.PI;
        return Math.max(0, alt);
    }

    // ═══ Fallback static weather if API fails ═══
    function renderFallback() {
        const city = wxCities[wxCurrentCity] || wxCities.az;
        const temp = Math.floor(Math.random() * 20) + 10;
        const icons = ['☀️', '⛅', '🌤️', '☁️', '🌧️'];
        const icon = icons[Math.floor(Math.random() * icons.length)];

        wxEl.hero.innerHTML = `
            <div class="wx-hero-icon">${icon}</div>
            <div class="wx-hero-temp">${temp}<sup>°C</sup></div>
            <div class="wx-hero-city">${city.city}</div>
            <div class="wx-hero-desc">${t('weatherFallback')}</div>
        `;
        if (wxEl.humidity) wxEl.humidity.textContent = '--';
        if (wxEl.windSpeed) wxEl.windSpeed.textContent = '-- ' + t('weatherWindUnit');
        if (wxEl.uvVal) wxEl.uvVal.textContent = '--';
        if (wxEl.pressure) wxEl.pressure.textContent = '-- hPa';
        if (wxEl.visibility) wxEl.visibility.textContent = '-- km';
        if (wxEl.feelsLike) wxEl.feelsLike.textContent = '--°';
    }

    // ═══ Initial setup ═══
    generateStars();
    const initCity = wxCities[wxCurrentCity] || wxCities.az;
    wxEl.cityName.textContent = initCity.city;
    // Set initial toggle loading text in current language
    if (wxEl.toggleMini) wxEl.toggleMini.textContent = initCity.city + ' • ' + t('weatherLoading');

    // Auto-refresh every 10 min
    if (wxRefreshTimer) clearInterval(wxRefreshTimer);
    wxRefreshTimer = setInterval(fetchWeather, 600000);

    fetchWeather();
}

/* ═══════════════════════════════════════════
   SECTION 13B: FOOTER MODAL
   ═══════════════════════════════════════════ */
const FOOTER_MODAL_CONTENT = {
    about: {
        icon: 'fa-building',
        title: 'Haqqımızda',
        body: `
            <p><strong>The Aghdam Times</strong> — 2024-cü ildə yaradılmış müstəqil xəbər portalıdır. Biz Azərbaycandan dünyaya doğru, etibarlı və peşəkar jurnalistika təqdim etməyə sadiqik.</p>
            <h4>Missiyamız</h4>
            <p>Həqiqəti araşdırmaq, cəmiyyəti məlumatlandırmaq və azad söz azadlığını qorumaq.</p>
            <h4>Dəyərlərimiz</h4>
            <ul>
                <li>Müstəqillik və qərəzsizlik</li>
                <li>Peşəkar jurnalistika standartları</li>
                <li>Şəffaflıq və hesabatlılıq</li>
                <li>İnnovasiya və texnoloji inkişaf</li>
            </ul>
            <p>Təsisçi və Baş Redaktor: <strong>Karim Karimov</strong></p>
        `
    },
    careers: {
        icon: 'fa-briefcase',
        title: 'Karyera',
        body: `
            <p>The Aghdam Times komandamıza qoşulmaq istəyirsiniz? Biz hər zaman istedadlı və motivasiyalı insanlarla işləməyə şadıq!</p>
            <h4>Açıq Vakansiyalar</h4>
            <ul>
                <li>Jurnalist / Müxbir</li>
                <li>Redaktor</li>
                <li>Sosial media meneceri</li>
                <li>Veb dizayner / Developer</li>
                <li>Tərcüməçi (Azərbaycan, İngilis, Rus)</li>
            </ul>
            <h4>Nə təklif edirik?</h4>
            <ul>
                <li>Rəqabətli maaş</li>
                <li>Çevik iş qrafiki</li>
                <li>Uzaqdan işləmə imkanı</li>
                <li>Peşəkar inkişaf</li>
            </ul>
            <p>CV-nizi göndərin: <strong>careers@aghdamtimes.az</strong></p>
        `
    },
    advertise: {
        icon: 'fa-bullhorn',
        title: 'Reklam',
        body: `
            <p>The Aghdam Times-da reklam yerləşdirmək istəyirsiniz? Geniş auditoriyamıza çatın!</p>
            <h4>Reklam Formatları</h4>
            <ul>
                <li>Banner reklamlar (desktop və mobil)</li>
                <li>Sponsorlu məqalələr</li>
                <li>Newsletter reklamları</li>
                <li>Video reklamlar</li>
                <li>Xüsusi tərəfdaşlıq paketləri</li>
            </ul>
            <h4>Auditoriyamız</h4>
            <ul>
                <li>Aylıq 500,000+ unikal ziyarətçi</li>
                <li>Orta yaş: 25-45</li>
                <li>Yüksək gəlirli, təhsilli auditoriya</li>
            </ul>
            <p>Reklam üçün əlaqə: <strong>ads@aghdamtimes.az</strong></p>
        `
    },
    ethics: {
        icon: 'fa-balance-scale',
        title: 'Etika Siyasəti',
        body: `
            <p>The Aghdam Times ən yüksək jurnalistika standartlarına sadiqdir.</p>
            <h4>Əsas Prinsiplərimiz</h4>
            <ul>
                <li><strong>Doğruluq:</strong> Faktları yoxlayırıq, mənbələri təsdiqləyirik</li>
                <li><strong>Tarazlıq:</strong> Bütün tərəflərin fikirlərini əks etdiririk</li>
                <li><strong>Şəffaflıq:</strong> Səhvləri düzəldirik, maraq münaqişələrini açıqlayırıq</li>
                <li><strong>Müstəqillik:</strong> Redaksiya qərarları reklam verənlərdən asılı deyil</li>
                <li><strong>Məsuliyyət:</strong> Dərc etdiklərimizə görə cavabdehik</li>
            </ul>
            <p>Etika şikayətləri: <strong>ethics@aghdamtimes.az</strong></p>
        `
    },
    corrections: {
        icon: 'fa-edit',
        title: 'Düzəlişlər',
        body: `
            <p>Dəqiqlik bizim üçün prioritetdir. Səhv aşkar etsəniz, bizimlə əlaqə saxlayın.</p>
            <h4>Düzəliş Siyasətimiz</h4>
            <ul>
                <li>Kiçik səhvlər dərhal düzəldilir</li>
                <li>Əhəmiyyətli düzəlişlər məqalənin sonunda qeyd olunur</li>
                <li>Böyük səhvlər halında ayrıca düzəliş məqaləsi dərc edilir</li>
            </ul>
            <h4>Düzəliş Tələb Edin</h4>
            <p>Səhv tapdınız? Bizə bildirin!</p>
            <ul>
                <li>Məqalənin linkini göndərin</li>
                <li>Səhvi izah edin</li>
                <li>Mümkünsə, düzgün məlumatı qeyd edin</li>
            </ul>
            <p>Düzəlişlər: <strong>corrections@aghdamtimes.az</strong></p>
        `
    },
    terms: {
        icon: 'fa-file-contract',
        title: 'İstifadə Şərtləri',
        body: `
            <p>The Aghdam Times veb-saytından istifadə etməklə, aşağıdakı şərtləri qəbul etmiş olursunuz.</p>
            <h4>Ümumi Şərtlər</h4>
            <ul>
                <li>Saytdakı məzmun yalnız informasiya məqsədlidir</li>
                <li>Materialların icazəsiz surətinin çıxarılması qadağandır</li>
                <li>İstifadəçilər şərh qaydalarına riayət etməlidir</li>
                <li>Sayt administratoru istənilən vaxt şərtləri dəyişə bilər</li>
            </ul>
            <h4>Məzmun Hüquqları</h4>
            <ul>
                <li>Bütün məqalələr, fotoşəkillər və videolar müəllif hüququ ilə qorunur</li>
                <li>Paylaşma yalnız mənbə göstərməklə mümkündür</li>
                <li>Kommersiya məqsədli istifadə üçün yazılı icazə tələb olunur</li>
            </ul>
            <h4>Məsuliyyətin Məhdudlaşdırılması</h4>
            <p>The Aghdam Times saytdakı məlumatların dəqiqliyinə görə əlindən gələni edir, lakin tam dəqiqliyə zəmanət vermir.</p>
            <p>Suallarınız üçün: <strong>legal@aghdamtimes.az</strong></p>
        `
    },
    privacy: {
        icon: 'fa-shield-alt',
        title: 'Məxfilik Siyasəti',
        body: `
            <p>Şəxsi məlumatlarınızın qorunması bizim üçün çox vacibdir.</p>
            <h4>Hansı Məlumatları Toplayırıq?</h4>
            <ul>
                <li>Ad və e-poçt (abunəlik zamanı)</li>
                <li>IP ünvanı və brauzer məlumatları</li>
                <li>Saytda naviqasiya statistikası</li>
                <li>Çərəz (cookie) məlumatları</li>
            </ul>
            <h4>Məlumatların İstifadəsi</h4>
            <ul>
                <li>Xidmət keyfiyyətinin yaxşılaşdırılması</li>
                <li>Fərdiləşdirilmiş məzmun təqdim edilməsi</li>
                <li>Statistik analiz və hesabatlar</li>
            </ul>
            <h4>Məlumatların Qorunması</h4>
            <ul>
                <li>SSL şifrələmə ilə qorunur</li>
                <li>Üçüncü tərəflərə satılmır</li>
                <li>Qanunvericiliyə uyğun saxlanılır</li>
            </ul>
            <p>Məxfilik sualları: <strong>privacy@aghdamtimes.az</strong></p>
        `
    },
    cookies: {
        icon: 'fa-cookie-bite',
        title: 'Çərəz Siyasəti',
        body: `
            <p>Bu sayt istifadəçi təcrübəsini yaxşılaşdırmaq üçün çərəzlərdən (cookies) istifadə edir.</p>
            <h4>Çərəz Növləri</h4>
            <ul>
                <li><strong>Zəruri çərəzlər:</strong> Saytın düzgün işləməsi üçün tələb olunur</li>
                <li><strong>Analitik çərəzlər:</strong> Ziyarət statistikasını toplamaq üçün</li>
                <li><strong>Funksional çərəzlər:</strong> Dil seçimi, tema kimi parametrləri yadda saxlamaq üçün</li>
                <li><strong>Reklam çərəzləri:</strong> Sizə uyğun reklamlar göstərmək üçün</li>
            </ul>
            <h4>Çərəzləri İdarə Edin</h4>
            <p>Brauzerin parametrlərindən çərəzləri silə və ya blok edə bilərsiniz. Qeyd edək ki, bəzi çərəzlərin blok edilməsi saytın düzgün işləməsinə təsir edə bilər.</p>
            <h4>Üçüncü Tərəf Çərəzləri</h4>
            <p>Google Analytics və sosial media platformaları öz çərəzlərini istifadə edə bilər.</p>
            <p>Əlaqə: <strong>privacy@aghdamtimes.az</strong></p>
        `
    },
    accessibility: {
        icon: 'fa-universal-access',
        title: 'Əlçatanlıq',
        body: `
            <p>The Aghdam Times hər kəs üçün əlçatan olmağa çalışır. Biz WCAG 2.1 standartlarına uyğunluq üçün işləyirik.</p>
            <h4>Əlçatanlıq Xüsusiyyətləri</h4>
            <ul>
                <li>Yüksək kontrast rejimi (qaranlıq/işıqlı tema)</li>
                <li>Klaviatura ilə tam naviqasiya</li>
                <li>Ekran oxuyucu dəstəyi (ARIA etiketləri)</li>
                <li>Şəkillərdə alternativ mətnlər</li>
                <li>Responsive dizayn — bütün cihazlarda işləyir</li>
            </ul>
            <h4>Geri Bildirim</h4>
            <p>Əlçatanlıq ilə bağlı hər hansı problem yaşasanız, bizimlə əlaqə saxlayın. Biz daim təkmilləşdirməyə çalışırıq.</p>
            <p>Əlaqə: <strong>accessibility@aghdamtimes.az</strong></p>
        `
    },
    rss: {
        icon: 'fa-rss',
        title: 'RSS Feeds',
        body: `
            <p>RSS feed-lərimiz vasitəsilə ən son xəbərləri sevdiyiniz RSS oxuyucusunda izləyin.</p>
            <h4>Mövcud Feedlər</h4>
            <ul>
                <li><strong>Bütün Xəbərlər:</strong> aghdamtimes.az/feed</li>
                <li><strong>Son Dəqiqə:</strong> aghdamtimes.az/feed/breaking</li>
                <li><strong>Siyasət:</strong> aghdamtimes.az/feed/politics</li>
                <li><strong>İqtisadiyyat:</strong> aghdamtimes.az/feed/economy</li>
                <li><strong>İdman:</strong> aghdamtimes.az/feed/sports</li>
                <li><strong>Texnologiya:</strong> aghdamtimes.az/feed/tech</li>
            </ul>
            <h4>Necə İstifadə Etməli?</h4>
            <p>RSS oxuyucunuza (Feedly, Inoreader və s.) yuxarıdakı linklərindən birini əlavə edin. Xəbərlər avtomatik olaraq yenilənəcək.</p>
        `
    }
};

function showFooterModal(type) {
    const modal = document.getElementById('footerModal');
    const modalIcon = document.getElementById('footerModalIcon');
    const modalTitle = document.getElementById('footerModalTitle');
    const modalBody = document.getElementById('footerModalBody');
    
    const content = FOOTER_MODAL_CONTENT[type];
    if (!content || !modal) return;
    
    modalIcon.innerHTML = `<i class="fas ${content.icon}"></i>`;
    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.body;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFooterModal() {
    const modal = document.getElementById('footerModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFooterModal();
    }
});

/* ═══════════════════════════════════════════
   SECTION 14: CHAT WIDGET — ULTIMATE PREMIUM
   ═══════════════════════════════════════════ */
function initChatWidget() {
    // ── State ──
    let soundEnabled = true;
    let emojiOpen = false;
    let activeCat = 'smileys';
    let hasInteracted = false;

    // ── Elements ──
    const w = document.querySelector('.cw');
    const fab = document.getElementById('chatToggle');
    const win = document.getElementById('chatWindow');
    const body = document.getElementById('chatMessages');
    const inp = document.getElementById('chatInput');
    const send = document.getElementById('chatSend');
    const emojiBtn = document.getElementById('cwEmojiBtn');
    const emojiPanel = document.getElementById('cwEmojiPanel');
    const emojiGrid = document.getElementById('cwEmojiGrid');
    const emojiSearch = document.getElementById('cwEmojiSearch');
    const emojiCats = document.getElementById('cwEmojiCats');
    const attachBtn = document.getElementById('cwAttachBtn');
    const soundBtn = document.getElementById('cwSoundBtn');
    const minBtn = document.getElementById('cwMinBtn');
    const quickReplies = document.getElementById('chatQuickReplies');
    const badge = document.getElementById('cwBadge');
    const welcome = document.getElementById('cwWelcome');

    if (!w || !fab) return;

    // ── Emoji Data ──
    const EMOJIS = {
        smileys: ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','😊','😇','🥰','😍','🤩','😘','😗','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥵','🥶','🥴','😵','🤯','😎','🥺','😢','😭','😤','😡','🥹'],
        gestures: ['👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🫰','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','🫵','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','👐','🤲','🤝','🙏','💪','🫡'],
        hearts: ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❤️‍🔥','❤️‍🩹','💕','💞','💓','💗','💖','💘','💝','♥️','💋','💌','🫀'],
        objects: ['⭐','✨','🌟','💫','🔥','💥','🎉','🎊','🏆','🥇','🎯','💡','📰','📝','📌','🔔','💬','💭','🗯️','📢','📣','🎵','🎶','💯','✅','❌','⚡','🌈'],
        flags: ['🇦🇿','🏳️','🏴','🏁','🇹🇷','🇺🇸','🇬🇧','🇩🇪','🇫🇷','🇮🇹','🇪🇸','🇷🇺','🇨🇳','🇯🇵','🇰🇷','🇮🇳','🇧🇷','🇨🇦','🇦🇺','🇬🇪','🇺🇦','🇵🇱','🇳🇱','🇸🇪','🇳🇴']
    };

    // ── Render Emojis ──
    function renderEmojis(category, searchAll) {
        if (!emojiGrid) return;
        let list = EMOJIS[category] || EMOJIS.smileys;
        if (searchAll) {
            list = Object.values(EMOJIS).flat();
        }
        emojiGrid.innerHTML = list.map(e =>
            `<button type="button" title="${e}">${e}</button>`
        ).join('');
    }
    renderEmojis('smileys');

    // ── Bot Responses ──
    function getBotResponses() {
        return {
            [t('chatSubMsg')]: t('botSubResponse'),
            [t('chatAdMsg')]: t('botAdResponse'),
            [t('chatProblemMsg')]: t('botProblemResponse'),
            [t('chatContactMsg')]: t('botContactResponse'),
        };
    }

    function getDefaultReplies() {
        return [t('botDefault1'), t('botDefault2'), t('botDefault3'), t('botDefault4')];
    }

    // ── Time ──
    function timeStr() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // ── Sound ──
    function playSound(type) {
        if (!soundEnabled) return;
        try {
            const ac = new (window.AudioContext || window.webkitAudioContext)();
            const o = ac.createOscillator();
            const g = ac.createGain();
            o.connect(g);
            g.connect(ac.destination);
            if (type === 'send') {
                o.frequency.value = 880;
                o.type = 'sine';
                g.gain.value = 0.06;
            } else {
                o.frequency.value = 587;
                o.type = 'triangle';
                g.gain.value = 0.07;
            }
            o.start();
            g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.15);
            o.stop(ac.currentTime + 0.15);
        } catch (e) { /* silent */ }
    }

    // ── First interaction: hide welcome, show messages ──
    function onFirstInteraction() {
        if (hasInteracted) return;
        hasInteracted = true;
        if (welcome) {
            welcome.style.transition = 'all 0.3s ease';
            welcome.style.opacity = '0';
            welcome.style.transform = 'translateY(-10px)';
            setTimeout(() => { welcome.style.display = 'none'; }, 300);
        }
    }

    // ── Add Message ──
    function addMsg(text, isBot) {
        onFirstInteraction();
        const el = document.createElement('div');
        el.className = `cw-msg ${isBot ? 'cw-msg-bot' : 'cw-msg-user'}`;
        const botSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7H3a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2zM3 15h18v2c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-2z"/></svg>';
        const userSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>';
        el.innerHTML = `
            <div class="cw-msg-avi">${isBot ? botSvg : userSvg}</div>
            <div class="cw-msg-wrap">
                <div class="cw-msg-bub"><p>${esc(text).replace(/\n/g, '<br>')}</p></div>
                <span class="cw-msg-ts">${timeStr()}</span>
            </div>
        `;
        body.appendChild(el);
        requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
        playSound(isBot ? 'receive' : 'send');
    }

    // ── Typing Indicator ──
    function showTyping() {
        const el = document.createElement('div');
        el.className = 'cw-typing';
        el.id = 'cwTyping';
        el.innerHTML = '<span class="cw-typing-dot"></span><span class="cw-typing-dot"></span><span class="cw-typing-dot"></span>';
        body.appendChild(el);
        requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    }

    function hideTyping() {
        const el = document.getElementById('cwTyping');
        if (el) el.remove();
    }

    // ── Bot Reply ──
    function botReply(userMsg) {
        showTyping();
        const delay = 600 + Math.random() * 1200;
        setTimeout(() => {
            hideTyping();
            const responses = getBotResponses();
            const defaults = getDefaultReplies();
            const resp = responses[userMsg] || defaults[Math.floor(Math.random() * defaults.length)];
            addMsg(resp, true);
        }, delay);
    }

    // ── Send ──
    function sendMsg() {
        const text = inp.value.trim();
        if (!text) return;
        addMsg(text, false);
        inp.value = '';
        closeEmoji();
        botReply(text);
    }

    // ── Emoji Panel ──
    function openEmoji() {
        emojiOpen = true;
        emojiPanel?.classList.add('open');
        emojiBtn?.classList.add('active');
    }

    function closeEmoji() {
        emojiOpen = false;
        emojiPanel?.classList.remove('open');
        emojiBtn?.classList.remove('active');
    }

    // ── Event Listeners ──

    // FAB toggle
    fab.addEventListener('click', () => {
        w.classList.toggle('open');
        closeEmoji();
        if (w.classList.contains('open') && badge) {
            badge.style.display = 'none';
        }
        if (w.classList.contains('open') && inp) {
            setTimeout(() => inp.focus(), 400);
        }
    });

    // Minimize
    if (minBtn) {
        minBtn.addEventListener('click', () => {
            w.classList.remove('open');
            closeEmoji();
        });
    }

    // Send
    if (send) send.addEventListener('click', sendMsg);
    if (inp) {
        inp.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMsg();
            }
        });
        inp.addEventListener('focus', () => closeEmoji());
    }

    // Emoji button
    if (emojiBtn) {
        emojiBtn.addEventListener('click', e => {
            e.stopPropagation();
            emojiOpen ? closeEmoji() : openEmoji();
        });
    }

    // Emoji grid click
    if (emojiGrid) {
        emojiGrid.addEventListener('click', e => {
            const btn = e.target.closest('button');
            if (btn && inp) {
                inp.value += btn.textContent;
                inp.focus();
            }
        });
    }

    // Emoji categories
    if (emojiCats) {
        emojiCats.addEventListener('click', e => {
            const cat = e.target.closest('.cw-etab');
            if (!cat) return;
            activeCat = cat.dataset.cat;
            emojiCats.querySelectorAll('.cw-etab').forEach(c => c.classList.remove('active'));
            cat.classList.add('active');
            renderEmojis(activeCat);
            if (emojiSearch) emojiSearch.value = '';
        });
    }

    // Emoji search
    if (emojiSearch) {
        emojiSearch.addEventListener('input', () => {
            const q = emojiSearch.value.trim();
            renderEmojis(q ? null : activeCat, !!q);
        });
    }

    // Close emoji on outside click
    document.addEventListener('click', e => {
        if (emojiOpen && !emojiPanel?.contains(e.target) && !emojiBtn?.contains(e.target)) {
            closeEmoji();
        }
    });

    // Sound toggle
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            soundBtn.classList.toggle('muted', !soundEnabled);
        });
    }

    // Attachment
    if (attachBtn) {
        attachBtn.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*,.pdf,.doc,.docx,.txt';
            fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const size = file.size < 1024 * 1024
                        ? (file.size / 1024).toFixed(1) + ' KB'
                        : (file.size / (1024 * 1024)).toFixed(1) + ' MB';
                    addMsg(`📎 ${file.name} (${size})`, false);
                    botReply(`📎 ${file.name}`);
                }
            };
            fileInput.click();
        });
    }

    // Quick actions
    if (quickReplies) {
        quickReplies.querySelectorAll('.cw-action').forEach(btn => {
            btn.addEventListener('click', () => {
                const msgKey = btn.dataset.msgKey;
                const label = btn.querySelector('.cw-action-label');
                const msg = msgKey ? t(msgKey) : (label ? label.textContent.trim() : btn.textContent.trim());
                addMsg(msg, false);
                btn.classList.add('used');
                botReply(msg);
            });
        });
    }

    // Keyboard: Escape closes
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && w.classList.contains('open')) {
            w.classList.remove('open');
            closeEmoji();
        }
    });
}

/* ═══════════════════════════════════════════
   SECTION 15: SEARCH PARTICLES
   ═══════════════════════════════════════════ */
function initSearchParticles() {
    const canvas = DOM.searchParticles;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class SearchParticle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(201, 168, 76, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        resize();
        particles = [];
        const count = Math.min(50, Math.floor(canvas.width * canvas.height / 20000));
        for (let i = 0; i < count; i++) particles.push(new SearchParticle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        animId = requestAnimationFrame(animate);
    }

    // Only animate when search overlay is visible
    const observer = new MutationObserver(() => {
        const el = document.getElementById('searchOverlay');
        if (el && el.classList.contains('active')) {
            initParticles();
            animate();
        } else {
            cancelAnimationFrame(animId);
        }
    });
    const searchOverlay = document.getElementById('searchOverlay');
    if (searchOverlay) {
        observer.observe(searchOverlay, { attributes: true, attributeFilter: ['class'] });
    }

    window.addEventListener('resize', resize);
}

/* ═══════════════════════════════════════════
   SECTION 17: LOAD MORE PROGRESS
   ═══════════════════════════════════════════ */
function initLoadMoreProgress() {
    updateLoadMoreCount();
}

/* ═══════════════════════════════════════════
   SECTION 18: EXTRA NEWS GRID
   ═══════════════════════════════════════════ */
function renderExtraNews() {
    if (!DOM.newsGridExtra) return;
    const allArticles = [...Object.values(FALLBACK_NEWS).flat(), ..._engine.cache];
    // DEDUP: filter out articles already shown in main grid
    const mainTitles = new Set(state.articles.map(a => (a.title || '').substring(0, 60).toLowerCase().replace(/[^a-z0-9əüöğışçа-яА-Я]/g, '')));
    const uniqueExtra = allArticles.filter(a => {
        const key = (a.title || '').substring(0, 60).toLowerCase().replace(/[^a-z0-9əüöğışçа-яА-Я]/g, '');
        if (mainTitles.has(key)) return false;
        mainTitles.add(key);
        return true;
    });
    const shuffled = shuffleArray([...uniqueExtra]).slice(0, 8);

    DOM.newsGridExtra.innerHTML = '';
    const frag = document.createDocumentFragment();
    shuffled.forEach((article, i) => {
        if (!article._id) article._id = Math.random().toString(36).slice(2, 11);
        if (!article.readTime) article.readTime = getReadTime(article);
        if (!article.views) article.views = Math.floor(Math.random() * 5000 + 300);
        if (!article.reactions) article.reactions = { like: Math.floor(Math.random() * 100), love: Math.floor(Math.random() * 40), dislike: 0 };

        const card = document.createElement('article');
        card.className = 'news-card';
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `
            <div class="news-card-img-wrap">
                <img class="news-card-img" src="${article.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="" loading="lazy">
                <span class="news-card-category">${esc(article.source?.name || t('newsLabel'))}</span>
                <div class="news-card-badges">
                    <span class="news-card-badge badge-read-time"><i class="fas fa-book-reader"></i> ${article.readTime} ${t('minutesShort')}</span>
                </div>
            </div>
            <div class="news-card-body">
                <div class="news-card-source"><i class="fas fa-circle" style="font-size:5px"></i> ${esc(article.source?.name || '')}</div>
                <h3 class="news-card-title">${esc(article.title)}</h3>
                <p class="news-card-excerpt">${esc(article.description)}</p>
                <div class="news-card-actions">
                    <div class="news-card-reactions">
                        <button class="reaction-btn" data-type="like" title="${t('like')}"><i class="fas fa-thumbs-up"></i> <span>${article.reactions.like}</span></button>
                        <button class="reaction-btn" data-type="love" title="${t('love')}"><i class="fas fa-heart"></i> <span>${article.reactions.love}</span></button>
                    </div>
                    <div class="news-card-tools">
                        <button class="card-tool-btn" data-action="share" title="${t('share')}"><i class="fas fa-share-alt"></i></button>
                        <button class="card-tool-btn" data-action="speak" title="${t('readAloud')}"><i class="fas fa-volume-up"></i></button>
                    </div>
                </div>
                <div class="news-card-footer">
                    <span class="news-card-time"><i class="far fa-clock"></i> ${timeAgo(article.publishedAt)}</span>
                    <span class="news-card-read">${t('readMore')} <i class="fas fa-arrow-right"></i></span>
                </div>
            </div>`;

        card.querySelectorAll('.reaction-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const type = btn.dataset.type;
                const newCount = toggleReaction(article, type);
                btn.querySelector('span').textContent = newCount;
                btn.classList.toggle('active');
            });
        });
        card.querySelectorAll('.card-tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (btn.dataset.action === 'share') shareArticle(article);
                else if (btn.dataset.action === 'speak') readArticleAloud(article);
            });
        });
        card.addEventListener('click', () => openModal(article));
        frag.appendChild(card);
    });
    DOM.newsGridExtra.appendChild(frag);

    requestAnimationFrame(() => {
        DOM.newsGridExtra.querySelectorAll('.news-card:not(.card-visible)').forEach(c => c.classList.add('card-visible'));
    });
}

/* ═══════════════════════════════════════════
   SECTION 18.5: ULTRA PREMIUM FILTER SYSTEM
   ═══════════════════════════════════════════ */
function initFilter() {
    if (!DOM.filterSearchInput) return;

    let debounce;

    // Search input with debounce
    DOM.filterSearchInput.addEventListener('input', (e) => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
            state.filterQuery = e.target.value.trim();
            state.paginationPage = 1;
            applyFiltersAndSort();
            updateFilterTags();
        }, 300);
        DOM.filterSearchClear.style.display = e.target.value ? 'flex' : 'none';
    });

    // Clear search
    DOM.filterSearchClear.addEventListener('click', () => {
        DOM.filterSearchInput.value = '';
        state.filterQuery = '';
        DOM.filterSearchClear.style.display = 'none';
        state.paginationPage = 1;
        applyFiltersAndSort();
        updateFilterTags();
    });

    // Chip-based filters (date, readtime)
    if (DOM.fbChips) {
        DOM.fbChips.querySelectorAll('.fb-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const filterType = chip.dataset.filter;
                const val = chip.dataset.value;
                // Update active state within this chip group
                chip.closest('.fb-chip-options').querySelectorAll('.fb-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                // Apply to state
                if (filterType === 'date') state.filterDate = val;
                if (filterType === 'readtime') state.filterReadtime = val;
                state.paginationPage = 1;
                applyFiltersAndSort();
                updateFilterTags();
            });
        });
    }

    // Reset all filters
    DOM.filterResetBtn.addEventListener('click', () => {
        state.filterQuery = '';
        state.filterSource = '';
        state.filterDate = '';
        state.filterApi = '';
        state.filterReadtime = '';
        state.sortBy = 'date-desc';
        state.paginationPage = 1;
        DOM.filterSearchInput.value = '';
        DOM.filterSearchClear.style.display = 'none';
        // Reset all chips to "All"
        if (DOM.fbChips) {
            DOM.fbChips.querySelectorAll('.fb-chip-options').forEach(group => {
                group.querySelectorAll('.fb-chip').forEach(c => c.classList.remove('active'));
                const allChip = group.querySelector('.fb-chip[data-value=""]');
                if (allChip) allChip.classList.add('active');
            });
        }
        // Reset sort dropdown
        if (DOM.fbSortDropdown) {
            DOM.fbSortDropdown.querySelectorAll('.fb-sort-option').forEach(o => o.classList.remove('active'));
            const firstOpt = DOM.fbSortDropdown.querySelector('.fb-sort-option[data-value="date-desc"]');
            if (firstOpt) firstOpt.classList.add('active');
            if (DOM.fbSortLabel) DOM.fbSortLabel.textContent = firstOpt?.querySelector('.fb-sort-option-text')?.textContent || 'Newest';
        }
        if (DOM.sortSelect) DOM.sortSelect.value = 'date-desc';
        applyFiltersAndSort();
        updateFilterTags();
        toast(t('filterReset'));
    });

    DOM.filterSearchClear.style.display = 'none';
}

function populateFilterDropdowns() {
    // Update stats
    if (DOM.statTotal) {
        const b = DOM.statTotal.querySelector('b');
        if (b) b.textContent = state.articles.length;
    }
}

function applyFiltersAndSort() {
    let articles = [...state.articles];

    // Search filter
    if (state.filterQuery) {
        const q = state.filterQuery.toLowerCase();
        articles = articles.filter(a =>
            (a.title || '').toLowerCase().includes(q) ||
            (a.description || '').toLowerCase().includes(q) ||
            (a.source?.name || '').toLowerCase().includes(q) ||
            (a.author || '').toLowerCase().includes(q)
        );
    }

    // Date filter
    if (state.filterDate) {
        const now = Date.now();
        const day = 86400000;
        articles = articles.filter(a => {
            if (!a.publishedAt) return false;
            const diff = now - new Date(a.publishedAt).getTime();
            switch (state.filterDate) {
                case 'today': return diff < day;
                case 'week': return diff < 7 * day;
                case 'month': return diff < 30 * day;
                case 'older': return diff >= 30 * day;
                default: return true;
            }
        });
    }

    // Read time filter
    if (state.filterReadtime) {
        articles = articles.filter(a => {
            const rt = a.readTime || 3;
            switch (state.filterReadtime) {
                case 'short': return rt <= 4;
                case 'medium': return rt >= 5 && rt <= 10;
                case 'long': return rt > 10;
                default: return true;
            }
        });
    }

    // Sort
    articles = sortArticles(articles, state.sortBy);
    state.filteredArticles = articles;

    // Update stats — statTotal shows TOTAL articles, filterResultsInfo shows filtered/total
    if (DOM.statTotal) {
        const b = DOM.statTotal.querySelector('b');
        if (b) b.textContent = state.articles.length;
    }

    updateFilterResultsInfo(articles.length, state.articles.length);
    renderPaginatedCards(articles);
    renderPaginationControls(articles.length);
}

function sortArticles(articles, sortBy) {
    const sorted = [...articles];
    switch (sortBy) {
        case 'date-desc':
            sorted.sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));
            break;
        case 'date-asc':
            sorted.sort((a, b) => new Date(a.publishedAt || 0) - new Date(b.publishedAt || 0));
            break;
        case 'title-az':
            sorted.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'az'));
            break;
        case 'title-za':
            sorted.sort((a, b) => (b.title || '').localeCompare(a.title || '', 'az'));
            break;
        case 'popular':
            sorted.sort((a, b) => ((b.reactions?.like || 0) + (b.reactions?.love || 0) + (b.views || 0)) - ((a.reactions?.like || 0) + (a.reactions?.love || 0) + (a.views || 0)));
            break;
        case 'readtime-asc':
            sorted.sort((a, b) => (a.readTime || 3) - (b.readTime || 3));
            break;
        case 'readtime-desc':
            sorted.sort((a, b) => (b.readTime || 3) - (a.readTime || 3));
            break;
    }
    return sorted;
}

function updateFilterTags() {
    if (!DOM.filterActiveTags) return;
    const tags = [];

    if (state.filterQuery) {
        tags.push(`<span class="filter-tag"><i class="fas fa-search"></i> "${state.filterQuery}" <button class="filter-tag-remove" data-clear="query"><i class="fas fa-times"></i></button></span>`);
    }
    if (state.filterDate) {
        const dateLabels = { today: t('filterToday'), week: t('filterWeek'), month: t('filterMonth'), older: t('filterOlder') };
        tags.push(`<span class="filter-tag"><i class="fas fa-calendar-days"></i> ${dateLabels[state.filterDate] || state.filterDate} <button class="filter-tag-remove" data-clear="date"><i class="fas fa-times"></i></button></span>`);
    }
    if (state.filterReadtime) {
        const rtLabels = { short: t('fbQuickReads'), medium: t('fbMedReads'), long: t('fbDeepDives') };
        tags.push(`<span class="filter-tag"><i class="fas fa-stopwatch"></i> ${rtLabels[state.filterReadtime] || state.filterReadtime} <button class="filter-tag-remove" data-clear="readtime"><i class="fas fa-times"></i></button></span>`);
    }

    DOM.filterActiveTags.innerHTML = tags.join('');
    DOM.filterActiveTags.style.display = tags.length ? 'flex' : 'none';

    DOM.filterActiveTags.querySelectorAll('.filter-tag-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const field = btn.dataset.clear;
            if (field === 'query') { state.filterQuery = ''; DOM.filterSearchInput.value = ''; DOM.filterSearchClear.style.display = 'none'; }
            if (field === 'date') {
                state.filterDate = '';
                if (DOM.fbChips) {
                    const dateGroup = DOM.fbChips.querySelector('.fb-chip-options [data-filter="date"]')?.closest('.fb-chip-options');
                    if (dateGroup) {
                        dateGroup.querySelectorAll('.fb-chip').forEach(c => c.classList.remove('active'));
                        const allBtn = dateGroup.querySelector('[data-value=""]');
                        if (allBtn) allBtn.classList.add('active');
                    }
                }
            }
            if (field === 'readtime') {
                state.filterReadtime = '';
                if (DOM.fbChips) {
                    const rtGroup = DOM.fbChips.querySelector('.fb-chip-options [data-filter="readtime"]')?.closest('.fb-chip-options');
                    if (rtGroup) {
                        rtGroup.querySelectorAll('.fb-chip').forEach(c => c.classList.remove('active'));
                        const allBtn = rtGroup.querySelector('[data-value=""]');
                        if (allBtn) allBtn.classList.add('active');
                    }
                }
            }
            state.paginationPage = 1;
            applyFiltersAndSort();
            updateFilterTags();
        });
    });
}

function updateFilterResultsInfo(filteredCount, totalCount) {
    if (!DOM.filterResultsInfo) return;
    const hasFilter = state.filterQuery || state.filterDate || state.filterReadtime;
    if (hasFilter) {
        DOM.filterResultsInfo.innerHTML = `<i class="fas fa-filter"></i> <strong>${filteredCount}</strong> / ${totalCount} <span class="filter-results-total">${t('fbArticles')}</span>`;
        DOM.filterResultsInfo.style.display = 'block';
    } else {
        DOM.filterResultsInfo.style.display = 'none';
    }
}

/* ═══════════════════════════════════════════
   SECTION 18.6: PREMIUM PAGINATION SYSTEM
   ═══════════════════════════════════════════ */
function initPagination() {
    if (!DOM.paginationPrev || !DOM.paginationNext || !DOM.paginationPerPage) return;

    DOM.paginationPrev.addEventListener('click', () => {
        if (state.paginationPage > 1) {
            state.paginationPage--;
            applyFiltersAndSort();
            scrollToNewsSection();
        }
    });

    DOM.paginationNext.addEventListener('click', () => {
        const total = state.filteredArticles.length || state.articles.length;
        const totalPages = Math.ceil(total / state.itemsPerPage);
        if (state.paginationPage < totalPages) {
            state.paginationPage++;
            applyFiltersAndSort();
            scrollToNewsSection();
        }
    });

    DOM.paginationPerPage.addEventListener('change', (e) => {
        const newVal = parseInt(e.target.value) || 9;
        // Keep user roughly at the same article position
        const firstVisibleIndex = (state.paginationPage - 1) * state.itemsPerPage;
        state.itemsPerPage = newVal;
        state.paginationPage = Math.max(1, Math.floor(firstVisibleIndex / newVal) + 1);
        applyFiltersAndSort();
        scrollToNewsSection();
        toast(`📄 ${state.itemsPerPage} / ${t('paginationPerPage')}`, 'info');
    });
}

function scrollToNewsSection() {
    const newsSection = document.querySelector('.news-section');
    if (newsSection) {
        const offset = newsSection.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top: offset, behavior: 'smooth' });
    }
}

function renderPaginatedCards(articles) {
    if (!DOM.newsGrid) return;

    const totalItems = articles.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / state.itemsPerPage));

    // Clamp paginationPage to valid range
    if (state.paginationPage < 1) state.paginationPage = 1;
    if (state.paginationPage > totalPages) state.paginationPage = totalPages;

    const start = (state.paginationPage - 1) * state.itemsPerPage;
    const end = Math.min(start + state.itemsPerPage, totalItems);
    const pageArticles = articles.slice(start, end);
    
    // Clear grid
    DOM.newsGrid.innerHTML = '';

    if (pageArticles.length === 0) {
        DOM.newsGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon"><i class="fas fa-search"></i></div>
                <h3>${t('noNewsTitle')}</h3>
                <p>${t('noNewsDesc')}</p>
                <button class="no-results-reset" onclick="document.getElementById('filterResetBtn').click()">
                    <i class="fas fa-undo"></i> ${t('filterReset')}
                </button>
            </div>`;
        return;
    }

    const frag = document.createDocumentFragment();
    pageArticles.forEach((article, i) => {
        if (!article._id) article._id = Math.random().toString(36).slice(2, 11);
        if (!article.readTime) article.readTime = getReadTime(article);
        if (!article.views) article.views = Math.floor(Math.random() * 10000 + 500);
        if (!article.reactions) article.reactions = { like: Math.floor(Math.random() * 200), dislike: 0, love: Math.floor(Math.random() * 80) };

        const card = document.createElement('article');
        card.className = 'news-card';
        card.style.setProperty('--card-index', i);
        const saved = state.bookmarks.some(b => b.title === article.title);
        const likeActive = localStorage.getItem(`reaction_${article._id}_like`) ? 'active' : '';
        const loveActive = localStorage.getItem(`reaction_${article._id}_love`) ? 'active' : '';

        card.innerHTML = `
            <div class="news-card-img-wrap">
                <img class="news-card-img" src="${article.urlToImage || CONFIG.FALLBACK_IMG}" onerror="this.src='${CONFIG.FALLBACK_IMG}'" alt="" loading="lazy">
                <span class="news-card-category">${esc(article.source?.name || t('newsLabel'))}</span>
                <button class="news-card-bookmark ${saved ? 'saved' : ''}" aria-label="Bookmark" title="${t('bookmark')}">
                    <i class="fa${saved ? 's' : 'r'} fa-bookmark"></i>
                </button>
                <div class="news-card-badges">
                    <span class="news-card-badge badge-read-time"><i class="fas fa-book-reader"></i> ${article.readTime} ${t('minutesShort')}</span>
                    <span class="news-card-badge badge-views"><i class="fas fa-eye"></i> ${formatViews(article.views)}</span>
                </div>
            </div>
            <div class="news-card-body">
                <div class="news-card-source">
                    <i class="fas fa-circle" style="font-size:5px"></i> ${esc(article.source?.name || t('newsLabel'))}
                    ${article._api ? `<span class="news-card-api-tag">${article._api}</span>` : ''}
                </div>
                <h3 class="news-card-title">${esc(article.title)}</h3>
                <p class="news-card-excerpt">${esc(article.description)}</p>
                <div class="news-card-actions">
                    <div class="news-card-reactions">
                        <button class="reaction-btn ${likeActive}" data-type="like" title="${t('like')}">
                            <i class="fas fa-thumbs-up"></i> <span>${article.reactions.like}</span>
                        </button>
                        <button class="reaction-btn ${loveActive}" data-type="love" title="${t('love')}">
                            <i class="fas fa-heart"></i> <span>${article.reactions.love}</span>
                        </button>
                    </div>
                    <div class="news-card-tools">
                        <button class="card-tool-btn" data-action="share" title="${t('share')}"><i class="fas fa-share-alt"></i></button>
                        <button class="card-tool-btn" data-action="copy" title="${t('copyLink')}"><i class="fas fa-link"></i></button>
                        <button class="card-tool-btn" data-action="speak" title="${t('readAloud')}"><i class="fas fa-volume-up"></i></button>
                    </div>
                </div>
                <div class="news-card-footer">
                    <span class="news-card-time"><i class="far fa-clock"></i> ${timeAgo(article.publishedAt)}</span>
                    <span class="news-card-read">${t('readMore')} <i class="fas fa-arrow-right"></i></span>
                </div>
            </div>`;

        card.querySelector('.news-card-bookmark').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(e.currentTarget, article);
        });

        card.querySelectorAll('.reaction-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const type = btn.dataset.type;
                const newCount = toggleReaction(article, type);
                btn.querySelector('span').textContent = newCount;
                btn.classList.toggle('active');
            });
        });

        card.querySelectorAll('.card-tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.dataset.action;
                if (action === 'share') shareArticle(article);
                else if (action === 'copy') { copyToClipboard(article.url !== '#' ? article.url : article.title); toast(t('linkCopied'), 'success'); }
                else if (action === 'speak') readArticleAloud(article);
            });
        });

        card.addEventListener('click', () => openModal(article));
        frag.appendChild(card);
    });
    DOM.newsGrid.appendChild(frag);

    requestAnimationFrame(() => {
        DOM.newsGrid.querySelectorAll('.news-card:not(.card-visible)').forEach(c => c.classList.add('card-visible'));
    });
}

function renderPaginationControls(totalItems) {
    if (!DOM.paginationPages || !DOM.paginationInfo || !DOM.paginationWrap) return;
    
    const totalPages = Math.max(1, Math.ceil(totalItems / state.itemsPerPage));
    const current = Math.min(state.paginationPage, totalPages);

    // Sync state if clamped
    if (state.paginationPage !== current) state.paginationPage = current;

    // ── Info line: "1-9 / 56" ──
    const infoTextEl = DOM.paginationInfo.querySelector('.pg-info-text');
    if (totalItems > 0) {
        const startIdx = (current - 1) * state.itemsPerPage + 1;
        const endIdx = Math.min(current * state.itemsPerPage, totalItems);
        const txt = `${startIdx}-${endIdx} / ${totalItems}`;
        if (infoTextEl) infoTextEl.textContent = txt;
        else DOM.paginationInfo.textContent = txt;
    } else {
        if (infoTextEl) infoTextEl.textContent = '';
        else DOM.paginationInfo.textContent = '';
    }

    // ── Show/hide entire pagination bar ──
    DOM.paginationWrap.style.display = totalPages > 1 ? '' : 'none';
    if (totalPages <= 1) return;

    // ── Prev/Next buttons ──
    DOM.paginationPrev.disabled = current <= 1;
    DOM.paginationNext.disabled = current >= totalPages;

    // ── Build page number buttons ──
    const pages = [];
    const maxVisible = 7;
    
    if (totalPages <= maxVisible) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        pages.push(1);
        if (current > 3) pages.push('...');
        let rangeStart = Math.max(2, current - 1);
        let rangeEnd = Math.min(totalPages - 1, current + 1);
        if (current <= 3) { rangeStart = 2; rangeEnd = Math.min(4, totalPages - 1); }
        if (current >= totalPages - 2) { rangeStart = Math.max(totalPages - 3, 2); rangeEnd = totalPages - 1; }
        for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
        if (current < totalPages - 2) pages.push('...');
        pages.push(totalPages);
    }

    DOM.paginationPages.innerHTML = pages.map(p => {
        if (p === '...') return '<span class="pg-dots">···</span>';
        return `<button class="pg-page-btn ${p === current ? 'active' : ''}" data-page="${p}"><span>${p}</span></button>`;
    }).join('');

    // ── Page button click handlers ──
    DOM.paginationPages.querySelectorAll('.pg-page-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.dataset.page);
            if (page !== state.paginationPage) {
                state.paginationPage = page;
                applyFiltersAndSort();
                scrollToNewsSection();
            }
        });
    });

    // ── Sync per-page dropdown value ──
    if (DOM.paginationPerPage) {
        DOM.paginationPerPage.value = String(state.itemsPerPage);
    }

    // ── Update pagination progress bar ──
    const pgFill = DOM.pgProgressFill || document.getElementById('pgProgressFill');
    if (pgFill) {
        const pct = ((current / totalPages) * 100).toFixed(0);
        pgFill.style.width = pct + '%';
    }
}

/* ═══════════════════════════════════════════
   SECTION 19: LOAD MORE ENGINE
   ═══════════════════════════════════════════ */
function initInfiniteScroll() {
    if (!DOM.loadMoreBtn || !DOM.loadMoreWrap) return;

    // Single click handler — fetch more articles from APIs
    DOM.loadMoreBtn.addEventListener('click', () => {
        if (state.isLoading) return;
        if (state.currentPage >= CONFIG.MAX_INFINITE_PAGES) {
            toast(t('noMoreNews') || 'Maksimum səhifəyə çatdı', 'info');
            return;
        }
        loadNews(true);
    });
}

/**
 * Update load more display with current stats
 */
function updateLoadMoreCount() {
    const total = state.articles.length;
    const apiPage = Math.max(1, Number(state.currentPage || 1));

    // Update stat elements if they exist
    if (DOM.lmStatLoaded) animateNumber(DOM.lmStatLoaded, total);
    if (DOM.lmStatPage) DOM.lmStatPage.textContent = apiPage;
    if (DOM.lmStatApi) {
        // Show total API calls made (attempts), not just successful
        DOM.lmStatApi.textContent = _engine.apiCallsMade;
    }

    // Progress bar — base on max achievable (total fallback articles across all categories)
    const maxArticles = Object.values(FALLBACK_NEWS).flat().length + _engine.totalFetched;
    const target = Math.max(maxArticles, total, 1);
    const pct = Math.min(100, Math.round((total / target) * 100));
    if (DOM.lmProgressFill) DOM.lmProgressFill.style.width = pct + '%';
    if (DOM.lmProgressPct) DOM.lmProgressPct.textContent = pct + '%';

    // Legacy count element
    if (DOM.loadMoreCount) {
        const apiCount = _engine.apiCallsMade;
        DOM.loadMoreCount.textContent = t('loadMoreStats', {total, apiCount, page: apiPage});
    }
}

function animateNumber(el, target) {
    const current = parseInt(el.textContent) || 0;
    if (current === target) return;
    const diff = target - current;
    const steps = Math.min(Math.abs(diff), 20);
    if (steps <= 0) {
        el.textContent = target;
        return;
    }
    const stepTime = 400 / steps;
    let i = 0;
    const interval = setInterval(() => {
        i++;
        const progress = i / steps;
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(current + diff * eased);
        if (i >= steps) {
            clearInterval(interval);
            el.textContent = target;
        }
    }, stepTime);
}

/* ─── Console branding ─── */
console.log('%c THE AGHDAM TIMES v6.0 PREMIUM ', 'background:#C41E3A;color:white;font-size:16px;font-weight:bold;padding:8px 16px;border-radius:4px;');
console.log('%c Həqiqət · Dürüstlük · Qlobal Perspektiv ', 'color:#C9A84C;font-style:italic;font-size:12px;');
console.log('%c 🚀 10+ API | Filter | Sort | Details Page | Pagination | Paylaş | Reaksiya | Səslə Oxu ', 'color:#2196F3;font-size:11px;');

/* ═══════════════════════════════════════════════════════
   CODE ACADEMY AD BANNER — Interactive Engine
   ═══════════════════════════════════════════════════════ */
(function initCodeAcademyAd() {
    const banner = document.getElementById('caAdBanner');
    if (!banner) return;

    // ─── Typing Effect ───
    const typingEl = document.getElementById('caAdTyping');
    if (typingEl) {
        const words = ['Proqramlaşdırma', 'UX/UI Dizayn', 'Data Analitika', 'Kibertəhlükəsizlik', 'Digital Marketing', 'Game Design'];
        let wordIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeLoop() {
            const current = words[wordIdx];
            if (isDeleting) {
                typingEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                typeSpeed = 50;
            } else {
                typingEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIdx === current.length) {
                typeSpeed = 2200;
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                wordIdx = (wordIdx + 1) % words.length;
                typeSpeed = 400;
            }

            setTimeout(typeLoop, typeSpeed);
        }

        setTimeout(typeLoop, 1500);
    }

    // ─── Close Button ───
    const closeBtn = document.getElementById('caAdClose');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            banner.style.transition = 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
            banner.style.opacity = '0';
            banner.style.transform = 'translateY(-20px) scale(0.97)';
            banner.style.maxHeight = banner.offsetHeight + 'px';
            requestAnimationFrame(() => {
                setTimeout(() => {
                    banner.style.maxHeight = '0';
                    banner.style.marginBottom = '0';
                    banner.style.padding = '0';
                    banner.style.overflow = 'hidden';
                }, 50);
                setTimeout(() => {
                    banner.classList.add('ca-ad-hidden');
                }, 550);
            });
        });
    }

    // ─── Course Card Click ───
    banner.querySelectorAll('.ca-ad-course').forEach(card => {
        card.addEventListener('click', () => {
            window.open('https://code.edu.az/', '_blank');
        });
    });

    // ─── Floating Particles ───
    const particleContainer = document.getElementById('caAdParticles');
    if (particleContainer) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 3 + 1;
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(129, 140, 248, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: caParticleFloat ${Math.random() * 6 + 4}s ease-in-out ${Math.random() * 3}s infinite;
                pointer-events: none;
            `;
            particleContainer.appendChild(particle);
        }

        // Add particle animation if not exists
        if (!document.getElementById('caParticleStyle')) {
            const style = document.createElement('style');
            style.id = 'caParticleStyle';
            style.textContent = `
                @keyframes caParticleFloat {
                    0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
                    25% { transform: translate(${Math.random() > 0.5 ? '' : '-'}15px, -20px) scale(1.2); opacity: 0.6; }
                    50% { transform: translate(${Math.random() > 0.5 ? '' : '-'}25px, 10px) scale(0.8); opacity: 0.4; }
                    75% { transform: translate(${Math.random() > 0.5 ? '' : '-'}10px, -15px) scale(1.1); opacity: 0.5; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // ─── Counter Animation for Stats ───
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                banner.querySelectorAll('.ca-ad-stat-num').forEach(stat => {
                    const text = stat.childNodes[0].textContent.trim().replace(/,/g, '');
                    const num = parseFloat(text);
                    if (isNaN(num)) return;
                    const isDecimal = text.includes('.');
                    const hasComma = stat.childNodes[0].textContent.includes(',');
                    let frame = 0;
                    const totalFrames = 40;
                    const originalText = stat.childNodes[0].textContent;

                    stat.childNodes[0].textContent = isDecimal ? '0.0' : '0';

                    function animateStat() {
                        frame++;
                        const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
                        let val = num * progress;

                        if (isDecimal) {
                            stat.childNodes[0].textContent = val.toFixed(1);
                        } else {
                            let display = Math.round(val).toString();
                            if (hasComma && Math.round(val) >= 1000) {
                                display = Math.round(val).toLocaleString();
                            }
                            stat.childNodes[0].textContent = display;
                        }

                        if (frame < totalFrames) {
                            requestAnimationFrame(animateStat);
                        } else {
                            stat.childNodes[0].textContent = originalText.trim();
                        }
                    }

                    requestAnimationFrame(animateStat);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(banner);
})();

/* ═══════════════════════════════════════════════════════
   AVTO-HISSELER.AZ AD BANNER — Interactive Engine
   ═══════════════════════════════════════════════════════ */
(function initAvtoHisselerAd() {
    const banner = document.getElementById('ahAdBanner');
    if (!banner) return;

    // ─── Rotating Highlight Text ───
    const rotateEl = document.getElementById('ahAdRotate');
    if (rotateEl) {
        const phrases = ['Bir Klikdə!', 'Ən Ucuz Qiymətə!', 'Yanınızda!', 'Zəmanətlə!', 'Sürətlə Tap!'];
        let phraseIdx = 0;

        setInterval(() => {
            rotateEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            rotateEl.style.opacity = '0';
            rotateEl.style.transform = 'translateY(-8px)';

            setTimeout(() => {
                phraseIdx = (phraseIdx + 1) % phrases.length;
                rotateEl.textContent = phrases[phraseIdx];
                rotateEl.style.transform = 'translateY(8px)';

                requestAnimationFrame(() => {
                    rotateEl.style.opacity = '1';
                    rotateEl.style.transform = 'translateY(0)';
                });
            }, 400);
        }, 3000);
    }

    // ─── Close Button ───
    const closeBtn = document.getElementById('ahAdClose');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            banner.style.transition = 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
            banner.style.opacity = '0';
            banner.style.transform = 'translateY(-20px) scale(0.97)';
            banner.style.maxHeight = banner.offsetHeight + 'px';
            requestAnimationFrame(() => {
                setTimeout(() => {
                    banner.style.maxHeight = '0';
                    banner.style.marginBottom = '0';
                    banner.style.padding = '0';
                    banner.style.overflow = 'hidden';
                }, 50);
                setTimeout(() => {
                    banner.classList.add('ah-ad-hidden');
                }, 550);
            });
        });
    }

    // ─── Brand & Category Clicks ───
    banner.querySelectorAll('.ah-ad-brand, .ah-ad-cat').forEach(el => {
        el.addEventListener('click', () => {
            window.open('https://avto-hisseler.az/', '_blank');
        });
    });

    // ─── Spark Particles ───
    const sparksContainer = document.getElementById('ahAdSparks');
    if (sparksContainer) {
        function createSpark() {
            const spark = document.createElement('div');
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            const size = Math.random() * 2.5 + 0.5;
            const duration = Math.random() * 2 + 1.5;
            const hue = Math.random() > 0.5 ? '30' : '45'; // orange or amber

            spark.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: hsla(${hue}, 95%, 60%, ${Math.random() * 0.6 + 0.2});
                border-radius: 50%;
                left: ${startX}%;
                top: ${startY}%;
                pointer-events: none;
                box-shadow: 0 0 ${size * 2}px hsla(${hue}, 95%, 60%, 0.3);
                animation: ahSparkFly ${duration}s ease-out forwards;
            `;
            sparksContainer.appendChild(spark);

            setTimeout(() => spark.remove(), duration * 1000);
        }

        // Add spark animation keyframes
        if (!document.getElementById('ahSparkStyle')) {
            const style = document.createElement('style');
            style.id = 'ahSparkStyle';
            style.textContent = `
                @keyframes ahSparkFly {
                    0% { opacity: 1; transform: translate(0, 0) scale(1); }
                    50% { opacity: 0.8; }
                    100% { opacity: 0; transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 40 + 10}px, -${Math.random() * 60 + 20}px) scale(0); }
                }
            `;
            document.head.appendChild(style);
        }

        // Create sparks periodically
        setInterval(createSpark, 500);
        // Initial burst
        for (let i = 0; i < 8; i++) {
            setTimeout(createSpark, i * 100);
        }
    }

    // ─── Wheel rotation on scroll ───
    const wheels = banner.querySelectorAll('.ah-ad-car-wheel');
    if (wheels.length) {
        let lastScroll = window.scrollY;
        window.addEventListener('scroll', () => {
            const delta = window.scrollY - lastScroll;
            wheels.forEach(w => {
                const current = parseFloat(w.getAttribute('data-rot') || 0);
                const newRot = current + delta * 0.5;
                w.setAttribute('data-rot', newRot);
                w.style.transform = `rotate(${newRot}deg)`;
                w.style.transformOrigin = 'center';
            });
            lastScroll = window.scrollY;
        }, { passive: true });
    }
})();
