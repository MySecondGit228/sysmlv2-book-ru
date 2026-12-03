# Постройте первую модель

В этой главе вы построите модель кофемашины с пустого файла. К концу у вас
будет типизированная многоопределённая модель с атрибутами и импортами — и вы
поймёте основные концепции SysML v2 через построение, а не через чтение
определений.

Создайте файл с именем `coffee_machine.sysml` и следуйте инструкциям. После
каждого шага вы можете запустить `sysml check coffee_machine.sysml` для
проверки вашей модели.

Вам не нужен инструмент, чтобы следовать главе — достаточно читать модели.
Если вы хотите запускать команды, [Приложение D](appendix-d-zametki-po-instrumentam.md)
объясняет, как получить бинарный файл `sysml`; это сборка из исходного кода,
а не установка из пакета, поэтому имеет смысл настроить её до начала, а не
посередине.

Готовая версия всего, что строит эта книга, уже есть на диске, в каталоге
`examples/coffee-machine/`. [Глава 11](ch11-polnaya-model-sistemy.md)
сопоставляет каждый файл с соответствующей главой. Заглядывать внутрь
разрешается.

## Шаг 1: Пустой пакет

Каждая модель SysML v2 живёт внутри пакета. Пакет — это пространство имён,
которое группирует связанные элементы модели и даёт им дом.

Введите это в ваш файл:

```sysml
package CoffeeMachineDomain {
}
```

Это валидная модель. Она пока ничего не описывает, но успешно парсится и
проходит проверку. Пакет без содержимого — как пустой каталог: место,
ждущее наполнения.

Запустите `sysml check` и убедитесь, что ошибок нет.

## Шаг 2: Первое определение

Теперь добавьте что-нибудь внутри пакета. В SysML v2 **определение (Definition)**
объявляет переиспользуемый тип — чертёж того, что может существовать в вашей
системе.

```sysml
package CoffeeMachineDomain {
    part def Grinder;
}
```

`part def Grinder` говорит: существует вид вещей под названием `Grinder`. Это
**определение части (part definition)** — тип структурного компонента. Вы ещё
не разместили кофилку ни в одном месте. Вы лишь сказали, что кофилки существуют
как концепт в вашем домене.

Ключевое слово `part def` — это то, как SysML v2 записывает «определить тип
компонента». Вы увидите этот паттерн повсюду: `<keyword> def <Name>`.

## Шаг 3: Использование внутри определения

Само по себе определение — просто тип. Чтобы сказать, что кофемашина *содержит*
кофилку, вы создаёте **использование (Usage)** этого типа внутри другого
определения:

```sysml
package CoffeeMachineDomain {
    part def Grinder;

    part def CoffeeMachine {
        part grinder : Grinder;
    }
}
```

`part grinder : Grinder` говорит: внутри `CoffeeMachine` есть часть под
названием `grinder`, и она типа `Grinder`. Это **типизированное использование**
— самый фундаментальный паттерн в SysML v2.

Обратите внимание на разницу:
- `part def Grinder` — определяет тип (заглавная буква, без двоеточия)
- `part grinder : Grinder` — использует этот тип в контексте (строчное имя,
  двоеточие, имя типа)

Это разделение определение/использование — механизм, с помощью которого SysML v2
обеспечивает переиспользуемость моделей. Вы определяете тип один раз, затем
используете его везде, где нужно.

## Шаг 4: Добавление определений

Кофемашине нужно больше, чем одна кофилка. Добавьте варочный блок и резервуар
для воды:

```sysml
package CoffeeMachineDomain {
    part def Grinder;
    part def Brewer;
    part def WaterTank;

    part def CoffeeMachine {
        part grinder : Grinder;
        part brewer : Brewer;
        part waterTank : WaterTank;
    }
}
```

Запустите `sysml check`. Ошибок нет. Модель теперь говорит: `CoffeeMachine`
состоит из трёх подсистем, каждая со своей именованной ролью.

Вот как эта модель выглядит на интерактивной общей диаграмме видов. Каждое
определение отображается как именованный блок со своим стереотипом —
`«part definition»`, `«item definition»` и так далее. Перетаскивайте и
масштабируйте для изучения:

