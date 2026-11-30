// Упражнение 10: сравнение double с допуском
#include <cmath>    // std::fabs
#include <iostream>

int main() {
    double a, b;
    std::cout << "Введите два числа: ";
    std::cin >> a >> b;

    // Точное сравнение a == b для double ненадёжно: 0.1 + 0.2 != 0.3
    if (std::fabs(a - b) < 1e-9) {
        std::cout << "Равны\n";
    } else if (a > b) {
        std::cout << "Больше первое: " << a << "\n";
    } else {
        std::cout << "Больше второе: " << b << "\n";
    }
    return 0;
}
