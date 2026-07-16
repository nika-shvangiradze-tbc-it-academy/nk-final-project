# Task Manager

## პროექტის აღწერა

**Task Manager** არის თანამედროვე, რესპონსიული ვებაპლიკაცია დავალებების მართვისთვის. აპლიკაცია საშუალებას გაძლევთ შექმნათ, ნახოთ, რედაქტიროთ, წაშალოთ და დაალაგოთ დავალებები. მონაცემები ინახება ბრაუზერის `localStorage`-ში, ხოლო API-დან შეგიძლიათ ჩატვირთოთ მაგალით დავალებები.

აპლიკაცია შექმნილია მხოლოდ **HTML5**, **CSS3** და **Vanilla JavaScript**-ის გამოყენებით — ფრეიმვორქებისა და ბიბლიოთეკების გარეშე.

---

## გამოყენებული ტექნოლოგიები

| ტექნოლოგია | აღწერა |
|------------|--------|
| HTML5 | სემანტიკური მარკაპი, ფორმები, accessibility |
| CSS3 | თანამედროვე დიზაინი, Flexbox, Grid, media queries |
| Vanilla JavaScript | DOM მანიპულაცია, localStorage, Fetch API |

**არ გამოიყენება:** React, Angular, Vue, TypeScript, Bootstrap, Tailwind, jQuery ან სხვა framework/library.

---

## პროექტის სტრუქტურა

```text
├── index.html          # მთავარი HTML სტრუქტურა
├── style.css           # სტილები და რესპონსიული დიზაინი
├── README.md           # პროექტის დოკუმენტაცია
└── js/                 # JavaScript ფაილები
    ├── config.js       # მუდმივები და პარამეტრები
    ├── state.js        # აპლიკაციის მდგომარეობა (tasks მასივი)
    ├── dom.js          # DOM ელემენტების მითითებები
    ├── utils.js        # საერთო დამხმარე ფუნქციები
    ├── storage.js      # localStorage შენახვა/ჩატვირთვა
    ├── validation.js   # ფორმის ვალიდაცია
    ├── filters.js      # ძიება, ფილტრაცია, სორტირება
    ├── tasks.js        # დავალებების CRUD ოპერაციები
    ├── modal.js        # რედაქტირების modal ფანჯარა
    ├── render.js       # დავალებების ვიზუალური გამოტანა
    ├── api.js          # API-დან მონაცემების მიღება
    ├── events.js       # მოვლენების დამუშავება
    └── app.js          # აპლიკაციის ინიციალიზაცია
```

---

## ძირითადი ფუნქციონალი

### დავალებების მართვა
- ახალი დავალების დამატება (სათაური, აღწერა, პრიორიტეტი, ვადა)
- დავალების რედაქტირება (modal ფანჯარა)
- დავალების წაშლა (დადასტურებით)
- შესრულებული/შეუსრულებელი სტატუსის შეცვლა

### ძიება, ფილტრაცია და სორტირება
- რეალურ დროში ძიება სათაურში და აღწერაში
- ფილტრაცია სტატუსით (ყველა / შესრულებული / შეუსრულებელი)
- ფილტრაცია პრიორიტეტით (დაბალი / საშუალო / მაღალი)
- სორტირება: უახლესი, უძველესი, A-Z, Z-A, ვადით, პრიორიტეტით

### დამატებითი ფუნქციები
- სტატისტიკა (ყველა, შესრულებული, შეუსრულებელი, ვადაგადაცილებული)
- მიმდინარე თარიღი და დრო (ქართული ენა, ყოველ წამში განახლება)
- API დავალებების ჩატვირთვა JSONPlaceholder-დან
- ყველა შესრულებულად მონიშვნა
- შესრულებული დავალებების გასუფთავება
- ყველა დავალების გასუფთავება
- ვადაგადაცილებული დავალებების ვიზუალური მონიშვნა

### ვალიდაცია
- სათაური: სავალდებულო, მინ. 3, მაქს. 100 სიმბოლო
- აღწერა: მაქს. 300 სიმბოლო
- ვადა: წარსული თარიღის არჩევა აკრძალულია
- შეცდომის შეტყობინებები ველის ქვემოთ

---

## პროექტის გაშვების ინსტრუქცია

1. ჩამოტვირთეთ პროექტი.
2. გახსენით პროექტის საქაღალდე.
3. გაუშვით `index.html` ბრაუზერში (ორმაგი დაწკაპუნება ან drag & drop).

### Live Server-ის გამოყენება (რეკომენდებული)

Fetch API-ის უკეთესი მუშაობისთვის და CORS პრობლემების თავიდან ასაცილებლად, გირჩევთ პროექტის გაშვება **Live Server**-ით:

- **VS Code / Cursor:** დააინსტალირეთ „Live Server" გაფართოება → მარჯვენა ღილაკი `index.html`-ზე → „Open with Live Server"
- **ან** ტერმინალიდან: `npx serve .` ან `python -m http.server`

---

## API-ის მისამართი

```
https://jsonplaceholder.typicode.com/todos?_limit=5
```

„API დავალებების ჩატვირთვა" ღილაკზე დაჭერისას აპლიკაცია ამ მისამართიდან იღებს 5 დავალებას და გარდაქმნის პროექტის ფორმატში. ერთი და იგივე API დავალება მრავალჯერ არ ემატება.

---

## localStorage-ის გამოყენება

