#pragma once

struct GLFWwindow;

class Window {
public:
    Window();
    ~Window();

    Window(const Window&) = delete;
    Window& operator=(const Window&) = delete;

    bool isOpen() const;
    void present();

private:
    GLFWwindow* handle = nullptr;
};
