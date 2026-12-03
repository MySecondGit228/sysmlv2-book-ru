# Terminology Glossary — SysML v2 / KerML

> **Purpose.** This glossary records the translation strategy for key terms used
> throughout The SysML v2 Book EN/RU Edition. It is a living document: terms are
> added as encountered and reviewed during translation.
>
> **Scope.** Terms are drawn from the OMG SysML v2 specification, the OMG KerML
> specification, and established systems engineering / MBSE practice in Russian.
>
> **Disclaimer.** Translations of formal metamodel terms are editorial
> interpretations, not official OMG terminology. Where the Russian rendering is
> ambiguous, the English term is retained with a Russian explanation.

## Legend

| Стратегия | Значение |
|---|---|
| Translate | Использовать устоявшийся русский эквивалент |
| Bilingual | Использовать русский термин + английский в скобках (при первом значимом упоминании) |
| Keep English | Сохранить английский термин с пояснением на русском |
| Syntax | Сохранить оригинальный формальный синтаксис (ключевые слова, идентификаторы) |

## Glossary table

| English term | Русский эквивалент | Стратегия | Определение и контекст | Источник | Примечание |
|---|---|---|---|---|---|
| requirement | требование | Translate | Условие или способность, описывающую необходимую функциональность или ограничения системы | SysML v2 §3 | Устоявшийся термин |
| constraint | ограничение | Translate | Условие, которое должно быть выполнено | SysML v2 §3 | Устоявшийся термин |
| model | модель | Translate | Абстрактное представление системы | SysML v2 §3 | Устоявшийся термин |
| namespace | пространство имён | Translate | Именованная область видимости для элементов модели | SysML v2 §3 | Устоявшийся термин |
| architecture | архитектура | Translate | Структурная организация системы | SysML v2 §3 | Устоявшийся термин |
| verification | верификация | Translate | Процесс проверки того, что продукт соответствует заданным требованиям | SysML v2 §3 | Также: «проверка», но «верификация» точнее |
| validation | валидация | Translate | Процесс проверки того, что продукт удовлетворяет потребностям пользователя | SysML v2 §3 | Также: «подтверждение», но «валидация» устоялось |
| definition | определение (Definition) | Bilingual | Декларация переиспользуемого типа; ключевое слово: `<keyword> def` | SysML v2 §8.2.2.6, KerML §8.2.2 | Формальное понятие метамодели |
| usage | использование (Usage) | Bilingual | Размещение типа в конкретном контексте; ключевое слово: `<keyword> <name> : <Type>` | SysML v2 §8.2.2.6, KerML §8.2.2 | Формальное понятие метамодели |
| part definition | определение части (part def) | Bilingual | Определение структурного компонента; ключевое слово: `part def` | SysML v2 §8.2.2.6 | Синтаксис: `part def Name { ... }` |
| part usage | использование части (part) | Bilingual | Экземпляр части внутри контейнера; ключевое слово: `part` | SysML v2 §8.2.2.6 | Синтаксис: `part name : Type` |
| item definition | определение элемента (item def) | Bilingual | Определение элемента, который течёт, потребляется или производится; ключевое слово: `item def` | SysML v2 §8.2.2.6 | Отличается от part: элемент — это «материя», а не «компонент» |
| item usage | использование элемента (item) | Bilingual | Экземпляр элемента в контексте потока или поведения | SysML v2 §8.2.2.6 | |
| action definition | определение действия (action def) | Bilingual | Определение поведенческой трансформации; ключевое слово: `action def` | SysML v2 §8.2.2.6 | |
| action usage | использование действия (action) | Bilingual | Экземпляр действия в последовательности; ключевое слово: `action` | SysML v2 §8.2.2.6 | |
| state definition | определение состояния (state def) | Bilingual | Определение режима или состояния системы; ключевое слово: `state def` | SysML v2 §8.2.2.6 | |
| state usage | использование состояния (state) | Bilingual | Экземпляр состояния в состоянии системы; ключевое слово: `state` | SysML v2 §8.2.2.6 | |
| port definition | определение порта (port def) | Bilingual | Определение точки взаимодействия; ключевое слово: `port def` | SysML v2 §8.2.2.6 | |
| port usage | использование порта (port) | Bilingual | Экземпляр порта; ключевое слово: `port` | SysML v2 §8.2.2.6 | |
| attribute | атрибут | Translate | Свойство с типом; ключевое слово: `attribute` | SysML v2 §8.2.2.6 | |
| feature | признак (Feature) | Bilingual | Базовый метакласс для элементов, которые могут иметь тип, подмножество, переопределение | KerML §8.2 | Ключевое понятие KerML |
| feature membership | членство признака (Feature Membership) | Bilingual | Механизм добавления признака в контейнер; ключевое слово: `feature` | KerML §8.2.2.2 | Отличается от обычного membership |
| ownership | владение (Ownership) | Bilingual | Отношение владения элементом; определяет, кто является owning membership | KerML §8.2 | Формальное понятие KerML |
| owning membership | владеемое членство (Owning Membership) | Bilingual | Членство, которое владеет своим owned element | KerML §8.2 | |
| typing | типизация (Typing) | Builtin | Отношение, при котором один элемент является типом другого | KerML §8.2.4 | Ключевое слово: `: Type` |
| specialisation | специализация (Specialization) | Bilingual | Отношение, при котором один классификатор наследует признаки другого; ключевое слово: `specializes` | SysML v2 §8.2.2.6, KerML §8.2.4 | |
| redefinition | переопределение (Redefinition) | Bilingual | Замена или расширение признака супертипа; ключевое слово: `redefines` | KerML §8.2.4 | |
| subsetting | подмножество (Subsetting) | Builtin | Ограничение признака только подмножеством признаков супертипа; ключевое слово: `subsets` | KerML §8.2.4 | |
| conjugation | конъюгация (Conjugation) | Builtin | Изменение направления направления порта; ключевое слово: `conjugated` | SysML v2 §8.2.2.6 | |
| multiplicity | кратность (Multiplicity) | Builtin | Диапазон допустимых количественных значений | SysML v2 §3 | |
| succession | преемственность (Succession) | Builtin | Отношение порядка между событиями или состояниями | SysML v2 §8.2.2.6 | |
| binding | связывание (Binding) | Builtin | Связывание вывода одного элемента с входом другого; ключевое слово: `->` | SysML v2 §8.2.2.6 | |
| item flow | поток элемента (Item Flow) | Builtin | Перемещение элемента между портами; ключевое слово: `→` | SysML v2 §8.2.2.6 | |
| classifier | классификатор (Classifier) | Builtin | Классифицирующий элемент, определяющий тип | KerML §8.2 | |
| type | тип (Type) | Builtin | Базовый метакласс для всех классифицируемых элементов | KerML §8.2 | |
| class | класс (Class) | Builtin | Набор признаков с общей семантикой | KerML §8.2 | |
| structure | структура (Structure) | Builtin | Организация элементов и их отношений | SysML v2 §3 | |
| behavior | поведение (Behavior) | Builtin | Описание того, что делает система | SysML v2 §3 | |
| occurrence | экземпляр (Occurrence) | Builtin | Конкретное воплощение типа в определённом контексте | KerML §8.2 | |
| individual | индивидуум (Individual) | Builtin | Экземпляр, не являющийся частью композиции | KerML §8.2 | |
| package | пакет (Package) | Builtin | Пространство имён для группировки элементов; ключевое слово: `package` | SysML v2 §8.2.2.1 | |
| import | импорт (Import) | Builtin | Механизм видимости элементов из другого пакета; ключевое слово: `import` | SysML v2 §8.2.2.1 | |
| expression | выражение (Expression) | Builtin | Вычислимое условие или формула | SysML v2 §8.2.2.6 | |
| constraint block | блок ограничения | Keep English | SysML v1 термин; в SysML v2 используется `constraint` через `assert` / `require` | SysML v2 | Упоминание в контексте миграции |
| enumeration | перечисление (Enumeration) | Builtin | Тип с фиксированным набором значений; ключевое слово: `enum def` | SysML v2 §8.2.2.6 | |
| interface | интерфейс (Interface) | Builtin | Набор портов и направлений для взаимодействия | SysML v2 §8.2.2.6 | |
| direction | направление | Translate | Направление потока через порт: `in`, `out`, `inout` | SysML v2 §8.2.2.6 | Ключевые слова: `in`, `out`, `inout` |
| direction in | направление in | Syntax | Входной порт | SysML v2 §8.2.2.6 | Формальное ключевое слово |
| direction out | направление out | Syntax | Выходной порт | SysML v2 §8.2.2.6 | Формальное ключевое слово |
| direction inout | направление inout | Syntax | Двунаправленный порт | SysML v2 §8.2.2.6 | Формальное ключевое слово |
| standard library | стандартная библиотека | Translate | Набор типов, определённых спецификацией (ScalarValues, ISQ и др.) | SysML v2 Clause 9 | |
| scalar type | скалярный тип | Translate | Базовый числовой или строковый тип (Real, Integer, Boolean, String) | SysML v2 §9.2 | |
| metadata | метаданные | Translate | Данные о данных; аннотации моделей | SysML v2 | |
| view | представление (View) | Builtin | Конфигурация отображения модели | SysML v2 | |
| snapshot | снимок (Snapshot) | Builtin | Моментальное состояние модели в определённый момент времени | SysML v2 | |
| time slice | среза времени (Time Slice) | Builtin | Значение элемента в определённый момент времени | SysML v2 | |
| occurrence | экземпляр (Occurrence) | Builtin | Конкретное воплощение типа | KerML §8.2 | |
| relationship kind | вид отношения | Keep English | Классификация отношений метамодели | SysML v2 Appendix G | Термин из справочного приложения |
| element kind | вид элемента | Keep English | Классификация элементов метамодели | SysML v2 Appendix G | Термин из справочного приложения |
| diagnostic code | диагностический код | Translate | Код ошибки или предупреждения инструмента | SysML v2 Appendix F | |
| lexical rule | лексическое правило | Translate | Правила лексического анализа текста модели | SysML v2 Appendix H | |
| review checklist | чек-лист проверки | Translate | Список проверок качества модели | SysML v2 Appendix I | |
| kpar | .kpar | Syntax | Архив проекта SysML v2 | SysML v2 §2 | Формат файла, не переводится |
| .sysml | .sysml | Syntax | Расширение файла текстовой модели SysML v2 | SysML v2 §2 | Формат файла, не переводится |
| package | пакет | Translate | Пространство имён модели | SysML v2 §8.2.2.1 | |
| nested membership | вложенное членство | Translate | Элемент, принадлежащий контейнеру напрямую | KerML §8.2.2 | |
| owned element | владеемый элемент | Translate | Элемент, принадлежащий через owning membership | KerML §8.2 | |
| member | член (Membership) | Builtin | Элемент, добавленный в контейнер | KerML §8.2.2 | |
| member declaration | объявление члена (Member Declaration) | Builtin | Декларация члена в определении | KerML §8.2.2.2 | |
| feature chain | цепочка признаков | Keep English | Цепочка переопределений или подмножеств | KerML §8.2.4 | |
| feature chain | цепочка признаков | Keep English | Цепочка переопределений или подмножеств | KerML §8.2.4 | |
| nominal | именованный | Translate | Именованная ссылка на тип | KerML §8.2.4 | |
| actual | фактический | Translate | Фактическое использование типа | KerML §8.2.4 | |
| parameter | параметр | Translate | Именованный аргумент действия или функции | SysML v2 | |
| parameter direction | направление параметра | Translate | `in`, `out`, `inout` для параметров | SysML v2 | |
| invocation | вызов | Translate | Вызов действия | SysML v2 | |
| invocation usage | использование вызова | Keep English | Экземпляр вызова действия | SysML v2 | Термин из языка |
| sequence | последовательность | Translate | Порядок выполнения действий | SysML v2 | |
| sequence statement | оператор последовательности | Translate | Синтаксическая конструкция последовательности | SysML v2 | |
| action sequence | последовательность действий | Translate | Поведенческая конструкция | SysML v2 | |
| action usage | использование действия | Builtin | Экземпляр действия | SysML v2 §8.2.2.6 | |
| action definition | определение действия | Builtin | Определение поведенческой трансформации | SysML v2 §8.2.2.6 | |
| state machine | конечный автомат | Translate | Модель состояний и переходов | SysML v2 | |
| initial | начальный | Translate | Начальное состояние | SysML v2 | |
| final | конечный | Translate | Конечное состояние | SysML v2 | |
| transition | переход | Translate | Связь между состояниями | SysML v2 | |
| guard | условие перехода (Guard) | Builtin | Условие, разрешающее переход | SysML v2 | |
| trigger | триггер | Translate | Событие, инициирующее переход | SysML v2 | |
| payload | полезная нагрузка | Keep English | Данные, передаваемые через поток | SysML v2 | |
| assertion | утверждение | Translate | Проверка условия; ключевое слово: `assert` | SysML v2 | |
| requirement | требование | Translate | Условие или способность системы | SysML v2 | |
| verification case | случай верификации | Translate | Конкретная проверка выполнения требования | SysML v2 | |
| stakeholder | заинтересованная сторона | Translate | Лицо или организация, имеющая интерес к системе | SysML v2 | |
| stakeholder requirement | требование заинтересованной стороны | Translate | Требование, сформулированное заинтересованной стороной | SysML v2 | |
| satisfaction | удовлетворение | Translate | Связь между требованием и элементом, который его удовлетворяет | SysML v2 | |
| verification method | метод верификации | Translate | Способ проверки требования | SysML v2 | |
| analysis | анализ | Translate | Вычислительная проверка свойств модели | SysML v2 | |
| physics-aware simulation | физически осознанное моделирование | Translate | Симуляция с учётом физических законов | SysML v2 Appendix E | |
| physics domain | физическая область | Translate | Область физики (механика, термодинамика и т.д.) | SysML v2 Appendix E | |
| flow connection | поток связи | Keep English | Связь между портами для передачи элементов | SysML v2 | |
| flow direction | направление потока | Keep English | Направление передачи элемента через связь | SysML v2 | |
| workbench | рабочая среда | Keep English | Термин инструмента sysml-rs | sysml-rs docs | |
| workspace | рабочее пространство | Translate | Группа проектов в sysml-rs | sysml-rs docs | |
| project | проект | Translate | Единица организации моделей в sysml-rs | sysml-rs docs | |
| dependency | зависимость | Translate | Зависимость проекта от библиотеки | sysml-rs docs | |
| library | библиотека | Translate | Переиспользуемая коллекция определений | SysML v2 | |
| language pack | языковой пакет | Keep English | Машинно-читаемый индекс языковых концепций sysml-rs | sysml-rs docs | |
| spec drop | выпуск спецификации | Keep English | Конкретная версия спецификации, используемая для генерации | sysml-rs docs | |
| textual notation | текстовая нотация | Translate | Текстовое представление модели | SysML v2 §8.2.2 | |
| graphical notation | графическая нотация | Translate | Графическое представление модели | SysML v2 §8.2.3 | |
| abstract syntax | абстрактный синтаксис | Translate | Метамодель элементов и отношений | SysML v2 §2 | |
| concrete syntax | конкретный синтаксис | Translate | Текстовое или графическое представление | SysML v2 §2 | |
| normative | нормативный | Translate | Имеющий силу спецификации | SysML v2 §2 | |
| conformance | соответствие | Translate | Уровень поддержки инструмента | SysML v2 §2 | |
| abstract syntax conformance | соответствие абстрактному синтаксису | Translate | Базовое требование к инструменту | SysML v2 §2 | |
| model interchange conformance | соответствие обмену моделями | Translate | Поддержка формата .kpar | SysML v2 §2 | |
| textual notation conformance | соответствие текстовой нотации | Translate | Поддержка текстового синтаксиса | SysML v2 §2 | |
| graphical notation conformance | соответствие графической нотации | Translate | Поддержка графического синтаксиса | SysML v2 §2 | |
| migration | миграция | Translate | Переход от SysML v1 к SysML v2 | SysML v2 Appendix B | |
| stereotype | стереотип | Translate | Расширение метамодели | SysML v1 / KerML | |
| profile | профиль | Translate | Набор стереотипов | SysML v1 | |
| sysml-rs | sysml-rs | Syntax | Инструмент для работы с SysML v2 на Rust | https://github.com/RickyMillar/sysml-rs | |

## Terms to verify against OMG specifications

These terms are marked for verification when the official OMG specification
text becomes accessible:

| English term | Tentative Russian | Status |
|---|---|---|
| Feature Membership | членство признака | Needs verification |
| Owning Membership | владеемое членство | Needs verification |
| Feature Typing | типизация признака | Needs verification |
| Conjugation | конъюгация | Needs verification |
| Individual | индивидуум | Needs verification |
| Occurrence | экземпляр | Needs verification |
| Succession | преемственность | Needs verification |

## Notes on translation strategy

1. **Category A (Translate)** — terms with well-established Russian equivalents
   in systems engineering and software engineering practice.

2. **Category B (Bilingual)** — formal SysML v2 / KerML metamodel terms.
   The Russian translation is provided alongside the English term, especially
   on first significant usage and when explaining semantics.

3. **Category C (Keep English)** — terms without adequate Russian equivalents,
   or terms where the English better conveys the formal concept. Explained
   in Russian on first usage.

4. **Category D (Syntax)** — formal syntax keywords, identifiers, file
   extensions, library names, and tool-specific terms. Never translated.
