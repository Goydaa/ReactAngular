// Упражнение 4: оценка по баллам (цепочка if - else if - else)
#include <iostream>

int main() {
    int score;
    std::cout << "Введите баллы (0-100): ";
    std::cin >> score;

    if (score < 0 || score > 100) {
        std::cout << "Баллы должны быть от 0 до 100\n";
    } else if (score >= 90) {          // порядок важен: от самого строгого условия к мягкому
        std::cout << "Оценка: A\n";
    } else if (score >= 80) {
        std::cout << "Оценка: B\n";
    } else if (score >= 70) {
        std::cout << "Оценка: C\n";
    } else if (score >= 60) {
        std::cout << "Оценка: D\n";
    } else {
        std::cout << "Оценка: F\n";
    }
    return 0;
}