<iframe src="viewer/embed.html?src=fixtures/definitions-general.json&amp;theme=light" title="Интерактивная общая диаграмма определений CoffeeMachineDomain" class="diagram-viewer" style="min-height:350px"></iframe>
<div class="diagram-caption">Определения CoffeeMachineDomain: Grinder, Brewer, WaterTank, CoffeeMachine, items и GrindSetting.</div>

Обратите внимание, что каждое определение независимо. `Grinder` ничего не знает
о `Brewer`. Они встречаются только внутри `CoffeeMachine`, где каждое имеет
именованное использование. Это разделение намеренное — оно сохраняет
определения переиспользуемыми в разных контекстах.

## Шаг 5: Атрибуты и импорты

Определения без свойств — просто имена. Чтобы сделать модель полезной, добавьте
**атрибуты (attributes)** — измеряемые или настраиваемые свойства каждого
компонента.

Атрибутам нужны типы. SysML v2 предоставляет встроенные скалярные типы, такие
как `Real`, `Integer`, `Boolean` и `String`, в библиотеке `ScalarValues`.
Чтобы их использовать, нужен импорт:

```sysml
package CoffeeMachineDomain {
    import ScalarValues::*;

    part def Grinder {
        attribute grindSize : Real;
    }

    part def Brewer {
        attribute waterTemp : Real;
        attribute brewPressure : Real;
    }

    part def WaterTank {
        attribute currentLevel : Real;
        attribute maxCapacity : Real;
    }

    part def CoffeeMachine {
        part grinder : Grinder;
        part brewer : Brewer;
        part waterTank : WaterTank;
        attribute serialNumber : String;
    }
}
```

Произошло несколько вещей:

- `import ScalarValues::*` подтягивает все скалярные типы в область видимости.
  `::*` означает «импортировать всё из этого пакета». Без этой строки `Real`
  и `String` были бы неразрешёнными именами.
- Каждое определение теперь имеет члены `attribute`. Атрибут — это свойство с
  типом: `attribute grindSize : Real` говорит, что кофилка имеет числовую
  настройку размера помола.
- Сама `CoffeeMachine` имеет атрибут `serialNumber`. Определения могут иметь
  как использования частей (компоненты), так и использования атрибутов
  (свойства).

Запустите `sysml check` снова. Если вы забудете строку импорта, вы увидите
ошибки вроде «unresolved name: Real». Эта ошибка точно указывает, чего не
хватает — добавьте импорт, и ошибки исчезнут.

## Шаг 6: Элементы — то, что течёт

Не всё в системе является структурным компонентом. Некоторые вещи потребляются,
производятся или передаются. В SysML v2 это **элементы (items)**.

Кофемашина работает с водой, кофейными зёрнами и сваренным кофе. Это не части
машины — они проходят через неё.

```sysml
package CoffeeMachineDomain {
    import ScalarValues::*;

    // Items: things that flow through the system
    item def Water;
    item def CoffeeBeans;
    item def BrewedCoffee;

    // Parts: structural components
    part def Grinder {
        attribute grindSize : Real;
    }

    part def Brewer {
        attribute waterTemp : Real;
        attribute brewPressure : Real;
    }

    part def WaterTank {
        attribute currentLevel : Real;
        attribute maxCapacity : Real;
    }

    part def CoffeeMachine {
        part grinder : Grinder;
        part brewer : Brewer;
        part waterTank : WaterTank;
        attribute serialNumber : String;
    }
}
```

`item def Water` похож на `part def Grinder`, но сигнализирует о другом
намерении. Части — это компоненты, которые вы собираете в структуру. Элементы
— это вещи, которые перемещаются, потребляются или производятся. Различие
имеет значение, когда вы моделируете поведение и потоки в следующих главах.

Строки `//` — это комментарии. Они игнорируются проверщиком, но помогают
читателям ориентироваться в модели.

## Шаг 7: Перечисление

Некоторые свойства имеют фиксированный набор допустимых значений. Размер помола
может быть `Fine`, `Medium` или `Coarse`. SysML v2 моделирует это с помощью
**перечисления (enumeration)**:

