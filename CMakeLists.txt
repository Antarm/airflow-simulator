cmake_minimum_required(VERSION 3.24)
project(AirflowSimulator LANGUAGES CXX)

find_package(glfw3 CONFIG REQUIRED)
find_package(glad CONFIG REQUIRED)

add_executable(AirflowSimulator WIN32 src/main.cpp src/Window.cpp src/Window.h)
target_compile_features(AirflowSimulator PRIVATE cxx_std_20)
target_compile_definitions(AirflowSimulator PRIVATE GLFW_INCLUDE_NONE WIN32_LEAN_AND_MEAN NOMINMAX)
target_link_libraries(AirflowSimulator PRIVATE glfw glad::glad)
