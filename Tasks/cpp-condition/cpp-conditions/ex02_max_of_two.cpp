// Упражнение 2: большее из двух чисел — тернарный оператор и if-else
#include <iostream>

int main() {
    int a, b;
    std::cout << "Введите a и b: ";
    std::cin >> a >> b;

    // Способ 1: тернарный оператор
    int maxTernary = (a > b) ? a : b;
    std::cout << "Тернарный оператор: " << maxTernary << "\n";

    // Способ 2: if-else
    int maxIf;
    if (a > b) {
        maxIf = a;
    } else {
        maxIf = b;
    }
    std::cout << "if-else: " << maxIf << "\n";
    return 0;
}