```sysml
package CoffeeMachineDomain {
    import ScalarValues::*;

    // Items
    item def Water;
    item def CoffeeBeans;
    item def BrewedCoffee;

    // Enumerations
    enum def GrindSetting {
        fine;
        medium;
        coarse;
    }

    // Parts
    part def Grinder {
        attribute grindSize : GrindSetting;
    }

    part def Brewer {
        attribute waterTemp : Real;
        attribute brewPressure : Real;
    }

    part def WaterTank {
        attribute currentLevel : Real;
        attribute maxCapacity : Real;
    }

    part def CoffeeMachine {
        part grinder : Grinder;
        part brewer : Brewer;
        part waterTank : WaterTank;
        attribute serialNumber : String;
    }
}
```

`enum def GrindSetting` определяет тип ровно с тремя значениями. Атрибут
`Grinder` теперь использует `GrindSetting` вместо `Real`, что точнее — рецензент
может увидеть, какие значения допустимы.

## Что вы построили

При расширенных определениях вы видите каждый атрибут внутри каждого
определения части. Обратите внимание, как `CoffeeMachine` содержит типизированные
использования других частей, и каждое определение части перечисляет свои
атрибуты:

<iframe src="viewer/embed.html?src=fixtures/definitions-general-expanded.json&amp;theme=light" title="Интерактивная расширенная общая диаграмма определений CoffeeMachineDomain" class="diagram-viewer" style="min-height:450px"></iframe>
<div class="diagram-caption">Расширенные определения CoffeeMachineDomain, включая типизированные использования частей и атрибуты.</div>

Отойдите назад и посмотрите, что у вас получилось. Примерно за 40 строк вы
имеете:

- **Пакет (package)**, организующий модель
- **Определения частей (part definitions)** для трёх подсистем (Grinder,
  Brewer, WaterTank) и кофемашины верхнего уровня
- **Определения элементов (item definitions)** для того, что течёт (Water,
  CoffeeBeans, BrewedCoffee)
- **Перечисление (enumeration)** для ограниченного набора значений (GrindSetting)
- **Атрибуты (attributes)** на каждом определении, типизированные скалярными
  значениями или перечислениями
- **Типизированные использования (typed usages)**, которые собирают подсистемы
  в машину
- **Импорт (import)**, подтягивающий скалярные типы в область видимости

Это уже полезная структурная модель. Рецензент может увидеть, из чего состоит
система, какие свойства имеет каждый компонент и как компоненты связаны.

## Что дальше

Эта модель — основа для остальной книги. Каждая глава будет её расширять:

- [Глава 3](ch03-definitions-i-usages.md) формализует паттерн определение/использование, который вы здесь применяли.
- [Глава 4](ch04-pakety-i-importy.md) показывает, как разбить эту модель на несколько файлов.
- [Глава 5](ch05-struktura.md) добавляет порты — точки взаимодействия, где компоненты соединяются.
- [Глава 6](ch06-soedineniya-i-interfeysy.md) соединяет компоненты вместе.
- [Глава 7](ch07-deystviya.md) добавляет поведение: что делает машина, когда вы нажимаете «варить».
- [Глава 8](ch08-sostoyaniya.md) добавляет режимы работы: простой, варка, очистка, ошибка.
- [Глава 9](ch09-vyrazheniya-i-ogranicheniya.md) добавляет проверяемую логику: диапазоны температур, блокировки безопасности.
- [Глава 10](ch10-trebovaniya-i-verifikatsiya.md) добавляет требования и прослеживает их к проекту.
- [Глава 11](ch11-polnaya-model-sistemy.md) собирает всё в одну согласованную модель.

Сохраните ваш файл `coffee_machine.sysml`. Вы будете продолжать его расширять.

## Распространённые ошибки

**Забытый импорт.** Если вы используете `Real` или `String` без `import ScalarValues::*`, проверщик сообщит о неразрешённых именах. Исправление всегда одно: добавьте импорт вверху вашего пакета.

**Нетипизированные использования.** Это валидный синтаксис:

```sysml
part def CoffeeMachine {
    part grinder;
}
```

Но он не говорит рецензенту ничего о том, какая это кофилка. Всегда типизируйте ваши использования: `part grinder : Grinder`. Типизированные использования делают модель проверяемой и переиспользуемой.

**Определение всего на верхнем уровне.** Если вы пишете определения вне пакета, у них нет границы пространства имён. По мере роста модели вероятны коллизии имён. Всегда оборачивайте определения в пакет.
