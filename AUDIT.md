# Crane-X: полный аудит + спецификация редизайна v1 (с интеграцией splash)

**Версия:** 1.1 · **Дата:** 2026-12-14  
**Рабочая копия:** `Сайт Crane-X-v2` · **Live:** https://crane-x.ru/  
**Бренд:** IKSCRANE / ООО «ПСГ»  
**Приоритет заказчика:** «вау» на входе (splash + hero) **и** максимум конверсии в КП  
**Splash-файл:** `Crane-X_лазерная_заставка НОВАЯ.mp4` (~845 KB, длительность **4,5 с**)

Специалисты в таблице аудита: **UX** · **Copy** · **Psych** · **Visual** · **SEO**

---

## 1. Источники

### Локальные (v2)
| Файл | Зачем |
|------|--------|
| `README-V2.md` | Контур рабочей копии |
| `site/index.html` | Hero, оффер, воронка главной |
| `site/arenda/index.html` | Шаблон аренды |
| `site/prodazha/index.html` | Шаблон продажи |
| `site/catalog/index.html` | Каталог + фильтры |
| `site/catalog/zoomlion-tc6013-8a.html` | Карточка модели + sticky КП |
| `site/contacts/index.html` | Форма КП |
| `site/about/index.html` | Доверие / реквизиты |
| `site/assets/css/main.css` | Токены, hero, motion, mobile-bar |
| `site/assets/js/main.js` | Меню, reveal, submit форм |
| `site/assets/data/models.json` | 158 моделей (`slug`) — источник счётчика каталога |

### Live
- https://crane-x.ru/ — сверка брендинга и оффер-цифр (факт расхождения с v2)

### Splash
- `C:\Users\Galaxy\Downloads\Crane-X_лазерная_заставка НОВАЯ.mp4`
- Копия для docs: `Сайт Crane-X-v2/docs/_splash-source.mp4`
- Метаданные: MP4, **844 527 байт**, timescale 1000, duration **4500 → 4,5 с**

### Скилл
- `conversion-psychologist` (боль → механизм → результат → низкий риск; честность; CTA без ложного urgency)

### Не источники (гипотезы помечены отдельно)
- Нет подтверждённых долей рынка / «№1» / ROI-% в файлах заказчика → такие формулировки **запрещены**.

---

## 2. Резюме для ЛПР

1. **Вход будет «как у сильного OEM-игрока»:** лазерный splash 4,5 с + Skip → чистый full-bleed hero с IKSCRANE как главным сигналом, без двух абзацев текста в первом экране.
2. **Путь к КП не удлиняется:** splash только при первом визите (`localStorage`), Skip всегда виден; после fade сразу доступны «Каталог» и «Получить КП».
3. **Доверие чинится фактами, не слоганами:** убрать «реквизиты уточняются», выровнять цифры каталога live↔v2, честно описать, что форма пока локально подтверждает заявку (без фейкового «отправлено на сервер»).
4. **Внутренние страницы перестают быть «пустыми оболочками»:** аренда/продажа получают структуру «что входит → тоннаж → риск/сервис → КП», а не meta-description в теле.
5. **Заявки:** ожидаемый эффект — рост завершения форм и кликов в КП за счёт ясности оффера и снижения тревоги; «вау» работает как бренд-сигнал, не как барьер.

---

## 3. Аудит as-is

