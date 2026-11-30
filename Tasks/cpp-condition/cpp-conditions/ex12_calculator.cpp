// Упражнение 12: калькулятор на switch
#include <cmath>    // std::fabs
#include <iostream>

int main() {
    double a, b;
    char op;
    std::cout << "Введите: a операция b (например: 3 + 4)\n";
    std::cin >> a >> op >> b;

    switch (op) {
        case '+':
            std::cout << a + b << "\n";
            break;
        case '-':
            std::cout << a - b << "\n";
            break;
        case '*':
            std::cout << a * b << "\n";
            break;
        case '/':
            if (std::fabs(b) < 1e-9) {
                std::cout << "Деление на ноль!\n";
            } else {
                std::cout << a / b << "\n";
            }
            break;
        default:
            std::cout << "Неизвестная операция\n";
    }
    return 0;
}
