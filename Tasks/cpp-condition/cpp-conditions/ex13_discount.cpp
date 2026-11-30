// Упражнение 13: скидка (&& и || со скобками)
#include <iostream>

int main() {
    int age;
    int student;   // 1 — есть студенческий, 0 — нет
    std::cout << "Возраст: ";
    std::cin >> age;
    std::cout << "Студенческий билет (1/0): ";
    std::cin >> student;

    // && приоритетнее ||, но скобки делают намерение очевидным
    bool discount = (age >= 65) || (student == 1 && age < 25);

    if (discount) {
        std::cout << "Скидка положена\n";
    } else {
        std::cout << "Скидки нет\n";
    }
    return 0;
}