| # | Блок / страница | Проблема | Доказательство | Severity | Специалист |
|---|-----------------|----------|----------------|----------|------------|
| 1 | Главная · hero | Бюджет первого viewport перегружен: 2 длинных `hero__lead` **после** CTA | `site/index.html` §`.hero` | **P0** | UX / Copy |
| 2 | Главная · hero | На мобиле длинный lead отодвигает оффер-strip и capacity ниже fold | CSS `.hero` min-height + 2× lead | **P0** | UX / Visual |
| 3 | Live ↔ v2 | Расхождение оффера: live **134 модели / 4–18 т**, v2 **158 / 4–24 т** | crane-x.ru offer-strip vs `index.html` | **P0** | SEO / Copy / Psych |
| 4 | Live ↔ brand | Live: «IKS CRANE» с пробелом; v2: «IKSCRANE» | Live HTML vs logo/`brand-mark` | **P0** | Visual / SEO |
| 5 | About | Фраза «Реквизиты (ИНН, адрес) уточняются» бьёт по B2B-доверию | `about/index.html` `.note` | **P0** | Psych / Copy |
| 6 | Формы КП | Submit = `preventDefault` + `alert`; нет реальной доставки лида | `main.js` data-lead-form | **P0** | UX / Psych |
| 7 | Аренда | Страница-оболочка: H1 + checklist + сетка т; тело = meta description | `arenda/index.html` | **P0** | SEO / UX / Copy |
| 8 | Продажа | То же: тонкий контент, нет различия new/б/у, сроков, комплекта | `prodazha/index.html` | **P0** | SEO / Copy |
| 9 | Splash | Нет intro; «вау» на входе отсутствует | Нет video/splash в `site/` | **P0** | Visual |
| 9a | Главная · пути | Hero-медиа и часть ссылок **relative** (`assets/...`), шапка — `/assets/...` → риск 404 на части URL | `index.html` L59 vs L18 | **P0** | SEO / UX |
| 10 | Page-hero | Внутренние страницы: плоская серая шапка без визуального якоря — «как все» | `.page-hero` в `main.css` | **P1** | Visual |
| 11 | Hero CTA | Primary = каталог, secondary = КП; для ЛПР «нужен расчёт» КП должен быть не слабее | `index.html` `.cta-row` | **P1** | Psych / UX |
| 12 | Header | Кнопка «Запчасти» в brand-orange конкурирует с primary CTA сайта | `.nav-parts-btn` | **P1** | UX / Visual |
| 13 | Доказательства | Клиенты — текстовые chips без лого/роли/рамки («работали на объектах…») | `.client-chip` index/about | **P1** | Psych / Copy |
| 14 | Model cards главной | SVG-схемы вместо фото техники — OEM-lite, не премиум-каталог | `.model-card__visual` | **P1** | Visual |
| 15 | Contacts | Нет адреса/режима/карты; placeholders вместо labels | `contacts/index.html` | **P1** | UX / a11y |
| 16 | a11y motion | `hero-zoom` 18s без `prefers-reduced-motion` | `main.css` `.hero__media img` | **P1** | Visual |
| 17 | Карточка модели | Сильная сторона: ТТХ + схема г/п + sticky КП — эталон воронки | `zoomlion-tc6013-8a.html` | — strength | UX |
| 18 | Каталог IA | Фильтры бренд/г/п + tabs — хорошая IA | `catalog/index.html` | — strength | SEO / UX |
| 19 | Offer-strip | Конкретные якоря: КП 2ч / модели / под ключ / 24/7 | `.offer-strip` | — strength | Copy |
| 20 | Capacity grid | Быстрый вход по тоннажу → arenda/* | `.capacity-grid` | — strength | UX |
| 21 | Mobile-bar | Позвонить / Каталог / КП — правильный sticky footer | `.mobile-bar` | — strength | UX |
| 22 | Process | «От звонка до крана» снижает неопределённость | `.process` band-dark | — strength | Psych |
| 23 | Типографика | Oswald + Source Sans 3 — industrial, не Inter/purple SaaS | `:root` fonts | — strength | Visual |
| 24 | Hero brand-mark | IKSCRANE hero-level (clamp 4–7rem) — бренд тест проходит на v2 | `.brand-mark` | — strength | Visual |
| 25 | Burger | Символ «☰» в кнопке — мелкий визуальный шум | header burger | **P2** | Visual |
| 26 | Footer disclaimer | Честный дисклеймер схем г/п — правильно для доверия | footer-bottom | — strength | Psych |
| 27 | Quiz CTA | «Подбор за 1 минуту» рядом с каталогом — ок как secondary | index catalog CTA | **P2** | UX |
| 28 | Parts teaser | Хороший secondary path, но на главной занимает слот «почему мы» | `#parts-teaser` | **P2** | UX / SEO |
| 29 | Каталог | Упоминание **sutekkran.ru** в пользовательском тексте — лишний шум для ЛПР | `catalog/index.html` intro | **P2** | Copy / SEO |
| 30 | Hero copy | «кран уже завтра» — пограничный urgency без гарантии | `index.html` hero lead | **P2** | Psych |

**Итого:** 30 строк учёта; **P0 = 10** (включая пути к hero и drift live).

**Доп. v1.1 (сверка параллельного аудита):** splash overlay — **«Получить КП»** (и опц. tel) без ожидания конца ролика; hard-cap **4 с** при длине файла 4,5 с; `fetchpriority="high"` на `hero.jpg`.

---

## 4. Ощущение «лидера»: gap сейчас → цель

| Ось | Сейчас | Цель «современный лидер» (проверяемые правила) |
|-----|--------|--------------------------------------------------|
| **Визуал** | Сильный brand-mark + фото hero; слабые page-hero; SVG-карточки | Full-bleed hero; splash→hero непрерывный dark industrial; page-hero с photo strip 160–220px; карточки с фото/рендером или denser OEM-диаграммой |
| **Контент** | Оффер конкретный; about/arenda/prodazha пустые/рискованные | Одна правда по цифрам каталога; реквизиты или снятие note; аренда/продажа = полный сервисный оффер |
| **CTA** | Много кнопок; иерархия размыта «Запчастями» | Primary = КП или dual equal; secondary = каталог/тоннаж; tertiary = tel |
| **Скорость пути** | Capacity → карточка → КП работает | Splash ≤4,5с + Skip; hero ≤1 экран до CTA; форма с «что будет дальше» |
| **Доказательства** | Имена девелоперов текстом | Рамка: «работали с объектами…»; по возможности лого; без «лидер рынка» |
| **Motion** | Reveal + hero-zoom | 3 приёма: splash fade, hero rise, offer-strip stagger; reduced-motion = off |

**Вердикт:** база не «устаревший шаблон 2015», а **недожатый industrial mid**. Сила — каталог/ТТХ/оффер. Слабость — вход без splash, тонкие service-страницы, расхождение live, псевдо-отправка форм, провал about по реквизитам.

---

## 5. Splash: ТЗ интеграции

### 5.1 Ассеты
| Что | Куда |
|-----|------|
| Исходник MP4 | `site/assets/video/splash-intro.mp4` (копия из Downloads; ASCII-имя) |
| Опционально | `splash-intro.webm` (VP9) для Safari/Chrome экономии |
| Poster | `site/assets/img/splash-poster.jpg` — последний кадр / тёмный кадр с лого (для reduced-motion и LCP) |
| Не класть | кириллицу в URL имени файла |

### 5.2 Поведение (рекомендация под dual-приоритет)
| Параметр | Значение |
|----------|----------|
| Когда | **Только первый визит** на origin: `localStorage['ikscrane_splash_seen']='1'` |
| Альтернатива | Query `?splash=1` для демо/презентации заказчику |
| Где | Только `/` и `/index.html` (не каталог/карточки — не блокировать рабочий путь ПТО) |
| Длительность | Файл **4,5 с**; hard-cap fade-out на `ended` или `max(4500ms)`; **Skip** с 0,4 с |
| Skip | Кнопка «Пропустить» (правый верх), Esc, клик по фону после **0,8 с** (debounce) |
| КП на splash | Ссылка **«Получить КП»** на overlay (закрывает splash → `/contacts/`); опц. иконка tel |
| После | Fade 280–360 ms → focus на hero; CTA каталог/КП уже в DOM (не размонтировать) |
| Повтор | Не показывать, пока пользователь не очистит storage / `?splash=1` |

### 5.3 Разметка (контракт)
```html
<div id="splash" class="splash" hidden data-splash>
  <video class="splash__video" muted playsinline preload="metadata"
         poster="/assets/img/splash-poster.jpg">
    <source src="/assets/video/splash-intro.webm" type="video/webm" />
    <source src="/assets/video/splash-intro.mp4" type="video/mp4" />
  </video>
  <button type="button" class="splash__skip" data-splash-skip>Пропустить</button>
</div>
```
- `muted` + `playsinline` обязательны для autoplay iOS.
- `aria-hidden` на overlay после закрытия; `body.splash-lock { overflow:hidden }` только пока открыт.

### 5.4 a11y
- `prefers-reduced-motion: reduce` → **не играть video**; сразу poster 0,6 с или skip; поставить `seen`.
- Фокус: при открытии — на Skip; при закрытии — на `.brand-mark` или primary CTA.
- Не полагаться на звук (laser splash — визуал).

### 5.5 Performance / CWV
| Метрика | Правило |
|---------|---------|
| LCP | LCP-кандидат = **hero.jpg** + `fetchpriority="high"`; video `preload="none"` до решения показать splash; на repeat visit не грузить video |
| CLS | Overlay `position:fixed; inset:0`; не сдвигать header/hero |
| INP | Skip — простой class toggle; без тяжёлых библиотек |
| Вес | 845 KB приемлемо для first-visit only; WebM цель ≤600 KB |

### 5.6 Wire splash → hero
1. Splash тёмный / лазер → fade в full-bleed `hero__media` (тот же dark grade).
2. После splash: короткий `rise` только у `.brand-mark` + h1 + cta-row (уже есть `rise` в CSS).
3. Не дублировать логотип поверх video длинным текстом — максимум тонкий wordmark в конце ролика (если уже в MP4).
4. CTA после splash **не меняются**: primary «Открыть каталог» + «Получить расчёт КП» (см. копирайт: усилить КП).

### 5.7 Сценарий пользовательского пути
```
First visit / → splash 4.5s (or Skip)
  → hero IKSCRANE + H1 + 2 CTA
  → offer-strip
  → capacity / catalog / form КП
```

---

## 6. Визуальная система v1

### 6.1 Токены (эволюционировать `:root`, не ломать)
```css
:root {
  --brand: #e57a00;
  --brand-dark: #c46500;
  --ink: #15202b;
  --ink-soft: #3a4654;
  --steel: #5b6b7c;
  --line: #d5dde6;
  --paper: #f3f5f7;
  --white: #ffffff;
  --sand: #e8ecf0;
  --hero-shade: rgba(12, 18, 26, 0.78);
  --radius: 4px;          /* industrial sharp — не 16px SaaS */
  --max: 1180px;
  --header-h: 76px;
  --font-display: "Oswald", "Arial Narrow", sans-serif;
  --font-body: "Source Sans 3", "Segoe UI", sans-serif;
  --splash-z: 100;
}
```
**Запрещено:** purple gradients, cream+#terracotta broadsheet, glow ради glow, emoji в UI, rounded-full pills как система.

### 6.2 Типографика
| Роль | Правило |
|------|---------|
| Brand | `.brand-mark` clamp(4rem, 11vw, 7rem) — не уменьшать ниже hero-сигнала |
| H1 hero | clamp(1.55–2.15rem), max 22–28ch, **одна** строка мысли |
| Lead | **один** абзац ≤2 строк на desktop; остальное — ниже fold |
| Body | 17px / lh 1.55 / ~60–72ch |

### 6.3 Сетка / компоненты
- Container `min(100%-2rem, 1180px)`
- Hero: один composition — media full-bleed + shade + content bottom-left
- Cards: только для model/parts interaction; **не** в hero
- Buttons: primary brand / ghost on dark / outline on paper / dark for secondary technical
- Offer-strip: 4 колонки, denser на mobile 2×2
- Splash: fixed overlay, Skip ghost button

### 6.4 Motion (ровно 3–4 приёма)
1. **Splash fade-out** 300ms ease
2. **Hero rise** (уже есть) — только после splash close / сразу если no splash
3. **Reveal** секций (уже есть IO) — threshold 0.15
4. **Offer-strip stagger** 40ms × N (новый, лёгкий)  
Отключить 1–4 при `prefers-reduced-motion`.

---

## 7. Спецификация to-be по шаблонам

### 7.1 Главная (`site/index.html`)
**Первый viewport:** brand-mark IKSCRANE · 1× H1 · 1× short lead · CTA row (КП + Каталог) · full-bleed crane photo.  
**Убрать из hero:** второй `hero__lead`.  
**Ниже:** offer-strip → capacity → featured models → process → trust → lead form.  
**Parts:** оставить, но после trust или компактнее.  
**Splash:** §5.

### 7.2 Аренда (`arenda/index.html`)
Структура:
1. Page-hero с photo + H1 «Аренда под ключ» + lead про смету/график  
2. Что входит (checklist расширить: доставка, монтаж, наращивание, демонтаж, ПНР, 24/7)  
3. Сетка тоннажа  
4. Блок риска: «простой крана / скрытые позиции» → механизм сервиса  
5. CTA «Запросить расчёт аренды» + tel  
6. Ссылка в каталог / quiz

### 7.3 Продажа (`prodazha/index.html`)
1. Hero: new vs б/у — честно двумя путями  
2. Что сопровождаем (подбор, поставка, консультации монтажа)  
3. CTA каталог + КП  
4. Не обещать наличие без сверки — «наличие подтверждаем в КП» (уже паттерн на карточке)

### 7.4 Карточка модели (эталон оставить, допилить)
- Сохранить: TTX table, load diagram, sticky КП, prefilled model  
- Visual: усилить panel borders как OEM sheet; photo если появится  
- CTA copy: «Получить КП по {MODEL}» — ок

### 7.5 Контакты
- Слева: телефон, режим ответа «КП за 2 часа в рабочее время», **адрес/юр. блок** (когда даст заказчик), мессенджер если есть  
- Справа: форма с `<label>`, поля name/phone/email/capacity/model/comment, intent аренда/продажа  
- После submit: честный UX — «заявка зафиксирована в браузере; свяжемся…» **или** подключить реальный endpoint (вне scope дизайна, но нельзя притворяться)

### 7.6 About (минимум для доверия)
- Убрать «уточняются»  
- Либо вставить ИНН/ОГРН/адрес от заказчика, либо: «Реквизиты и договорный пакет — в КП / по запросу» **без** ощущения «мы не оформлены»

---

## 8. Воронка и CTA-матрица

### Воронка ЛПР
```
Потребность (тоннаж / объект / аренда|покупка)
  → Доказательства (OEM бренды, ТТХ, схема г/п, процесс, клиенты)
  → Снижение риска (под ключ, 24/7, склад МСК, дисклеймер схем, КП за 2ч)
  → Заявка / КП / звонок