| პარამეტრი | მნიშვნელობა |
|-----------|-------------|
| Key | `taskManagerTasks` |
| ფორმატი | JSON (მასივი task ობიექტების) |
| შენახვა | `JSON.stringify()` |
| წაკითხვა | `JSON.parse()` |
| შეცდომების დამუშავება | `try/catch` |

გვერდის განახლების შემდეგ მომხმარებლის დავალებები ინახება და აღდგება.

### დავალების ობიექტის სტრუქტურა

```javascript
{
  id: 1,                              // უნიკალური ID (Date.now() ან "api-{id}")
  title: "დავალების სათაური",
  description: "დავალების აღწერა",
  priority: "medium",                 // "low" | "medium" | "high"
  completed: false,
  createdAt: "2026-07-16T10:30:00.000Z",
  dueDate: "2026-07-20",              // ან "" თუ არ არის
  source: "local"                     // "local" | "api"
}
```

---

## JavaScript-ის გამოყენებული მეთოდები და ფუნქციები

### მასივის მეთოდები
- `push()` — დავალების დამატება
- `filter()` — ფილტრაცია, წაშლა
- `find()` — კონკრეტული დავალების ძებნა
- `map()` — ყველას შესრულებულად მონიშვნა
- `sort()` — სორტირება (მასივის ასლზე)
- `includes()` — ძიება ტექსტში
- `forEach()` — იტერაცია

### DOM API
- `document.querySelector()` / `querySelectorAll()`
- `document.createElement()`
- `appendChild()` / `append()`
- `classList.add()` / `toggle()` / `remove()`
- `textContent`
- `dataset`
- `addEventListener()`

### სხვა
- `Date`, `toLocaleDateString()`, `toLocaleTimeString()`
- `localStorage`, `JSON.stringify()`, `JSON.parse()`
- `setInterval()`, `setTimeout()`
- `fetch()`, `async/await`, `try/catch/finally`
- `confirm()`, `trim()`, `toLowerCase()`
- Template literals, arrow functions, ternary operator

### ძირითადი ფუნქციები

| ფუნქცია | დანიშნულება |
|---------|-------------|
| `loadTasksFromLocalStorage()` | მონაცემების ჩატვირთვა |
| `saveTasksToLocalStorage()` | მონაცემების შენახვა |
| `validateTaskForm()` | ფორმის ვალიდაცია |
| `addTask()` | ახალი დავალების დამატება |
| `renderTasks()` | სიის დინამიკური გამოტანა |
| `getFilteredTasks()` | ფილტრაცია |
| `getSortedTasks()` | სორტირება |
| `toggleTaskStatus()` | სტატუსის შეცვლა |
| `deleteTask()` | წაშლა |
| `openEditModal()` / `closeEditModal()` | რედაქტირების modal |
| `updateTask()` | განახლება |
| `updateStatistics()` | სტატისტიკა |
| `updateCurrentDateTime()` | თარიღი და დრო |
| `fetchApiTasks()` | API მონაცემები |
| `showNotification()` | შეტყობინებები |
| `initializeApp()` | აპლიკაციის ინიციალიზაცია (`app.js`) |

### JavaScript ფაილების განაწილება

| ფაილი | პასუხისმგებლობა |
|-------|-----------------|
| `config.js` | `STORAGE_KEY`, `PRIORITY_LABELS`, `API_URL` |
| `state.js` | `tasks` მასივი, `notificationTimeout` |
| `dom.js` | ყველა DOM ელემენტის მითითება |
| `utils.js` | თარიღი, შეტყობინებები, `formatDate`, `isTaskOverdue` |
| `storage.js` | `saveTasksToLocalStorage`, `loadTasksFromLocalStorage` |
| `validation.js` | `validateTaskForm`, `clearFormErrors` |
| `filters.js` | `getFilteredTasks`, `getSortedTasks` |
| `tasks.js` | დამატება, წაშლა, განახლება, bulk ოპერაციები |
| `modal.js` | `openEditModal`, `closeEditModal` |
| `render.js` | `renderTasks`, `createTaskCard`, `updateStatistics` |
| `api.js` | `fetchApiTasks`, API მონაცემების გარდაქმნა |
| `events.js` | `setupEventListeners`, event delegation |
| `app.js` | `initializeApp` — აპლიკაციის გაშვება |

---

## რესპონსიული დიზაინი

აპლიკაცია მორგებულია სამ ძირითად ეკრანზე:

- **Desktop** — სრული განლაგება, 4 სვეტიანი სტატისტიკა
- **Tablet** (≤768px) — 2 სვეტიანი სტატისტიკა, ვერტიკალური კონტროლები
- **Mobile** (≤480px) — კომპაქტური განლაგება, სრული სიგანის ღილაკები

---

## შესაძლო სამომავლო გაუმჯობესებები

- მომხმარებლის ავტორიზაცია და სერვერული შენახვა
- კატეგორიები და ტეგები დავალებებისთვის
- Drag & Drop სორტირება
- Dark mode თემა
- დავალებების ექსპორტი (JSON, CSV)
- შეტყობინებები ვადის მოახლოებისას
- PWA მხარდაჭერა (ოფლაინ რეჟიმი)
- მრავალენოვანი ინტერფეისი

---

## ავტორი

პროექტი შექმნილია სასწავლო მიზნებისთვის — HTML, CSS და JavaScript-ის პრაქტიკული გამოყენების დემონსტრაცია.

**Task Manager** © 2026
