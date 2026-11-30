// Упражнение 7: високосный год (&&, ||, !=, %)
#include <iostream>

int main() {
    int year;
    std::cout << "Введите год: ";
    std::cin >> year;

    // Делится на 4, но не на 100, ИЛИ делится на 400
    bool leap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);

    if (leap) {
        std::cout << year << " — високосный\n";
    } else {
        std::cout << year << " — не високосный\n";
    }
    return 0;
}