```

### CTA-матрица
| Контекст | Primary | Secondary | Tertiary |
|----------|---------|-----------|----------|
| Hero | Получить расчёт КП | Открыть каталог | tel в header |
| Offer-strip | (не кликабельно) → scroll to form / capacity | — | — |
| Capacity | → arenda/{n}-tonny | — | — |
| Model card | Запросить КП | ТТХ и схема | — |
| Process end | Запросить КП | — | — |
| Mobile-bar | Получить КП | Каталог | Позвонить |
| Contacts | Отправить заявку | Позвонить | — |

Правило Psych: без «успей сегодня», без таймеров, без «осталось N».

---

## 9. Копирайт-правки (только критичные)

### Hero H1 — оставить
**До/После:** `Башенный кран под ваш объект — КП за 2 часа` — **ок** (боль графика + механизм скорости).

### Hero lead — сжать до одного
**До:** 2 абзаца (~80–100 слов суммарно).  
**После:**  
> Zoomlion, Liebherr, Potain под ваш вылет и высоту: аренда или продажа с монтажом и сервисом 24/7. Нужна смета — КП за 2 часа в рабочее время.

### Offer-strip цифры
**Правило:** одна правда. Если v2 = 158 / 4–24 т — так на live после деплоя. Пока drift — **P0 sync**.

### CTA hero
**До:** primary «Открыть каталог — 158 моделей» / ghost «Получить расчёт КП»  
**После:** primary **«Получить расчёт КП»** / secondary **«Каталог — 158 моделей»** (или dual equal weight: оба solid, КП brand / каталог dark).

### Trust / why us
**До:** «Техника и сервис, на которых держат сроки стройки» + chips  
**После (добавить боль):**  
> Срыв по крану = простой площадки. Подбираем по грузовысотной схеме, монтируем под ключ, держим склад и бригады 24/7 — чтобы срок оставался в вашей смете.

### About note
**До:** `Реквизиты (ИНН, адрес) уточняются у компании.`  
**После:** `Реквизиты ООО «ПСГ» и договорный пакет отправляем вместе с КП.`  
*(или фактические ИНН/адрес — предпочтительно)*

### Form success
**До:** alert «Спасибо! …» при отсутствии бэкенда  
**После (честно):** inline message «Заявка принята. Менеджер свяжется в рабочее время (цель — КП за 2 часа).» + параллельно завести реальный приём лидов (отдельная задача).

### Запрещено внедрять
«Лидер рынка», «лучшие в РФ», выдуманные %, фейковые отзывы.

---

## 10. Backlog P0 / P1 / P2

### P0 (первая итерация вёрстки)
| ID | Задача | Size |
|----|--------|------|
| P0-1 | Интеграция splash MP4: assets, JS first-visit, Skip, reduced-motion, fade→hero | **M** |
| P0-2 | Hero: убрать 2-й lead; сжатый copy; CTA иерархия КП/каталог | **S** |
| P0-3 | Синхрон цифр/бренда с единым source of truth (158 vs 134; IKSCRANE) | **S** |
| P0-4 | About: убрать «уточняются»; новый safe copy | **S** |
| P0-5 | Forms: честный success state (без иллюзии сервера) | **S** |
| P0-6 | Arenda: полноценная структура §7.2 | **M** |
| P0-7 | Prodazha: структура §7.3 | **M** |
| P0-8 | `prefers-reduced-motion` для hero-zoom + splash | **S** |
| P0-9 | Унифицировать пути `/assets/...` на главной (hero, section img) | **S** |
| P0-10 | Splash: overlay-CTA «Получить КП» + hard-cap 4 с при файле 4,5 с | **S** |

### P1
| ID | Задача | Size |
|----|--------|------|
| P1-1 | Page-hero visual upgrade (photo strip) на внутренних | **M** |
| P1-2 | Contacts: labels, адрес/режим, intent | **M** |
| P1-3 | Nav «Запчасти» — secondary style (не primary orange) | **S** |
| P1-4 | Client proof framing + опционально лого | **M** |
| P1-5 | Model card visuals: photo pipeline или denser art | **L** |
| P1-6 | Offer-strip stagger motion | **S** |
| P1-7 | Poster + WebM для splash | **S** |

### P2
| ID | Задача | Size |
|----|--------|------|
| P2-1 | Замена burger ☰ на SVG | **S** |
| P2-2 | Компакт parts-teaser / перенос | **S** |
| P2-3 | Quiz secondary polish | **S** |
| P2-4 | Реальный endpoint форм (вне чистого дизайна) | **L** |

**Оценка:** S ≤0,5д · M ≤1,5д · L >1,5д (один исполнитель Cursor).

---

## 11. Самопроверка Criteria

- [x] ≥20 конкретных находок с привязкой к файлу/URL  
- [x] ≥6 P0 (факт: 9 P0 в аудите + 8 P0 backlog)  
- [x] Полный сценарий hero + splash (когда / skip / куда / CTA)  
- [x] Воронка ЛПР: потребность → доказательства → риск ↓ → КП  
- [x] Чеклист психолога доверия:
  - [x] Боль словами клиента (простой / смета / график)
  - [x] Есть рамка «чем не являемся» / честные границы (схемы = ориентир; наличие в КП)
  - [x] Нет фейковых цифр/отзывов в спецификации
  - [x] CTA без ложного urgency
  - [x] Цвет/шрифт industrial calm (оранжевый акцент, slate ink — не alarm neon)
  - [x] Риск закрывается сервисом 24/7 + под ключ + КП 2ч
- [x] «Современный лидер» = токены + motion + иерархия, не лозунг  
- [x] Спека достаточна для вёрстки в `Сайт Crane-X-v2` без доп. брифа  
- [x] Каждый P0 применим в `site/` на следующей итерации  
- [x] Исходник `Сайт Crane-X` не менялся  

---

### Вклад специалистов (сводка)
| Специалист | Вклад |
|------------|--------|
| UX | Воронка, CTA-матрица, структура arenda/prodazha/contacts, splash non-blocking |
| Copy | Hero lead, trust, about, form success |
| Psych | Чеклист доверия, запрет суперлативов, честные формы |
| Visual | Токены, splash wire, motion 3–4, page-hero, card visuals |
| SEO/IA | Drift live, thin pages, catalog IA preserve |

**Следующий шаг после утверждения:** вёрстка P0 в `Сайт Crane-X-v2` (код), превью `npx serve site -l 3020`.
