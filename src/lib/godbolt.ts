/**
 * Compiler Explorer (godbolt.org) links. The whole editor state is encoded
 * in the URL, so there is no API call and nothing is stored on a server
 * until you click "Share" there yourself.
 */

export const GODBOLT_COMPILER = "g141"; // x86-64 GCC 14.1: has <bits/stdc++.h>, unlike Clang
export const GODBOLT_OPTIONS = "-std=c++17 -O2";

/**
 * Multi-file project snippets (CMake, local headers) can't compile as one
 * file, so they get no button.
 */
export function canOpenInGodbolt(code: string): boolean {
  return !/CMakeLists|#include\s+"/.test(code);
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export function godboltUrl(source: string): string {
  const compiler = { id: GODBOLT_COMPILER, libs: [], options: GODBOLT_OPTIONS };
  const state = {
    sessions: [
      {
        id: 1,
        language: "c++",
        source,
        compilers: [{ id: GODBOLT_COMPILER, options: GODBOLT_OPTIONS }],
        executors: [
          {
            compiler,
            arguments: "",
            stdin: "",
            argumentsVisible: false,
            stdinVisible: true,
            compilerVisible: false,
            compilerOutputVisible: true,
            wrap: false,
          },
        ],
      },
    ],
  };
  return `https://godbolt.org/clientstate/${encodeURIComponent(toBase64(JSON.stringify(state)))}`;
}
