// Упражнение 3: чётное или нечётное (% и if-else)
#include <iostream>

int main() {
    int n;
    std::cout << "Введите число: ";
    std::cin >> n;

    // n % 2 == 0 работает и для отрицательных: -4 % 2 == 0, -3 % 2 == -1 (не 0)
    if (n % 2 == 0) {
        std::cout << "Чётное\n";
    } else {
        std::cout << "Нечётное\n";
    }
    return 0;
}
