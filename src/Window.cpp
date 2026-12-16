#include "Window.h"

#include <glad/glad.h>
#include <GLFW/glfw3.h>
#include <stdexcept>

namespace {
void resizeFramebuffer(GLFWwindow*, int width, int height) {
    // OpenGL uses framebuffer pixels, which can differ from window coordinates.
    glViewport(0, 0, width, height);
}

void handleKey(GLFWwindow* window, int key, int, int action, int) {
    if (key == GLFW_KEY_ESCAPE && action == GLFW_PRESS) {
        glfwSetWindowShouldClose(window, GLFW_TRUE);
    }
}
}

Window::Window() {
    if (!glfwInit()) {
        throw std::runtime_error("GLFW initialization failed.");
    }

    glfwWindowHint(GLFW_CONTEXT_VERSION_MAJOR, 4);
    glfwWindowHint(GLFW_CONTEXT_VERSION_MINOR, 6);
    glfwWindowHint(GLFW_OPENGL_PROFILE, GLFW_OPENGL_CORE_PROFILE);
    glfwWindowHint(GLFW_RESIZABLE, GLFW_TRUE);
    handle = glfwCreateWindow(1280, 720, "Airflow Simulator", nullptr, nullptr);
    if (!handle) {
        glfwTerminate();
        throw std::runtime_error("Could not create an OpenGL 4.6 Core window. Check your graphics driver.");
    }

    // GLAD needs a current context to look up OpenGL functions.
    glfwMakeContextCurrent(handle);
    auto loadProc = [](const char* name) { return reinterpret_cast<void*>(glfwGetProcAddress(name)); };
    if (!gladLoadGLLoader(loadProc) || !GLAD_GL_VERSION_4_6) {
        glfwTerminate(); // Also destroys the window if construction fails.
        throw std::runtime_error("GLAD could not load OpenGL 4.6.");
    }

    glfwSwapInterval(1);
    glfwSetKeyCallback(handle, handleKey);
    glfwSetFramebufferSizeCallback(handle, resizeFramebuffer);
    int width, height;
    glfwGetFramebufferSize(handle, &width, &height);
    resizeFramebuffer(handle, width, height);
}

Window::~Window() {
    glfwDestroyWindow(handle);
    glfwTerminate();
}

bool Window::isOpen() const {
    return !glfwWindowShouldClose(handle);
}

void Window::present() {
    glfwSwapBuffers(handle);
    glfwPollEvents();
}

