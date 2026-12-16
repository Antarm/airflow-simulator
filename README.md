# Airflow Simulator

Stage 1 opens a resizable Windows desktop window. The empty charcoal surface is the expected result.

## Run in VS Code

Open the repository folder. Use **Ctrl+Shift+B** to build Debug, **F5** to build and debug, or **Ctrl+F5** to run without debugging. Select **Airflow Simulator** if prompted. Press **Escape** or click the close button to quit.

The build uses Visual Studio 2022 with Desktop development with C++, a Windows SDK, CMake 3.24 or newer, and a bootstrapped vcpkg checkout. Install the Microsoft C/C++ and CMake Tools extensions in VS Code. The graphics driver must support OpenGL 4.6 Core.

On a fresh clone, create a local file named `.vscode/settings.json` with your own vcpkg path. This machine already has this file.

```json
{
  "cmake.useCMakePresets": "always",
  "cmake.environment": { "VCPKG_ROOT": "B:/graphics/dev/vcpkg" },
  "C_Cpp.default.configurationProvider": "ms-vscode.cmake-tools"
}
```

## Build from PowerShell

Run these commands from the project folder. Adjust the first line for a different vcpkg checkout.

```powershell
$env:VCPKG_ROOT = 'B:/graphics/dev/vcpkg'
cmake --preset windows
cmake --build --preset release
.\build\Release\AirflowSimulator.exe
```

The first configure downloads and builds dependencies. Subsequent builds reuse them. For a debug build use the debug preset and the build/Debug folder.

## Follow the code

1. **src/main.cpp** contains WinMain, the Windows entry point. The WIN32 target starts without a console. Creating a Window prepares OpenGL. Each RGB channel in #181818 is hexadecimal 18, or 24 out of 255. glClearColor stores that normalized color once. glClear fills the back buffer with it every frame.
2. **src/Window.h** exposes the small interface used by main. The class owns one GLFW window and the GLFW library lifetime for this single-window app. Copying is disabled so two objects cannot destroy the same resource.
3. **src/Window.cpp** initializes GLFW and requests a 4.6 Core context. A context holds OpenGL state. After making it current on this thread, GLAD loads the driver's functions through GLFW. The small loadProc adapter converts GLFW's function pointers to the pointer type GLAD expects.
4. The framebuffer callback sets the viewport in actual pixels at startup and after resizing. The key callback requests closure on an Escape press. The Windows close button sets the same flag through GLFW.
5. Each call to present swaps the freshly cleared back buffer onto the screen and processes pending events. A swap interval of one requests VSync. Driver settings can override it.
6. When isOpen returns false, the loop ends. Leaving scope automatically calls the Window destructor, which destroys the window and context and terminates GLFW. If construction fails, the constructor cleans up initialized resources and WinMain displays the error.

## Build files

- **CMakeLists.txt** defines the C++20 Windows executable, lists its source files, and links GLFW and GLAD. GLFW_INCLUDE_NONE keeps GLFW from including competing OpenGL headers.
- **CMakePresets.json** selects the x64 Visual Studio generator, vcpkg toolchain, build directory, and Debug and Release configurations. Static linking packages GLFW, GLAD, and the C++ runtime into the executable. Windows still supplies the graphics driver.
- **vcpkg.json** lists the required libraries and pins the package baseline. GLAD's gl-api-46 feature includes the OpenGL 4.6 functions.
- **.vscode/settings.json** supplies the local dependency path and connects IntelliSense to CMake.
- **.vscode/tasks.json** configures CMake before building Debug.
- **.vscode/launch.json** runs the build task and starts the executable using the Windows C++ debugger.
- **.gitignore** excludes generated files and machine-specific settings. Keep the source, presets, manifest, tasks, and launch configuration in Git.
- **README.md** contains this guide.

## Manual check

Launch the app, resize and maximize it, then restore it. The entire client area should stay charcoal. Press Escape, relaunch, and verify the close button also exits.
