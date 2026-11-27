# Практична робота № 4 — REST-ендпоінти на NestJS

**Виконала:** Гільманова Орина Артемівна, КН-43
**Варіант 5:** онлайн-аптека, маршрут `/medicines`

## Запуск
```bash
npm install
npm run start:dev   # http://localhost:3000
```
Запити для перевірки — у файлі `requests.http` (VS Code REST Client).

## Ендпоінти
| Метод | Маршрут | Опис | Статус |
|---|---|---|---|
| GET | /medicines?search=&limit= | список, пошук за `title`, ліміт; заголовки `X-API-Version`, `X-Service-Status` | 200 |
| GET | /medicines/:id | один запис | 200 / 404 |
| POST | /medicines | створення | 201 |
| PATCH | /medicines/:id | часткове оновлення | 200 / 404 |
| DELETE | /medicines/:id | видалення | 204 / 404 |

## Відповіді на контрольні питання

**1. Що таке Inversion of Control і як Dependency Injection реалізований у NestJS?**
IoC — принцип, за якого створенням об'єктів і їхніх залежностей керує не сам код класу, а фреймворк. У NestJS це робить IoC-контейнер: класи з `@Injectable()` реєструються як провайдери в модулі (`providers`), а залежності запитуються через конструктор (`constructor(private readonly medicinesService: MedicinesService) {}`). Nest сам створює екземпляр сервісу та передає його в контролер, керуючи життєвим циклом.

**2. Різниця між `@Module`, `@Controller` та `@Injectable`?**
`@Module` групує пов'язані контролери й провайдери в функціональний блок і описує залежності (`controllers`, `providers`, `imports`, `exports`). `@Controller` приймає HTTP-запити, маршрутизує їх і повертає відповіді. `@Injectable` позначає провайдер (зазвичай сервіс) з бізнес-логікою, який впроваджується через DI.

**3. Чому для DTO використовуються класи, а не інтерфейси?**
Інтерфейси TypeScript стираються під час компіляції й відсутні в JavaScript, тоді як класи залишаються. Завдяки цьому Nest може використовувати їх для метаданих і рантайм-валідації (наприклад, `ValidationPipe` з `class-validator`, `class-transformer`).

**4. Які декоратори витягують параметри запиту?**
`@Param('id')` — параметри маршруту (`/medicines/:id`); `@Query('search')` — query-параметри (`?search=para`); `@Body()` — тіло запиту (DTO); `@Headers('authorization')` — заголовки. Приклад: `findAll(@Query('search') search?: string)`.

**5. Який статус за замовчуванням повертають `GET`, `POST`, `DELETE`? Як змінити?**
`GET` — 200 OK, `POST` — 201 Created, `DELETE` — 200 OK. Статус змінюється декоратором `@HttpCode()`, наприклад `@HttpCode(HttpStatus.NO_CONTENT)` для `DELETE` дає 204.

**6. Як працює система обробки виключень? Що повертається при `NotFoundException`?**
У Nest є вбудований глобальний шар виключень (exception filter). Він перехоплює `HttpException` та її нащадків і формує HTTP-відповідь. Для `throw new NotFoundException('текст')` клієнт отримує статус 404 і JSON `{ "message": "текст", "error": "Not Found", "statusCode": 404 }`. Невідомі (не HTTP) помилки перетворюються на 500 Internal Server Error.

**7. Як додати кастомний заголовок через `@Header()`?**
Декоратор методу контролера: `@Header('X-API-Version', '1.0')` додає відповідний заголовок до відповіді. Можна застосовувати кілька декораторів на одному методі, як у проєкті: `X-API-Version` та `X-Service-Status`.

**8. Різниця між `PUT` та `PATCH`?**
`PUT` повністю замінює ресурс і вимагає передати всі поля; він ідемпотентний. `PATCH` оновлює лише передані поля (часткове оновлення). У проєкті використано `PATCH` з `UpdateMedicineDto`, де всі поля необов'язкові.
