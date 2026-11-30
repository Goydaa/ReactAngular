// Упражнение 1: знак числа (if - else if - else)
#include <iostream>

int main() {
    int number;
    std::cout << "Введите целое число: ";
    std::cin >> number;

    if (number > 0) {
        std::cout << "Положительное\n";
    } else if (number < 0) {
        std::cout << "Отрицательное\n";
    } else {
        std::cout << "Ноль\n";
    }
    return 0;
}
