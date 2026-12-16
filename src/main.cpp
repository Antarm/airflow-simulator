#include "Window.h"

#include <glad/glad.h>
#include <windows.h>
#include <exception>

int WINAPI WinMain(HINSTANCE, HINSTANCE, LPSTR, int) {
    try {
        Window window;
        constexpr float charcoal = 0x18 / 255.0f;
        glClearColor(charcoal, charcoal, charcoal, 1.0f);

        while (window.isOpen()) {
            glClear(GL_COLOR_BUFFER_BIT);
            window.present();
        }
        return 0;
    } catch (const std::exception& error) {
        MessageBoxA(nullptr, error.what(), "Airflow Simulator", MB_OK | MB_ICONERROR);
        return 1;
    }
}
