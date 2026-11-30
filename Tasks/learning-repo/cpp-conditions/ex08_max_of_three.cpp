// Упражнение 8: максимум из трёх — (а) вложенные if-else, (б) вложенные тернарные
#include <iostream>

int main() {
    int a, b, c;
    std::cout << "Введите три числа: ";
    std::cin >> a >> b >> c;

    // (а) вложенные if-else
    int maxIf;
    if (a > b) {
        if (a > c) {
            maxIf = a;
        } else {
            maxIf = c;
        }
    } else {
        if (b > c) {
            maxIf = b;
        } else {
            maxIf = c;
        }
    }
    std::cout << "(а) if-else: " << maxIf << "\n";

    // (б) вложенные тернарные операторы
    int maxTernary = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);
    std::cout << "(б) тернарные: " << maxTernary << "\n";
    return 0;
}
