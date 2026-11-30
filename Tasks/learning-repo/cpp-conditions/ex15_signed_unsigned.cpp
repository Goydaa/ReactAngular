// Упражнение 15: сравнение signed и unsigned
#include <iostream>

int main() {
    int x;
    unsigned int y;
    std::cout << "Введите int x и unsigned y: ";
    std::cin >> x >> y;

    std::cout << std::boolalpha;

    // «Наивное» сравнение: x преобразуется в unsigned.
    // При x = -1 он становится 4294967295 (если unsigned 32-битный), поэтому
    // x < y даёт false, хотя математически -1 < 1.
    // (Компилятор обычно предупреждает: -Wsign-compare)
    bool naive = x < y;

    // Корректно: приводим ОБА к long long (он вмещает и все int, и все unsigned int)
    bool correct = static_cast<long long>(x) < static_cast<long long>(y);

    std::cout << "Наивное  x < y: " << naive << "\n";
    std::cout << "Верное   x < y: " << correct << "\n";
    // Проверьте на x = -1, y = 1: наивное — false, верное — true
    return 0;
}
