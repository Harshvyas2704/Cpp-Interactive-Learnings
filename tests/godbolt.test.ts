import { describe, expect, it } from "vitest";
import { canOpenInGodbolt, godboltUrl } from "../src/lib/godbolt.ts";

function decode(url: string): unknown {
  const prefix = "https://godbolt.org/clientstate/";
  expect(url.startsWith(prefix)).toBe(true);
  const b64 = decodeURIComponent(url.slice(prefix.length));
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

describe("godbolt", () => {
  it("encodes the source with C++17 -O2 options", () => {
    const source = '#include <iostream>\nint main() { std::cout << "héllo → ok\\n"; }';
    const state = decode(godboltUrl(source)) as {
      sessions: { language: string; source: string; compilers: { options: string }[] }[];
    };
    const session = state.sessions[0];
    expect(session?.language).toBe("c++");
    expect(session?.source).toBe(source);
    expect(session?.compilers[0]?.options).toBe("-std=c++17 -O2");
  });

  it("skips CMake and multi-file project snippets", () => {
    expect(canOpenInGodbolt("int main() {}")).toBe(true);
    expect(canOpenInGodbolt('#include "math_utils.h"\nint main() {}')).toBe(false);
    expect(canOpenInGodbolt("// x\n# CMakeLists.txt\nproject(x)")).toBe(false);
  });
});
