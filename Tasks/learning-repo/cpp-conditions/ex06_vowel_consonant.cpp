// Упражнение 6: гласная / согласная / не буква (switch + проваливание)
#include <cctype>   // std::isalpha
#include <iostream>

int main() {
    char c;
    std::cout << "Введите символ: ";
    std::cin >> c;

    switch (c) {
        // Проваливание: все эти case выполняют одно и то же действие
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            std::cout << "Гласная\n";
            break;
        default:
            // Не гласная: либо согласная (латинская буква), либо вообще не буква
            if (std::isalpha(static_cast<unsigned char>(c))) {
                std::cout << "Согласная\n";
            } else {
                std::cout << "Не буква\n";
            }
    }
    return 0;
}
