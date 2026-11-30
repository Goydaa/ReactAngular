# C++: условные конструкции — 15 упражнений

| Файл | Тема |
|------|------|
| ex01_sign.cpp | if / else if / else |
| ex02_max_of_two.cpp | тернарный ?: и if-else |
| ex03_even_odd.cpp | % и if-else |
| ex04_grade.cpp | цепочка if-else if |
| ex05_month_switch.cpp | switch, break, default |
| ex06_vowel_consonant.cpp | switch + проваливание, char |
| ex07_leap_year.cpp | &&, \|\|, %, != |
| ex08_max_of_three.cpp | вложенные if-else и тернарные |
| ex09_divisible.cpp | короткое замыкание && |
| ex10_compare_double.cpp | сравнение double с допуском |
| ex11_weekday.cpp | switch с группировкой case |
| ex12_calculator.cpp | switch + деление на ноль |
| ex13_discount.cpp | приоритет && / \|\|, скобки |
| ex14_sign_parity.cpp | вложенные тернарные |
| ex15_signed_unsigned.cpp | static_cast, signed/unsigned |

## Компиляция
    g++ -std=c++17 -Wall -Wextra ex01_sign.cpp -o ex01
    ./ex01            # Windows: ex01.exe

Все файлы сразу (Linux/macOS/Git Bash):
    for f in ex*.cpp; do g++ -std=c++17 -Wall -Wextra "$f" -o "${f%.cpp}"; done

Русский текст в консоли Windows: `chcp 65001` перед запуском.
