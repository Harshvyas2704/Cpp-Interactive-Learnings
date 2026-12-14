# C++ for JS Developers: DSA and Systems Programming Plan

A 4-phase, 14-week plan at about 5 hours a week (about 70 hours total). Focus: solving DSA problems in C++, and understanding the systems layer that backend servers and AI libraries run on. Every topic compares C++ to JavaScript.

**Compile command (Mac):** `clang++ -std=c++17 -Wall -g main.cpp -o main && ./main`

## Roadmap

| Phase                          | Weeks    | Topics                                                                                                                                                                                                                                                                                                                                      | Hours |
| ------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| **Foundations**                | 1 to 3   | [How C++ runs](#01-how-c-runs), [Variables and types](#02-variables-and-types), [Input, output and strings](#03-input-output-and-strings), [Control flow and functions](#04-control-flow-and-functions), [References and copies](#05-references-and-copies), [Arrays and vectors](#06-arrays-and-vectors)                                   | ~18 h |
| **DSA in C++**                 | 4 to 6   | [STL containers](#07-stl-containers), [Algorithms and lambdas](#08-algorithms-and-lambdas), [C++ for DSA problems](#09-c-for-dsa-problems), [Recursion, graphs and DP](#10-recursion-graphs-and-dp)                                                                                                                                         | ~14 h |
| **Memory and objects**         | 7 to 9   | [Pointers](#11-pointers), [Stack, heap and new/delete](#12-stack-heap-and-newdelete), [RAII and smart pointers](#13-raii-and-smart-pointers), [Classes and polymorphism](#14-classes-and-polymorphism), [Templates and move semantics](#15-templates-and-move-semantics), [Projects, CMake and debugging](#16-projects-cmake-and-debugging) | ~20 h |
| **Systems for backend and AI** | 10 to 14 | [Files and system calls](#17-files-and-system-calls), [Threads and concurrency](#18-threads-and-concurrency), [Sockets and servers](#19-sockets-and-servers), [Performance and memory layout](#20-performance-and-memory-layout), [C++ inside AI systems](#21-c-inside-ai-systems)                                                          | ~18 h |

## Progress checklist

- [ ] 1.  How C++ runs
- [ ] 2.  Variables and types
- [ ] 3.  Input, output and strings
- [ ] 4.  Control flow and functions
- [ ] 5.  References and copies
- [ ] 6.  Arrays and vectors
- [ ] 7.  STL containers
- [ ] 8.  Algorithms and lambdas
- [ ] 9.  C++ for DSA problems
- [ ] 10. Recursion, graphs and DP
- [ ] 11. Pointers
- [ ] 12. Stack, heap and new/delete
- [ ] 13. RAII and smart pointers
- [ ] 14. Classes and polymorphism
- [ ] 15. Templates and move semantics
- [ ] 16. Projects, CMake and debugging
- [ ] 17. Files and system calls
- [ ] 18. Threads and concurrency
- [ ] 19. Sockets and servers
- [ ] 20. Performance and memory layout
- [ ] 21. C++ inside AI systems

## How to learn this with AI

1. **Type every example.** Don't paste. Typing C++ by hand is how the syntax sticks.
2. **Predict, then run.** Write down the output you expect before compiling.
3. **Hints before answers.** Try an exercise for 20 to 30 minutes, then ask for a hint, not the solution.
4. **Ask for review, not code.** Paste your working solution and ask what an experienced C++ dev would change.
5. **Break things on purpose.** Remove a semicolon, go out of bounds, forget a `&`. Read the error first.
6. **Explain it back.** End each topic by explaining it out loud and asking Claude to find gaps.

**Weekly rhythm:** Weekday session 1 (1 h): read the topic, type the code, predict outputs. Weekday session 2 (1 h): exercises 1 and 2. Weekend (2 to 3 h): exercise 3, quiz, explain-back, mark done.

### Prompt templates

**Teach me a topic**

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me [TOPIC]. Compare every idea to JavaScript or Node.js. Use small, complete programs I can compile with clang++ -std=c++17. After each idea, ask me one question and wait for my answer before going on.
```

**Hint, not the answer**

```text
I'm stuck on this C++ exercise: [PASTE EXERCISE]. Here's my attempt: [PASTE CODE]. Don't give me the solution. Give me the smallest hint that gets me unstuck, then wait.
```

**Review my code**

```text
Review this C++17 code like a senior C++ engineer. Point out bugs, undefined behavior, unnecessary copies, missing const or &, and anything non-idiomatic. Explain why for each, and compare to how I'd do it in JS if that helps. Don't rewrite the whole thing.

[PASTE CODE]
```

**Explain this error**

```text
I got this compiler (or sanitizer) error. Explain in plain words what it means, which line causes it, and the general rule I broke, so I can fix it myself.

Code:
[PASTE CODE]

Error:
[PASTE ERROR]
```

**Quiz me**

```text
Quiz me on C++ [TOPIC] with 5 questions, one at a time. Mix 'what does this print' code snippets with concept questions. Wait for my answer each time, tell me if I'm right, and explain the gap if I'm wrong. Give me a score at the end.
```

**Explain it back**

```text
I'm going to explain C++ [TOPIC] as if I'm in an interview. Listen, then tell me what I got wrong, what I missed, and one follow-up question an interviewer would likely ask. Here's my explanation: [TYPE OR DICTATE]
```

---

# Phase: Foundations (Weeks 1 to 3)

Syntax, types, references and vectors.

## 01. How C++ runs

_About 2 hours_

### In simple terms

In JavaScript you run `node app.js` and V8 reads your source and starts running it right away, compiling hot code while it runs. C++ splits this into two separate steps. First a **compiler** (clang++ on your Mac) turns your `.cpp` file into a binary of machine code. Then you run that binary. The source file isn't needed at runtime.

This means many mistakes are caught **before** the program ever runs. A wrong type or a missing semicolon is a compile error with a file name, line and column. It also means that if you edit the source and forget to recompile, you're still running the old binary.

Compiling has three stages: the **preprocessor** pastes in every `#include` file as text, the **compiler** turns each `.cpp` into machine code, and the **linker** joins the pieces into one executable. Every program starts at `int main()`, and its return value is the exit code: 0 means success.

### JavaScript vs C++

```js
// hello.js   run: node hello.js
const name = "Asha";
console.log("Hello, " + name);
```

```cpp
// hello.cpp
// build + run: clang++ -std=c++17 -Wall hello.cpp -o hello && ./hello
#include <iostream>
#include <string>

int main() {
    std::string name = "Asha";
    std::cout << "Hello, " << name << "\n";
    return 0;   // exit code 0 = success
}
```

### What's different

- `#include <iostream>` works like `require`, except it pastes the header's text into your file before compiling.
- `std::cout << a << b` is the closest thing to `console.log(a, b)`. The `<<` pushes values into the output stream.
- `std::` is a namespace, like a module prefix. `using namespace std;` lets you skip it. That's fine for practice and DSA, but avoid it in header files and real projects.
- Semicolons are required. There's no automatic semicolon insertion.
- `"\n"` is faster than `std::endl`, because `endl` also flushes the output buffer every time.

### Common mistakes

- Editing the file and running `./hello` without recompiling. You run the old version.
- Forgetting an `#include`. The error says something like `no member named 'string' in namespace 'std'`.
- Reading only the last compiler error. Always fix the **first** error first; the rest are often caused by it.

### Exercises

**Exercise 1.** Store a name in a `std::string` and an age in an `int`. Print each on its own line.

<details><summary>Hint</summary>

You need two includes: `<iostream>` and `<string>`. Chain values with `<<`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Asha";
    int age = 25;
    cout << name << "\n" << age << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Break your program on purpose: delete the semicolon after the `cout` line and compile. Find the file, line and column in the error.

<details><summary>Hint</summary>

The format is `file.cpp:LINE:COL: error: ...`. The caret `^` points at the spot.

</details>

<details><summary>Solution</summary>

You'll see something like `hello.cpp:7:41: error: expected ';' after expression`. Line 7, column 41 is where the compiler expected the semicolon. Clang even suggests the fix with a `;` under the caret. Get used to reading the first line of the error: file, line, column, then the message.

</details>

**Exercise 3.** Print this box exactly:  
`+---+`  
`| C |`  
`+---+`

<details><summary>Hint</summary>

Three `cout` lines, or one with `\n` between the parts.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "+---+\n"
         << "| C |\n"
         << "+---+\n";
    return 0;
}
```

</details>

### Quiz

1. You edit hello.cpp and run ./hello without compiling again. What runs?
   - a) The new code
   - b) The old code from the last compile
   - c) A compile error
   - d) Nothing

   <details><summary>Answer</summary>

   **b)** The old code from the last compile. The binary is a separate file. It only changes when you compile again.

   </details>

2. What does #include \<iostream> actually do?
   - a) Downloads a package
   - b) Pastes the header's declarations into your file before compiling
   - c) Links a library at runtime
   - d) Starts the program

   <details><summary>Answer</summary>

   **b)** Pastes the header's declarations into your file before compiling. The preprocessor copies the header text in, so the compiler knows what std::cout is.

   </details>

3. What does return 0 at the end of main mean?
   - a) Return nothing
   - b) The program finished successfully
   - c) The program crashed
   - d) Loop again

   <details><summary>Answer</summary>

   **b)** The program finished successfully. main's return value is the process exit code. 0 means success, like process.exit(0) in Node.

   </details>

4. Which is closest to console.log("x =", x)?
   - a) printf x
   - b) std::cout \<\< "x = " \<\< x \<\< "\n";
   - c) std::log(x)
   - d) print(x)

   <details><summary>Answer</summary>

   **b)** std::cout \<\< "x = " \<\< x \<\< "\n";. cout with \<\< chains values into the output stream.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "How C++ runs", focusing on the compile step, #include, main(), std::cout, and reading compiler errors. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 02. Variables and types

_About 3 hours_

### In simple terms

In JavaScript the type lives on the **value**. A variable can hold a number now and a string later. In C++ the type lives on the **variable** and never changes. It's like TypeScript, except the compiler enforces it and the type also decides how much memory the variable takes.

JS has one number type: a 64-bit float. C++ makes you choose. `int` is a 32-bit whole number (up to about 2.1 billion). `long long` is 64-bit (up to about 9.2 × 10^18). `double` is the same as a JS number. `char` is one character in single quotes, and `bool` is true or false.

Two things will bite you in DSA. Dividing two ints throws away the decimal part: `7 / 2` is `3`. And an int that goes past its maximum doesn't become a bigger number; it overflows into garbage. JS hides both of these from you.

### JavaScript vs C++

```js
let count = 10;
count = "ten"; // allowed
const avg = 7 / 2; // 3.5
let big = 2147483647 + 1; // 2147483648, fine
let x; // undefined
const arr = [1, 2];
arr.push(3); // allowed: const only stops reassignment
```

```cpp
#include <iostream>
#include <climits>
#include <vector>
using namespace std;

int main() {
    int count = 10;
    // count = "ten";             // compile error: the type is fixed
    double avg = 7 / 2;           // 3, not 3.5: int / int happens first
    double avg2 = 7 / 2.0;        // 3.5
    long long big = (long long)INT_MAX + 1;  // 2147483648
    auto ratio = 0.75;            // compiler infers double
    const int LIMIT = 100;        // can never change
    char grade = 'A';             // single quotes = one character
    bool ok = true;
    const vector<int> arr = {1, 2};
    // arr.push_back(3);          // compile error: const means fully read-only
    cout << avg << " " << avg2 << " " << big << "\n";      // 3 3.5 2147483648
    cout << count << " " << ratio << " " << LIMIT << " " << grade << " " << ok << "\n"; // 10 0.75 100 A 1
    return 0;
}
```

### What's different

- `auto` is like TS type inference. The type is still fixed after that line.
- `const` in C++ is stronger than in JS. A `const vector` can't be modified at all, not just reassigned.
- A variable you don't initialize holds leftover garbage, not `undefined`. Always give a starting value.
- `bool` prints as `1` or `0`. Add `cout << boolalpha` once to print `true`/`false`.
- Use `static_cast<double>(x)` to convert types on purpose. It's clearer than the old C-style `(double)x`.

### Common mistakes

- Integer division by accident: `sum / n` with two ints. Cast one side to `double`.
- Summing big numbers in an `int`. In DSA, if values reach 10^9 or counts reach 10^5, use `long long`.
- Writing `"A"` (a string) when you mean `'A'` (a char).

### Exercises

**Exercise 1.** Store 4, 5 and 7 in three `int`s and print their average correctly as `5.33333`.

<details><summary>Hint</summary>

Cast the sum to `double` before dividing.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 4, b = 5, c = 7;
    double avg = static_cast<double>(a + b + c) / 3;
    cout << avg << "\n";   // 5.33333
    return 0;
}
```

</details>

**Exercise 2.** Add up 1 to 100000 with a loop. First try an `int` sum and see the wrong answer, then fix it.

<details><summary>Hint</summary>

The real answer is 5000050000, which is bigger than INT_MAX (2147483647).

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    long long sum = 0;   // an int would overflow: the answer is 5000050000
    for (int i = 1; i <= 100000; i++) sum += i;
    cout << sum << "\n";
    return 0;
}
```

</details>

**Exercise 3.** Convert 37.5 °C to Fahrenheit. Then explain why `c * (9 / 5) + 32` gives the wrong answer.

<details><summary>Hint</summary>

What is `9 / 5` when both are ints?

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    double c = 37.5;
    double f = c * 9.0 / 5.0 + 32;   // 99.5
    // c * (9 / 5) is wrong: 9 / 5 is integer division, so it's 1
    cout << f << "\n";
    return 0;
}
```

</details>

### Quiz

1. int x = 7 / 2; What is x?
   - a) 3.5
   - b) 3
   - c) 4
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** 3. Both sides are ints, so the decimal part is dropped.

   </details>

2. double d = 7 / 2; What is d?
   - a) 3.5
   - b) 3
   - c) 4
   - d) 3.0000001

   <details><summary>Answer</summary>

   **b)** 3. The division happens in int first and gives 3. Only then is it stored as 3.0.

   </details>

3. You sum 100,000 numbers, each up to 10^9. Which type for the sum?
   - a) int
   - b) long long
   - c) char
   - d) bool

   <details><summary>Answer</summary>

   **b)** long long. The sum can reach 10^14. int stops at about 2.1 × 10^9.

   </details>

4. const vector\<int> v = {1, 2}; v.push_back(3); What happens?
   - a) v becomes {1,2,3}
   - b) Compile error
   - c) Runtime error
   - d) It's ignored

   <details><summary>Answer</summary>

   **b)** Compile error. Unlike JS const, a const object in C++ can't be changed at all.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Variables and types", focusing on static types, int vs long long vs double, integer division, overflow, auto and const. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 03. Input, output and strings

_About 3 hours_

### In simple terms

`cin >> x` reads one value from the keyboard (or from piped input), stopping at a space or newline. To read a whole line with spaces, use `getline(cin, line)`. In DSA platforms, input usually comes in through `cin`.

`std::string` is like a JS string with one big difference: it's **mutable**. `s[0] = 'H'` really changes it. In JS that line is silently ignored.

A `char` is a small number underneath (its ASCII code). So `c - 'a'` turns `'a'..'z'` into `0..25`. You'll use this in counting problems all the time, with a plain array of 26 counters instead of a hash map.

### JavaScript vs C++

```js
let s = "hello";
s[0] = "H"; // silently ignored: strings are immutable
console.log(s.length, s.substring(1, 3)); // 5 "el"
console.log(s.indexOf("z")); // -1
const n = parseInt("42") + 1;
const msg = "n is " + n;
```

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello";
    s[0] = 'H';                            // works: strings are mutable
    cout << s << " " << s.size() << " " << s.substr(1, 2) << "\n"; // Hello 5 el
    if (s.find('z') == string::npos) cout << "no z\n";  // npos = "not found"
    int n = stoi("42") + 1;
    string msg = "n is " + to_string(n);
    cout << msg << "\n";

    int counts[26] = {0};                  // one counter per letter
    for (char c : string("banana")) counts[c - 'a']++;
    cout << "a appears " << counts[0] << " times\n";    // 3
    return 0;
}
```

### What's different

- `substr(pos, len)` takes a **length** as the second argument. JS `substring(start, end)` takes an end index.
- `find` returns `string::npos` when nothing is found, not -1.
- `==` compares string contents, like JS `===` on strings.
- `"a" + "b"` doesn't compile: two raw literals aren't `std::string`s. `string("a") + "b"` works.
- Single quotes make a `char`, double quotes make a string. They are different types.

### Common mistakes

- Mixing `cin >> n` and then `getline`. The leftover newline makes `getline` return an empty line. Call `cin.ignore()` or use `getline(cin >> ws, line)`.
- Using `substr(start, end)` like JS and getting too many characters.
- Comparing `c == "a"` where `c` is a char. Use `'a'`.

### Exercises

**Exercise 1.** Read a full line (with spaces) and print it reversed.

<details><summary>Hint</summary>

`getline(cin, line)`, then `reverse(line.begin(), line.end())` from `<algorithm>`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string line;
    getline(cin, line);
    reverse(line.begin(), line.end());
    cout << line << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Write `isPalindrome` that ignores case. `"Racecar"` is a palindrome.

<details><summary>Hint</summary>

Two indexes, one from each end, moving inward. `tolower` is in `<cctype>`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isPalindrome(string s) {
    int i = 0, j = (int)s.size() - 1;
    while (i < j) {
        if (tolower(s[i]) != tolower(s[j])) return false;
        i++;
        j--;
    }
    return true;
}

int main() {
    cout << isPalindrome("Racecar") << " " << isPalindrome("hello") << "\n";  // 1 0
    return 0;
}
```

</details>

**Exercise 3.** Read one word with `cin` and count its vowels.

<details><summary>Hint</summary>

Loop with `for (char c : word)`. Check if `"aeiouAEIOU"` contains `c`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string word;
    cin >> word;
    int vowels = 0;
    for (char c : word) {
        if (string("aeiouAEIOU").find(c) != string::npos) vowels++;
    }
    cout << vowels << "\n";
    return 0;
}
```

</details>

### Quiz

1. string s = "programming"; What is s.substr(2, 3)?
   - a) "og"
   - b) "ogr"
   - c) "ogra"
   - d) "rog"

   <details><summary>Answer</summary>

   **b)** "ogr". Start at index 2 ('o') and take 3 characters: o, g, r.

   </details>

2. Input is: Harsh Vyas. What does cin >> name read?
   - a) Harsh Vyas
   - b) Harsh
   - c) Vyas
   - d) The whole input line

   <details><summary>Answer</summary>

   **b)** Harsh. >> stops at whitespace. Use getline for the full line.

   </details>

3. What is 'd' - 'a'?
   - a) 3
   - b) '3'
   - c) 1
   - d) Compile error

   <details><summary>Answer</summary>

   **a)** 3. chars are numbers underneath. d is 3 letters after a.

   </details>

4. string t = "a" + "b"; What happens?
   - a) t is "ab"
   - b) Compile error
   - c) t is empty
   - d) Runtime crash

   <details><summary>Answer</summary>

   **b)** Compile error. Two string literals are plain char arrays, and you can't add arrays. Make one side a std::string.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Input, output and strings", focusing on cin, getline, std::string methods, substr, find/npos, and char arithmetic. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 04. Control flow and functions

_About 4 hours_

### In simple terms

Loops and `if`s look almost the same as JS. The differences are small but real: there's no truthy string or object, `switch` only works on integers, chars and enums (not strings), and `for (int x : v)` is the C++ version of `for...of`.

Functions must say what type they return and what type each parameter is. A function also has to be **declared before it's used**. There's no hoisting. You either define it above `main` or write a one-line declaration (a prototype) at the top.

C++ lets you **overload**: two functions with the same name but different parameter types. It also supports default arguments. To return two values, return a `pair` and unpack it with `auto [a, b] = ...`, which works like JS array destructuring.

### JavaScript vs C++

**Control flow**

```js
const items = [3, 8, 1];
for (const x of items) {
  if (x > 5) console.log(x, "big");
  else console.log(x, "small");
}
const cmd = "start";
switch (cmd) {
  case "start":
    console.log("go");
    break;
}
```

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> items = {3, 8, 1};
    for (int x : items) {                 // like for...of
        if (x > 5) cout << x << " big\n";
        else cout << x << " small\n";
    }
    char cmd = 's';                       // switch needs int/char/enum, not string
    switch (cmd) {
        case 's': cout << "go\n"; break;
        case 'q': cout << "quit\n"; break;
        default: cout << "unknown\n";
    }
    int i = 0;
    while (i < 3) { cout << i << " "; i++; }
    cout << "\n";
    return 0;
}
```

**Functions**

```js
function area(w, h = 1) {
  return w * h;
}
function minMax(arr) {
  return [Math.min(...arr), Math.max(...arr)];
}
const [lo, hi] = minMax([4, 1, 9]);
greet(); // works: hoisting
function greet() {
  console.log("hi");
}
```

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
#include <utility>
using namespace std;

int area(int w, int h = 1) { return w * h; }        // default argument
double area(double r) { return 3.14159 * r * r; }   // overload: same name, other params

pair<int, int> minMax(vector<int> arr) {
    int lo = arr[0], hi = arr[0];
    for (int x : arr) { lo = min(lo, x); hi = max(hi, x); }
    return {lo, hi};
}

void greet();   // declaration: tells the compiler it exists, defined below

int main() {
    cout << area(4, 5) << " " << area(4) << " " << area(2.0) << "\n";  // 20 4 12.5664
    auto [lo, hi] = minMax({4, 1, 9});                                 // like destructuring
    cout << lo << " " << hi << "\n";                                   // 1 9
    greet();
    return 0;
}

void greet() { cout << "hi from below main\n"; }
```

### What's different

- `if (x)` works for numbers (0 is false) and pointers, but there's no truthy object or empty-string check. Write the comparison you mean.
- There's no `===`. `==` doesn't do type coercion, because types are fixed anyway.
- `void` means the function returns nothing.
- Overloads are chosen at compile time from the argument types. JS can't do this; you'd check `typeof` inside one function.
- Passing a `vector` to a function **copies** it by default. The next topic fixes that.

### Common mistakes

- `if (x = 5)` assigns instead of comparing. Compile with `-Wall` and the compiler warns you.
- Calling a function that's defined below `main` without a declaration above. Compile error.
- Forgetting `break` in a `switch` case, so it falls through to the next case, same as JS.

### Exercises

**Exercise 1.** FizzBuzz from 1 to 15.

<details><summary>Hint</summary>

Check `% 15` first, then `% 3`, then `% 5`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 15; i++) {
        if (i % 15 == 0) cout << "FizzBuzz\n";
        else if (i % 3 == 0) cout << "Fizz\n";
        else if (i % 5 == 0) cout << "Buzz\n";
        else cout << i << "\n";
    }
    return 0;
}
```

</details>

**Exercise 2.** Write `bool isPrime(int n)` and test it on 1, 2, 9 and 13.

<details><summary>Hint</summary>

Only check divisors up to √n: loop while `d * d <= n`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <initializer_list>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; (long long)d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    for (int x : {1, 2, 9, 13}) cout << x << ":" << isPrime(x) << " ";
    cout << "\n";   // 1:0 2:1 9:0 13:1
    return 0;
}
```

</details>

**Exercise 3.** Write `divide(a, b)` that returns both the quotient and the remainder, and unpack them with structured bindings.

<details><summary>Hint</summary>

Return type `pair<int, int>`, return `{a / b, a % b}`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <utility>
using namespace std;

pair<int, int> divide(int a, int b) {
    return {a / b, a % b};
}

int main() {
    auto [q, r] = divide(17, 5);
    cout << q << " remainder " << r << "\n";   // 3 remainder 2
    return 0;
}
```

</details>

### Quiz

1. What does if (x = 0) { ... } do?
   - a) Checks if x is 0
   - b) Sets x to 0, and the block never runs
   - c) Compile error
   - d) Checks the type of x

   <details><summary>Answer</summary>

   **b)** Sets x to 0, and the block never runs. = assigns. The value of the assignment is 0, which is false. -Wall warns about this.

   </details>

2. switch (name) where name is a std::string. What happens?
   - a) Works like JS
   - b) Compile error
   - c) Matches only the first case
   - d) Runtime error

   <details><summary>Answer</summary>

   **b)** Compile error. switch only works with integer types, chars and enums. Use if/else or a map for strings.

   </details>

3. Which pair of functions is a legal overload?
   - a) int f(int) and double f(int)
   - b) int f(int) and int f(double)
   - c) Both
   - d) Neither

   <details><summary>Answer</summary>

   **b)** int f(int) and int f(double). Overloads must differ in parameters. Differing only by return type isn't allowed.

   </details>

4. You call helper() in main, and helper is defined below main with no declaration above. Result?
   - a) Works because of hoisting
   - b) Compile error
   - c) Runtime error
   - d) Warning only

   <details><summary>Answer</summary>

   **b)** Compile error. C++ has no hoisting. Add a declaration like void helper(); above main.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Control flow and functions", focusing on if/switch/loops, range-based for, typed functions, declarations before use, overloading, default arguments, and returning pairs. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 05. References and copies

_About 3 hours_

### In simple terms

This is the biggest mental shift from JS. In JS, numbers and strings are copied, but objects and arrays are **shared**. Pass an array to a function, push to it, and the caller sees the change.

In C++, **everything is copied by default**, including vectors, strings and your own objects. Passing a vector of a million numbers to a function copies all million. Assigning `b = a` makes a full separate copy.

A **reference**, written with `&`, is a second name for an existing variable. No copy is made. Use `vector<int>& v` when the function should change the caller's data, and `const vector<int>& v` when it only reads. The second one is the default for any parameter bigger than a number. In DSA, a missing `&` is a common reason for Time Limit Exceeded.

### JavaScript vs C++

```js
function addItem(list) {
  list.push(4);
} // shares the array
const nums = [1, 2, 3];
addItem(nums); // nums is now [1, 2, 3, 4]
const copy = [...nums]; // copying needs to be explicit
copy[0] = 99; // nums unchanged
```

```cpp
#include <iostream>
#include <vector>
using namespace std;

void addCopy(vector<int> list) { list.push_back(4); }   // gets a copy
void addRef(vector<int>& list) { list.push_back(4); }   // gets the original
int total(const vector<int>& list) {                    // no copy, read-only
    int sum = 0;
    for (int x : list) sum += x;
    return sum;
}

int main() {
    vector<int> nums = {1, 2, 3};
    addCopy(nums);
    cout << nums.size() << "\n";     // 3: only the copy changed
    addRef(nums);
    cout << nums.size() << "\n";     // 4
    vector<int> copy = nums;         // assignment copies the whole vector
    copy[0] = 99;
    cout << nums[0] << " " << total(nums) << "\n";   // 1 10
    for (auto& x : nums) x *= 2;     // & lets the loop change elements
    cout << nums[3] << "\n";         // 8
    int a = 5;
    int& alias = a;                  // alias is another name for a
    alias = 7;
    cout << a << "\n";               // 7
    return 0;
}
```

### What's different

- JS: objects shared, primitives copied. C++: everything copied unless you write `&`.
- `const T&` gives you JS-like sharing plus a promise not to modify.
- `for (auto x : v)` copies each element. `for (auto& x : v)` lets you change them. `for (const auto& s : words)` reads big items without copying.
- A reference must be set when it's created and can't be pointed at something else later. It can't be null either.

### Common mistakes

- Forgetting `&` on a parameter, then wondering why the change disappeared.
- Passing big vectors or strings by value in DSA. It's correct but slow, and can cause TLE.
- Returning a reference to a local variable. The local is destroyed when the function ends, so the reference points at nothing.

### Exercises

**Exercise 1.** Write `void doubleAll(vector<int>& v)` that doubles every element in place.

<details><summary>Hint</summary>

You need `&` twice: on the parameter and in the loop.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

void doubleAll(vector<int>& v) {
    for (auto& x : v) x *= 2;
}

int main() {
    vector<int> v = {1, 2, 3};
    doubleAll(v);
    for (int x : v) cout << x << " ";   // 2 4 6
    cout << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Write `swapInts(a, b)` that swaps two ints in the caller.

<details><summary>Hint</summary>

Take both by reference and use a temp variable.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

void swapInts(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 1, y = 2;
    swapInts(x, y);
    cout << x << " " << y << "\n";   // 2 1
    return 0;
}
```

</details>

**Exercise 3.** This function does nothing. Find both bugs:

```cpp
void addOne(vector<int> v) {
    for (int x : v) x++;
}
```

<details><summary>Hint</summary>

Two copies are happening. One for the whole vector, one for each element.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

// Bug 1: v was passed by value (a copy). Bug 2: x was a copy of each element.
void addOne(vector<int>& v) {
    for (int& x : v) x++;
}

int main() {
    vector<int> v = {1, 2, 3};
    addOne(v);
    cout << v[0] << v[1] << v[2] << "\n";   // 234
    return 0;
}
```

</details>

### Quiz

1. vector\<int> b = a; b.push_back(1); Does a change?
   - a) Yes, they share data
   - b) No, b is a separate copy
   - c) Only if a is empty
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** No, b is a separate copy. Assignment copies in C++. This is the opposite of JS arrays.

   </details>

2. Best parameter type for a large string a function only reads?
   - a) string s
   - b) string& s
   - c) const string& s
   - d) string\* s

   <details><summary>Answer</summary>

   **c)** const string& s. No copy, and the compiler stops you from modifying it by accident.

   </details>

3. for (auto x : v) x = 0; What happens to v?
   - a) All zeros
   - b) Nothing
   - c) Only the first is 0
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** Nothing. x is a copy of each element. Use auto& to change v.

   </details>

4. Which is true about references?
   - a) They can be null
   - b) They can be reassigned to another variable
   - c) They must be initialized and always refer to the same object
   - d) They copy the value

   <details><summary>Answer</summary>

   **c)** They must be initialized and always refer to the same object. A reference is bound once, forever. Pointers (later topic) are the flexible version.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "References and copies", focusing on copy by default, references (&), const references for read-only params, and references in loops. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 06. Arrays and vectors

_About 3 hours_

### In simple terms

`std::vector` is your everyday array. It grows like a JS array, but every element has the same type and all elements sit next to each other in memory. `push_back` is `push`, `pop_back` is `pop`, and `size()` is `length`.

The dangerous difference: reading past the end. In JS, `arr[10]` gives `undefined`. In C++, `v[10]` on a 2-element vector is **undefined behavior**. It might print garbage, crash, or seem to work and break something else later. `v.at(10)` checks the bounds and throws an error instead.

C++ also has plain C arrays like `int a[5]`. Their size is fixed and they don't know their own length. Prefer `vector`, but you'll see C arrays in fast DSA code and older codebases.

### JavaScript vs C++

```js
const arr = [];
arr.push(5);
arr.push(7);
console.log(arr.length, arr[10]); // 2 undefined
const filled = Array(5).fill(-1);
const grid = Array.from({ length: 3 }, () => Array(4).fill(0));
grid[1][2] = 9;
```

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

int main() {
    vector<int> arr;
    arr.push_back(5);
    arr.push_back(7);
    cout << arr.size() << " " << arr.back() << "\n";   // 2 7
    // arr[10] here is undefined behavior: garbage, crash, or silent corruption
    try {
        cout << arr.at(10) << "\n";      // at() checks bounds and throws
    } catch (const out_of_range& e) {
        cout << "out of range\n";
    }
    vector<int> filled(5, -1);                         // five elements, all -1
    vector<vector<int>> grid(3, vector<int>(4, 0));    // 3 rows, 4 columns of 0
    grid[1][2] = 9;
    cout << filled[4] << " " << grid[1][2] << " "
         << grid.size() << "x" << grid[0].size() << "\n";   // -1 9 3x4
    int raw[3] = {1, 2, 3};                            // C array: fixed size
    cout << sizeof(raw) / sizeof(raw[0]) << "\n";      // 3
    return 0;
}
```

### What's different

- `push_back` is amortized O(1). The vector doubles its capacity when full, the same trick V8 uses.
- `insert` and `erase` in the middle are O(n), like `splice`. Removing from the front is also O(n).
- `vector<int> v(n)` creates n zeros. `vector<int> v(n, x)` creates n copies of x.
- `v.size()` returns an **unsigned** number. `v.size() - 1` on an empty vector is a huge number, not -1.

### Common mistakes

- Indexing past the end with `[]`. Use `.at()` while learning, or compile with `-fsanitize=address`.
- `for (int i = 0; i <= v.size(); i++)`: off by one, reads one past the end.
- Creating the 2D grid wrong: `vector<vector<int>> g(3)` gives three **empty** rows.

### Exercises

**Exercise 1.** Read `n`, then n numbers into a vector. Print them in reverse.

<details><summary>Hint</summary>

`vector<int> v(n)`, then `cin >> v[i]` in a loop.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    for (int i = n - 1; i >= 0; i--) cout << v[i] << " ";
    cout << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Remove all even numbers from `{1, 2, 3, 4, 5, 6}`.

<details><summary>Hint</summary>

The simple way: build a new vector with only the odd numbers, then assign it back. (Later you'll learn the erase-remove idiom.)

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5, 6};
    vector<int> odds;
    for (int x : v) if (x % 2 != 0) odds.push_back(x);
    v = odds;
    for (int x : v) cout << x << " ";   // 1 3 5
    cout << "\n";
    return 0;
}
```

</details>

**Exercise 3.** Build a prefix-sum array for `{3, 1, 4, 1, 5}` and use it to get the sum of indexes 1 to 3 in O(1).

<details><summary>Hint</summary>

`prefix[i + 1] = prefix[i] + a[i]`. Sum of a[l..r] is `prefix[r + 1] - prefix[l]`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {3, 1, 4, 1, 5};
    vector<long long> prefix(a.size() + 1, 0);   // prefix[i] = sum of the first i items
    for (size_t i = 0; i < a.size(); i++) prefix[i + 1] = prefix[i] + a[i];
    cout << prefix[4] - prefix[1] << "\n";       // a[1] + a[2] + a[3] = 1 + 4 + 1 = 6
    return 0;
}
```

</details>

### Quiz

1. vector\<int> v(3); What does v contain?
   - a) Nothing
   - b) 0 0 0
   - c) Garbage
   - d) 3

   <details><summary>Answer</summary>

   **b)** 0 0 0. The size constructor fills with zeros for int.

   </details>

2. v has 3 elements. What does v[5] do?
   - a) Returns undefined
   - b) Throws an exception
   - c) Undefined behavior
   - d) Returns 0

   <details><summary>Answer</summary>

   **c)** Undefined behavior. [] doesn't check bounds. Only .at() throws.

   </details>

3. Time complexity of push_back?
   - a) O(n) always
   - b) O(1) amortized
   - c) O(log n)
   - d) O(n²)

   <details><summary>Answer</summary>

   **b)** O(1) amortized. Occasional resizes copy everything, but averaged out it's constant.

   </details>

4. An empty vector v. What is v.size() - 1?
   - a) -1
   - b) 0
   - c) A huge positive number
   - d) Compile error

   <details><summary>Answer</summary>

   **c)** A huge positive number. size() is unsigned, so 0 - 1 wraps around to the max value. Cast to int first.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Arrays and vectors", focusing on std::vector operations, 2D vectors, bounds checking with at(), C arrays, and time complexity of common operations. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

---

# Phase: DSA in C++ (Weeks 4 to 6)

STL, algorithms, graphs and DP. Start NeetCode in C++ here.

## 07. STL containers

_About 4 hours_

### In simple terms

The STL (Standard Template Library) is the toolbox you'll use in every DSA problem. Each JS structure has a C++ match, and C++ adds a few that JS doesn't have built in.

`Map` becomes `unordered_map` (a hash table, average O(1)) or `map` (a sorted tree, O(log n), keys kept in order). `Set` becomes `unordered_set` or `set`. For queues, JS `shift()` is O(n); C++ `queue` and `deque` pop from the front in O(1). And `priority_queue` is a heap, which JS doesn't have at all.

One trap: `m[key]` on a missing key **creates** it with a default value of 0. That's handy for counting, but if you only want to check, use `m.count(key)` or `m.find(key)`.

### JavaScript vs C++

```js
const freq = new Map();
for (const w of ["a", "b", "a"]) freq.set(w, (freq.get(w) || 0) + 1);
console.log(freq.get("a")); // 2
const seen = new Set([1, 2]);
const queue = [1, 2];
queue.shift(); // O(n) in JS
// no built-in heap: you'd write one or use a library
```

```cpp
#include <functional>
#include <iostream>
#include <map>
#include <queue>
#include <stack>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    unordered_map<string, int> freq;
    for (string w : {"a", "b", "a"}) freq[w]++;       // missing key starts at 0
    cout << freq["a"] << "\n";                         // 2
    if (freq.count("z") == 0) cout << "no z\n";        // check without inserting

    map<int, string> sorted = {{3, "c"}, {1, "a"}};    // keys kept in order
    for (auto& [k, v] : sorted) cout << k << v << " "; // 1a 3c
    cout << "\n";

    unordered_set<int> seen = {1, 2};
    cout << seen.count(2) << "\n";                     // 1

    queue<int> q; q.push(1); q.push(2); q.pop();       // pop is O(1)
    stack<int> st; st.push(5);
    cout << q.front() << " " << st.top() << "\n";      // 2 5

    priority_queue<int> maxHeap;                               // largest on top
    priority_queue<int, vector<int>, greater<int>> minHeap;    // smallest on top
    for (int x : {4, 1, 7}) { maxHeap.push(x); minHeap.push(x); }
    cout << maxHeap.top() << " " << minHeap.top() << "\n";     // 7 1
    return 0;
}
```

### What's different

- `pop()` on stack, queue and priority_queue returns **nothing**. Read `top()` or `front()` first, then pop.
- `map` and `set` keep keys sorted, so you also get `lower_bound` and ordered iteration. JS Maps keep insertion order instead.
- `pair<int,int>` is a lightweight two-field tuple. It compares by first, then second, so it works as a heap or map key.
- A structured-binding loop `for (auto& [k, v] : m)` is like `for (const [k, v] of map)`.

### Common mistakes

- Using `if (m[key])` to check existence. It inserts the key.
- Expecting `q.pop()` to return the value.
- Forgetting that `priority_queue` is a max-heap by default. For Dijkstra and "k smallest" problems you need the `greater<int>` version.

### Exercises

**Exercise 1.** Find the most common word in `"the cat and the hat and the bat"`.

<details><summary>Hint</summary>

Split with `istringstream` and `>>`, count in an `unordered_map`, then loop to find the max.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <sstream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string text = "the cat and the hat and the bat";
    istringstream in(text);
    unordered_map<string, int> freq;
    string word;
    while (in >> word) freq[word]++;
    string best;
    int bestCount = 0;
    for (auto& [w, c] : freq) {
        if (c > bestCount) { best = w; bestCount = c; }
    }
    cout << best << " " << bestCount << "\n";   // the 3
    return 0;
}
```

</details>

**Exercise 2.** Find the first non-repeating character in `"swiss"`.

<details><summary>Hint</summary>

Two passes: count everything, then find the first char with count 1.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string s = "swiss";
    unordered_map<char, int> count;
    for (char c : s) count[c]++;
    for (char c : s) {
        if (count[c] == 1) { cout << c << "\n"; break; }   // w
    }
    return 0;
}
```

</details>

**Exercise 3.** Return the 3 largest numbers from `{5, 1, 9, 3, 7, 8}` using a min-heap of size k.

<details><summary>Hint</summary>

Push each number. When the heap has more than k items, pop the smallest. What's left is the top k.

</details>

<details><summary>Solution</summary>

```cpp
#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {5, 1, 9, 3, 7, 8};
    int k = 3;
    priority_queue<int, vector<int>, greater<int>> heap;   // min-heap of size k
    for (int x : nums) {
        heap.push(x);
        if ((int)heap.size() > k) heap.pop();             // drop the smallest
    }
    while (!heap.empty()) { cout << heap.top() << " "; heap.pop(); }   // 7 8 9
    cout << "\n";
    return 0;
}
```

</details>

### Quiz

1. m is an empty unordered_map\<string,int>. What does m["x"] do?
   - a) Throws
   - b) Returns 0 and inserts "x"
   - c) Returns undefined
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** Returns 0 and inserts "x". operator[] inserts a default value when the key is missing.

   </details>

2. Which container keeps its keys sorted?
   - a) unordered_map
   - b) map
   - c) unordered_set
   - d) queue

   <details><summary>Answer</summary>

   **b)** map. map and set are balanced trees. The unordered\_ versions are hash tables.

   </details>

3. Default priority_queue\<int>: what is top()?
   - a) The smallest
   - b) The largest
   - c) The first pushed
   - d) Random

   <details><summary>Answer</summary>

   **b)** The largest. It's a max-heap. Pass greater\<int> for a min-heap.

   </details>

4. What does q.pop() return for a queue\<int>?
   - a) The front element
   - b) The back element
   - c) Nothing (void)
   - d) A bool

   <details><summary>Answer</summary>

   **c)** Nothing (void). Read q.front() first, then call pop().

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "STL containers", focusing on unordered_map, map, unordered_set, set, stack, queue, deque, priority_queue, and their time complexities. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 08. Algorithms and lambdas

_About 3 hours_

### In simple terms

The `<algorithm>` header is C++'s version of JS array methods. They work on **iterators**: `v.begin()` points at the first element and `v.end()` points one past the last. So `sort(v.begin(), v.end())` means "sort this whole range".

A **lambda** is an arrow function: `[](int x) { return x * 2; }`. The square brackets say which outside variables it can use. JS closures capture everything automatically. In C++ you list them: `[k]` copies k, `[&k]` uses k by reference, `[&]` captures everything by reference.

The biggest trap: a JS sort comparator returns a **number** (`a - b`). A C++ comparator returns a **bool**: true if `a` should come before `b`. Writing `a - b` in C++ compiles but sorts wrong.

### JavaScript vs C++

```js
const people = [
  { name: "Ravi", age: 30 },
  { name: "Asha", age: 25 },
];
people.sort((a, b) => a.age - b.age);
const nums = [1, 2, 3, 4];
const total = nums.reduce((s, x) => s + x, 0);
const evens = nums.filter((x) => x % 2 === 0);
const limit = 2;
const bigger = nums.filter((x) => x > limit).length;
```

```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <numeric>
#include <string>
#include <vector>
using namespace std;

struct Person { string name; int age; };

int main() {
    vector<Person> people = {{"Ravi", 30}, {"Asha", 25}};
    sort(people.begin(), people.end(),
         [](const Person& a, const Person& b) { return a.age < b.age; });  // bool, not a number
    cout << people[0].name << "\n";                       // Asha

    vector<int> nums = {1, 2, 3, 4};
    int total = accumulate(nums.begin(), nums.end(), 0);  // like reduce
    vector<int> evens;
    copy_if(nums.begin(), nums.end(), back_inserter(evens),
            [](int x) { return x % 2 == 0; });            // like filter
    int limit = 2;
    auto bigger = count_if(nums.begin(), nums.end(),
                           [limit](int x) { return x > limit; });   // capture limit
    cout << total << " " << evens.size() << " " << bigger << "\n"; // 10 2 2

    auto it = lower_bound(nums.begin(), nums.end(), 3);   // first element >= 3 (sorted input)
    cout << (it - nums.begin()) << "\n";                  // index 2
    return 0;
}
```

### What's different

- `sort` is O(n log n) and sorts in place, like JS. Ints sort numerically by default (JS sorts them as strings unless you pass a comparator).
- `lower_bound` and `upper_bound` give you binary search for free on sorted data.
- `reverse`, `max_element`, `min_element`, `count`, `find`, `unique`, `next_permutation` are worth learning early.
- Erase-remove idiom: `v.erase(remove_if(v.begin(), v.end(), pred), v.end())` deletes matching items in place.

### Common mistakes

- Comparator returning `a - b`. Any non-zero int converts to true, so the sort is broken.
- Comparator using `<=`. Sort needs a strict "less than". With `<=` it can crash.
- Capturing with `[&]` in a lambda that outlives the variables it refers to. Common with threads later.

### Exercises

**Exercise 1.** Sort `{"pear", "fig", "apple", "kiwi"}` by length, and alphabetically when lengths tie.

<details><summary>Hint</summary>

In the comparator: if the sizes differ, compare sizes; otherwise compare the strings.

</details>

<details><summary>Solution</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> w = {"pear", "fig", "apple", "kiwi"};
    sort(w.begin(), w.end(), [](const string& a, const string& b) {
        if (a.size() != b.size()) return a.size() < b.size();
        return a < b;
    });
    for (auto& s : w) cout << s << " ";   // fig kiwi pear apple
    cout << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Count words longer than k = 4 in `{"node", "react", "cpp", "typescript"}` using `count_if` and a capture.

<details><summary>Hint</summary>

`[k](const string& w) { return w.size() > k; }`

</details>

<details><summary>Solution</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> words = {"node", "react", "cpp", "typescript"};
    size_t k = 4;
    auto n = count_if(words.begin(), words.end(),
                      [k](const string& w) { return w.size() > k; });
    cout << n << "\n";   // 2
    return 0;
}
```

</details>

**Exercise 3.** Merge overlapping intervals: `{{8,10},{1,3},{2,6},{15,18}}` becomes `[1,6] [8,10] [15,18]`.

<details><summary>Hint</summary>

Sort by start. Then for each interval, either start a new one or extend the last one's end.

</details>

<details><summary>Solution</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> iv = {{8, 10}, {1, 3}, {2, 6}, {15, 18}};
    sort(iv.begin(), iv.end());              // vectors compare by first, then second
    vector<vector<int>> merged;
    for (auto& cur : iv) {
        if (merged.empty() || merged.back()[1] < cur[0]) merged.push_back(cur);
        else merged.back()[1] = max(merged.back()[1], cur[1]);
    }
    for (auto& m : merged) cout << "[" << m[0] << "," << m[1] << "] ";
    cout << "\n";   // [1,6] [8,10] [15,18]
    return 0;
}
```

</details>

### Quiz

1. What should a C++ sort comparator return?
   - a) A negative, zero or positive int
   - b) true if a should come before b
   - c) true if a equals b
   - d) The smaller element

   <details><summary>Answer</summary>

   **b)** true if a should come before b. It's a strict less-than test returning bool.

   </details>

2. What does [&] capture?
   - a) Nothing
   - b) Everything by copy
   - c) Everything used, by reference
   - d) Only this

   <details><summary>Answer</summary>

   **c)** Everything used, by reference. [=] copies, [&] references, [x] copies just x.

   </details>

3. On a sorted vector, lower_bound(v.begin(), v.end(), 5) returns:
   - a) The last element \< 5
   - b) An iterator to the first element >= 5
   - c) The index of 5 or -1
   - d) A bool

   <details><summary>Answer</summary>

   **b)** An iterator to the first element >= 5. It's binary search. If nothing is >= 5, it returns v.end().

   </details>

4. Why is [](int a, int b) { return a \<= b; } a bad comparator?
   - a) It's too slow
   - b) It breaks the strict ordering sort requires and can crash
   - c) It sorts descending
   - d) It doesn't compile

   <details><summary>Answer</summary>

   **b)** It breaks the strict ordering sort requires and can crash. Equal elements must compare false both ways. \<= says each is before the other.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Algorithms and lambdas", focusing on sort with comparators, lambdas and captures, accumulate, count_if, lower_bound, and iterators. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 09. C++ for DSA problems

_About 3 hours_

### In simple terms

This topic is the bridge to NeetCode. On LeetCode, you fill in a method inside `class Solution`. The inputs come as `vector<int>&`, already passed by reference. On Codeforces-style sites you read from `cin` and write to `cout` yourself.

C++ is fast, but only if you avoid a few traps: copying vectors, overflowing ints, and slow I/O. Two lines at the top of `main` turn off syncing between C and C++ I/O, which makes `cin`/`cout` several times faster for big inputs.

The pattern templates themselves (two pointers, sliding window, BFS, binary search) are the same as in JS. What changes is the containers and the care with types.

### JavaScript vs C++

```js
var twoSum = function (nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
};
```

```cpp
#include <bits/stdc++.h>   // practice only: pulls in the whole standard library
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;               // value -> index
        for (int i = 0; i < (int)nums.size(); i++) {
            int need = target - nums[i];
            if (seen.count(need)) return {seen[need], i};
            seen[nums[i]] = i;
        }
        return {};
    }

    int search(const vector<int>& a, int target) {
        int lo = 0, hi = (int)a.size() - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;            // (lo + hi) / 2 can overflow
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
};

int main() {
    ios::sync_with_stdio(false);   // fast I/O for big inputs
    cin.tie(nullptr);
    Solution s;
    vector<int> nums = {2, 7, 11, 15};
    auto ans = s.twoSum(nums, 9);
    cout << ans[0] << " " << ans[1] << "\n";         // 0 1
    cout << s.search({1, 3, 5, 7, 9}, 7) << "\n";   // 3
    return 0;
}
```

### What's different

- Cast `size()` to `int` in loop conditions: `i < (int)v.size()`. This avoids unsigned wrap-around bugs.
- Use `long long` for sums, products and anything that can pass about 2 × 10^9.
- `INT_MAX`, `INT_MIN`, `LLONG_MAX` are your "infinity" values. Watch out: `INT_MAX + 1` overflows.
- A fixed array `int count[26]` beats a hash map for small key ranges like letters.
- `<bits/stdc++.h>` is fine for practice. Don't use it in real projects; it slows compiles and isn't standard.

### Common mistakes

- `for (int i = 0; i < v.size() - 1; i++)` on an empty vector: `size() - 1` wraps to a huge number.
- `int mid = (lo + hi) / 2` when lo and hi are near INT_MAX.
- Recursion depth of 10^5 or more on a big tree or linked list: stack overflow. Switch to an iterative version.

### Exercises

**Exercise 1.** Valid anagram: are `"listen"` and `"silent"` anagrams? Use an array of 26 counts, no hash map.

<details><summary>Hint</summary>

Add 1 for each char in s, subtract 1 for each in t. If any count goes below 0, it's not an anagram.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
using namespace std;

bool isAnagram(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    int count[26] = {0};
    for (char c : s) count[c - 'a']++;
    for (char c : t) if (--count[c - 'a'] < 0) return false;
    return true;
}

int main() {
    cout << isAnagram("listen", "silent") << isAnagram("rat", "car") << "\n";   // 10
    return 0;
}
```

</details>

**Exercise 2.** Maximum subarray sum (Kadane's algorithm) for `{-2, 1, -3, 4, -1, 2, 1, -5, 4}`. Use `long long`.

<details><summary>Hint</summary>

At each element: either extend the current run or start fresh from this element. Track the best seen.

</details>

<details><summary>Solution</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

long long maxSubarray(const vector<int>& a) {
    long long best = a[0], cur = 0;
    for (int x : a) {
        cur = max((long long)x, cur + x);
        best = max(best, cur);
    }
    return best;
}

int main() {
    cout << maxSubarray({-2, 1, -3, 4, -1, 2, 1, -5, 4}) << "\n";   // 6
    return 0;
}
```

</details>

**Exercise 3.** Number of islands with BFS on a grid of `'1'` and `'0'`.

<details><summary>Hint</summary>

For each unvisited '1', count an island and BFS from it, marking cells as '0'. Use two small arrays for the 4 directions.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int numIslands(vector<vector<char>>& grid) {
    int rows = grid.size(), cols = grid[0].size(), islands = 0;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != '1') continue;
            islands++;
            queue<pair<int, int>> q;
            q.push({r, c});
            grid[r][c] = '0';                       // mark visited
            while (!q.empty()) {
                auto [cr, cc] = q.front();
                q.pop();
                for (int d = 0; d < 4; d++) {
                    int nr = cr + dr[d], nc = cc + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '1') {
                        grid[nr][nc] = '0';
                        q.push({nr, nc});
                    }
                }
            }
        }
    }
    return islands;
}

int main() {
    vector<vector<char>> g = {
        {'1', '1', '0', '0'},
        {'1', '0', '0', '1'},
        {'0', '0', '1', '1'}};
    cout << numIslands(g) << "\n";   // 2
    return 0;
}
```

</details>

### Quiz

1. v is empty. What does for (int i = 0; i \< v.size() - 1; i++) do?
   - a) Runs 0 times
   - b) Runs once
   - c) Runs a huge number of times and reads out of bounds
   - d) Compile error

   <details><summary>Answer</summary>

   **c)** Runs a huge number of times and reads out of bounds. size() - 1 on unsigned 0 wraps to the max value. Cast to int first.

   </details>

2. Why write mid = lo + (hi - lo) / 2?
   - a) It's faster
   - b) It avoids int overflow when lo + hi is big
   - c) It rounds up
   - d) Style only

   <details><summary>Answer</summary>

   **b)** It avoids int overflow when lo + hi is big. lo + hi can pass INT_MAX. hi - lo can't.

   </details>

3. What do ios::sync_with_stdio(false); cin.tie(nullptr); do?
   - a) Enable threads
   - b) Make cin/cout much faster for large I/O
   - c) Turn off output
   - d) Read files

   <details><summary>Answer</summary>

   **b)** Make cin/cout much faster for large I/O. They stop syncing with C's stdio and stop flushing cout before every cin.

   </details>

4. Keys are lowercase letters only. Fastest counter?
   - a) map\<char,int>
   - b) unordered_map\<char,int>
   - c) int count[26]
   - d) vector\<string>

   <details><summary>Answer</summary>

   **c)** int count[26]. Direct indexing with c - 'a' has no hashing at all.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "C++ for DSA problems", focusing on LeetCode-style class Solution, two-sum with a hash map, safe binary search, fast I/O, and the most common C++ pitfalls in DSA. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 10. Recursion, graphs and DP

_About 4 hours_

### In simple terms

Graph and DP problems look the same as in JS, but C++ gives you faster tools. For a memo table where the keys are 0..n, use a `vector` instead of a hash map. It's just an index lookup.

A graph is usually an **adjacency list**: `vector<vector<int>> adj(n)`, where `adj[u]` lists u's neighbors. BFS uses `queue`, DFS uses recursion or an explicit `stack`.

Recursion depth matters more in C++. Each call uses stack memory, and the main thread's stack is about 8 MB on macOS. A recursive DFS on a 10^6-node chain will crash. JS has the same issue ("Maximum call stack size exceeded"), it just happens earlier.

### JavaScript vs C++

```js
const memo = new Map();
function fib(n) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const v = fib(n - 1) + fib(n - 2);
  memo.set(n, v);
  return v;
}
const adj = [[1, 2], [0, 3], [0], [1, 4], [3]];
// BFS with an array as a queue: shift() is O(n)
```

```cpp
#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// DP with a vector as the memo table: faster than a hash map
long long fib(int n, vector<long long>& memo) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
}

int main() {
    vector<long long> memo(91, -1);
    cout << fib(90, memo) << "\n";   // 2880067194370816120: needs long long

    // Graph as an adjacency list
    int n = 5;
    vector<vector<int>> adj(n);
    auto addEdge = [&](int u, int v) { adj[u].push_back(v); adj[v].push_back(u); };
    addEdge(0, 1); addEdge(0, 2); addEdge(1, 3); addEdge(3, 4);

    // BFS: fewest edges from node 0
    vector<int> dist(n, -1);
    queue<int> q;
    q.push(0);
    dist[0] = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    cout << dist[4] << "\n";         // 3

    // DFS with a recursive lambda (std::function lets it call itself)
    vector<bool> seen(n, false);
    function<void(int)> dfs = [&](int u) {
        seen[u] = true;
        cout << u << " ";
        for (int v : adj[u]) if (!seen[v]) dfs(v);
    };
    dfs(0);                          // 0 1 3 4 2
    cout << "\n";
    return 0;
}
```

### What's different

- `vector<int> dist(n, -1)` plays the role of a visited map and a distance map at once.
- A lambda can't call itself by name. Wrap it in `function<void(int)>`, or write a normal function and pass state by reference.
- For 2D DP: `vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0))`.
- Use `INT_MAX` as "unreachable" in DP, and guard before adding 1 to it.

### Common mistakes

- `dp[a - c] + 1` when `dp[a - c]` is `INT_MAX`: overflow.
- Passing `adj` or `memo` by value into a recursive function. Every call copies the whole graph.
- Deep recursion on big inputs. Rewrite as BFS or with an explicit stack.

### Exercises

**Exercise 1.** Climbing stairs: how many ways to climb 5 steps taking 1 or 2 at a time? Use bottom-up DP.

<details><summary>Hint</summary>

`dp[i] = dp[i - 1] + dp[i - 2]`, with `dp[0] = 1`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

int climbStairs(int n) {
    vector<int> dp(n + 1, 0);
    dp[0] = 1;
    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i - 1] + (i >= 2 ? dp[i - 2] : 0);
    }
    return dp[n];
}

int main() {
    cout << climbStairs(5) << "\n";   // 8
    return 0;
}
```

</details>

**Exercise 2.** Coin change: fewest coins from `{1, 2, 5}` to make 11. Return -1 if impossible.

<details><summary>Hint</summary>

`dp[a]` = fewest coins for amount a. Start with INT_MAX for "not reachable" and guard before `+ 1`.

</details>

<details><summary>Solution</summary>

```cpp
#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>
using namespace std;

int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, INT_MAX);        // INT_MAX means "not reachable"
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a && dp[a - c] != INT_MAX)   // guard: INT_MAX + 1 overflows
                dp[a] = min(dp[a], dp[a - c] + 1);
    return dp[amount] == INT_MAX ? -1 : dp[amount];
}

int main() {
    cout << coinChange({1, 2, 5}, 11) << " " << coinChange({2}, 3) << "\n";   // 3 -1
    return 0;
}
```

</details>

**Exercise 3.** Topological sort (Kahn's algorithm) for build steps: install before compile, compile before test and deploy, test before deploy. Detect a cycle.

<details><summary>Hint</summary>

Count incoming edges. Start a queue with every node that has 0. Each time you pop one, lower its neighbors' counts.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> name = {"install", "compile", "test", "deploy"};
    vector<vector<int>> adj = {{1}, {2, 3}, {3}, {}};   // edge u -> v: u runs before v
    int n = adj.size();
    vector<int> indeg(n, 0);
    for (auto& outs : adj) for (int v : outs) indeg[v]++;
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    if ((int)order.size() < n) { cout << "cycle!\n"; return 1; }
    for (int u : order) cout << name[u] << " ";   // install compile test deploy
    cout << "\n";
    return 0;
}
```

</details>

### Quiz

1. Memo keys are integers 0..n. Best memo structure?
   - a) unordered_map\<int,long long>
   - b) map\<int,long long>
   - c) vector\<long long>(n + 1, -1)
   - d) A set

   <details><summary>Answer</summary>

   **c)** vector\<long long>(n + 1, -1). An index lookup beats hashing. Use a sentinel like -1 for "not computed".

   </details>

2. How does a C++ lambda call itself recursively?
   - a) By its variable name with auto
   - b) Store it in std::function (or pass it to itself)
   - c) It can't recurse at all
   - d) Use the this keyword

   <details><summary>Answer</summary>

   **b)** Store it in std::function (or pass it to itself). auto dfs = [&](...) { dfs(...); } fails because dfs's type isn't known yet inside its own body.

   </details>

3. Which structure does BFS use?
   - a) stack
   - b) queue
   - c) priority_queue
   - d) set

   <details><summary>Answer</summary>

   **b)** queue. First in, first out gives you level-by-level order.

   </details>

4. Recursive DFS on a 1,000,000-node chain. Likely result?
   - a) Fine
   - b) Stack overflow crash
   - c) Compile error
   - d) It runs slowly but works

   <details><summary>Answer</summary>

   **b)** Stack overflow crash. Each call uses stack space. Use an iterative version with an explicit stack.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Recursion, graphs and DP", focusing on memoization with vectors, adjacency lists, BFS, DFS with recursive lambdas, topological sort, and stack depth limits. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

---

# Phase: Memory and objects (Weeks 7 to 9)

Pointers, heap, RAII, classes, templates, builds.

## 11. Pointers

_About 4 hours_

### In simple terms

Every variable lives at an **address** in memory, like a house number. `&x` gives you x's address. A **pointer** is a variable that stores an address: `int* p = &x;`. Writing `*p` follows the pointer to read or change the value at that address.

You've used pointers all along without seeing them. In JS, a variable holding an object is really holding a hidden pointer to it. That's why two variables can share one object. C++ makes this explicit, and lets you have a pointer to anything, including a plain int.

Pointers vs references: a pointer can be `nullptr` (like `null`) and can be moved to point somewhere else. A reference can't. Linked lists and trees in DSA use pointers: `Node* next`.

### JavaScript vs C++

```js
const node = { val: 1, next: null };
node.next = { val: 2, next: null };
let cur = node;
while (cur !== null) {
  console.log(cur.val);
  cur = cur.next;
}
```

```cpp
#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
};

int main() {
    int x = 10;
    int* p = &x;               // p holds the address of x
    *p = 20;                   // write through the pointer
    cout << x << " " << (p != nullptr) << "\n";   // 20 1

    Node second{2, nullptr};
    Node first{1, &second};
    Node* cur = &first;
    while (cur != nullptr) {
        cout << cur->val << " ";   // cur->val is short for (*cur).val
        cur = cur->next;
    }
    cout << "\n";              // 1 2

    int arr[3] = {7, 8, 9};
    int* q = arr;              // an array name turns into a pointer to arr[0]
    cout << *(q + 1) << "\n";  // 8: pointer arithmetic moves one int forward
    return 0;
}
```

### What's different

- `*` in a declaration (`int* p`) means "pointer to int". `*` in an expression (`*p`) means "the thing it points at".
- `->` reaches a member through a pointer. JS uses `.` for both cases because the pointer is hidden.
- `nullptr` is C++'s null. Following it crashes with a segmentation fault, the C++ version of "Cannot read properties of null".
- `p + 1` moves forward by one element's size, not one byte.

### Common mistakes

- Dereferencing `nullptr` or an uninitialized pointer.
- `int* a, b;` makes `a` a pointer but `b` a plain int. Declare one per line.
- Losing the rest of a linked list while rewiring `next`. Save `cur->next` before changing it.

### Exercises

**Exercise 1.** Write `swapPtr(int* a, int* b)` and call it with `&x, &y`.

<details><summary>Hint</summary>

Same as the reference version, but with `*a` and `*b`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

void swapPtr(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 1, y = 2;
    swapPtr(&x, &y);
    cout << x << " " << y << "\n";   // 2 1
    return 0;
}
```

</details>

**Exercise 2.** Build a 3-node list and write `int length(Node* head)`.

<details><summary>Hint</summary>

Walk with `for (Node* cur = head; cur != nullptr; cur = cur->next)`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

struct Node { int val; Node* next; };

int length(Node* head) {
    int n = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next) n++;
    return n;
}

int main() {
    Node c{3, nullptr}, b{2, &c}, a{1, &b};
    cout << length(&a) << "\n";   // 3
    return 0;
}
```

</details>

**Exercise 3.** Reverse a linked list iteratively. (This is a very common interview question.)

<details><summary>Hint</summary>

Keep three pointers: prev, cur and next. Flip `cur->next` to point at prev, then move all three forward.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

struct Node { int val; Node* next; };

Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* cur = head;
    while (cur != nullptr) {
        Node* next = cur->next;   // save the rest
        cur->next = prev;         // flip the arrow
        prev = cur;
        cur = next;
    }
    return prev;
}

int main() {
    Node c{3, nullptr}, b{2, &c}, a{1, &b};
    for (Node* p = reverseList(&a); p; p = p->next) cout << p->val << " ";   // 3 2 1
    cout << "\n";
    return 0;
}
```

</details>

### Quiz

1. int x = 1; int* p = &x; *p = 5; What is x?
   - a) 1
   - b) 5
   - c) The address
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** 5. \*p is x itself, reached through its address.

   </details>

2. p->val is the same as:
   - a) \*p.val
   - b) (\*p).val
   - c) &p.val
   - d) p.val

   <details><summary>Answer</summary>

   **b)** (\*p).val. Follow the pointer first, then take the member.

   </details>

3. int\* a, b; What are the types?
   - a) Both int\*
   - b) a is int\*, b is int
   - c) Both int
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** a is int*, b is int. The * belongs to each variable name, not to the type.

   </details>

4. Which can a pointer do that a reference can't?
   - a) Refer to an int
   - b) Be null and be moved to point elsewhere
   - c) Be passed to functions
   - d) Change the value it refers to

   <details><summary>Answer</summary>

   **b)** Be null and be moved to point elsewhere. References are bound once and are never null.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Pointers", focusing on addresses, &, *, ->, nullptr, pointer vs reference, pointer arithmetic, and linked lists. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 12. Stack, heap and new/delete

_About 3 hours_

### In simple terms

Your program has two main places to keep data. The **stack** holds local variables. It's fast, and everything on it is freed automatically when the function returns. The **heap** holds data that must outlive a function or whose size is decided at runtime. You ask for heap memory with `new` and must give it back with `delete`.

In JS, every object goes on the heap and the garbage collector frees it when nothing points to it. C++ has no garbage collector. Forget `delete` and the memory **leaks**. Use memory after `delete` and you have a **dangling pointer**, one of the worst bugs because it may seem to work for a while.

The good news: modern C++ code almost never writes `new` or `delete` directly. `vector`, `string` and smart pointers (next topic) manage the heap for you. You learn raw `new`/`delete` to understand what those tools are doing.

### JavaScript vs C++

```js
function makeUser() {
  const user = { name: "Asha" }; // goes on the heap
  return user; // GC frees it once nothing references it
}
const u = makeUser();
// no cleanup needed
```

```cpp
#include <iostream>
#include <string>
using namespace std;

struct User { string name; };

User* makeUser() {
    User* u = new User{"Asha"};   // heap: survives after the function returns
    return u;
}

int* badPointer() {
    int local = 5;                // stack: destroyed when the function returns
    return &local;                // dangling pointer (the compiler warns you)
}

int main() {
    User* u = makeUser();
    cout << u->name << "\n";
    delete u;                     // you must free it yourself
    u = nullptr;                  // avoid using it again by accident

    int* nums = new int[3]{1, 2, 3};
    cout << nums[2] << "\n";      // 3
    delete[] nums;                // arrays from new[] need delete[]
    return 0;
}
```

### What's different

- Stack memory is limited (about 8 MB for the main thread on macOS). Big arrays like `int a[10000000]` as locals will crash. Use a vector.
- Every `new` needs exactly one `delete`. Every `new[]` needs exactly one `delete[]`.
- Returning a big object by value is cheap in modern C++. The compiler builds it directly in the caller's space (return value optimization).
- This is also why Node has `--max-old-space-size`: V8's heap is the same idea, just managed for you.

### Common mistakes

- Leaks: `new` in a loop or an early `return` that skips `delete`.
- Double `delete` on the same pointer. Crash or corruption.
- Using `delete` on memory from `new[]`, or the other way round.

### Exercises

**Exercise 1.** This loop leaks memory. Fix it without writing `delete`.

```cpp
for (int i = 0; i < 1000; i++) {
    int* buf = new int[1024];
    buf[0] = i;
}
```

<details><summary>Hint</summary>

Which standard container frees its memory when it goes out of scope?

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // The original leaked 1000 buffers: new[] with no delete[].
    for (int i = 0; i < 1000; i++) {
        vector<int> buf(1024);   // freed automatically at the end of each iteration
        buf[0] = i;
    }
    cout << "no leak\n";
    return 0;
}
```

</details>

**Exercise 2.** A function returns a pointer to a local string. Rewrite it so it's safe.

<details><summary>Hint</summary>

Just return the string by value.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
using namespace std;

// Return by value: the caller gets its own string, and the compiler avoids the copy.
string makeGreeting(const string& name) {
    string msg = "Hello, " + name;
    return msg;
}

int main() {
    cout << makeGreeting("Asha") << "\n";
    return 0;
}
```

</details>

**Exercise 3.** A recursive function with depth 1,000,000 crashes, but the same logic with a loop works. Explain why.

<details><summary>Hint</summary>

Where does each function call keep its local variables and return address?

</details>

<details><summary>Solution</summary>

Each call pushes a **stack frame** (locals, parameters, return address) onto the call stack. The main thread's stack is fixed, about 8 MB on macOS. A million frames of even 50 to 100 bytes each go past that, and the program crashes with a stack overflow. A loop reuses one frame. To keep a recursive shape, use an explicit `stack` or `vector`, which lives on the heap and can grow much larger.

</details>

### Quiz

1. Where does int x = 5; inside a function live?
   - a) Heap
   - b) Stack
   - c) Global memory
   - d) CPU register only

   <details><summary>Answer</summary>

   **b)** Stack. Local variables live on the stack and are freed when the function returns.

   </details>

2. You call new but never delete. Result?
   - a) Compile error
   - b) Memory leak
   - c) Crash right away
   - d) The GC frees it

   <details><summary>Answer</summary>

   **b)** Memory leak. C++ has no garbage collector. The memory stays reserved until the process exits.

   </details>

3. Memory from new int[10] must be freed with:
   - a) delete
   - b) delete[]
   - c) free
   - d) Nothing

   <details><summary>Answer</summary>

   **b)** delete[]. Array new needs array delete.

   </details>

4. In modern C++, what replaces most raw new/delete?
   - a) malloc/free
   - b) vector, string and smart pointers
   - c) goto
   - d) Global variables

   <details><summary>Answer</summary>

   **b)** vector, string and smart pointers. They free memory automatically. That idea is RAII, the next topic.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Stack, heap and new/delete", focusing on stack vs heap memory, new/delete, memory leaks, dangling pointers, and why modern C++ avoids raw new. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 13. RAII and smart pointers

_About 3 hours_

### In simple terms

A **destructor** is a special method, `~ClassName()`, that runs automatically the moment an object goes out of scope. JS has nothing like it, which is why Node code needs `finally` blocks and `.close()` calls.

**RAII** (Resource Acquisition Is Initialization) is the big idea built on this: tie every resource (memory, a file, a socket, a lock) to an object. The constructor grabs it, the destructor releases it. Cleanup then happens automatically, even when an error is thrown. This is the most important idea in C++.

Smart pointers are RAII for heap memory. `unique_ptr` means one owner; it frees the memory when the owner goes away, and it can't be copied, only moved. `shared_ptr` counts its owners and frees the memory when the count hits zero. It works like a tiny garbage collector by reference counting.

### JavaScript vs C++

```js
const file = openFile("log.txt");
try {
  file.write("hi");
} finally {
  file.close(); // you must remember this every time
}
```

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>
using namespace std;

struct Logger {
    string name;
    Logger(string n) : name(n) { cout << "open " << name << "\n"; }
    ~Logger() { cout << "close " << name << "\n"; }   // runs automatically
};

int main() {
    {
        Logger a("a.txt");
        cout << "using a\n";
    }                                     // a is closed here, no finally needed

    unique_ptr<Logger> u = make_unique<Logger>("u.txt");   // one owner
    // unique_ptr<Logger> u2 = u;         // compile error: can't copy
    unique_ptr<Logger> u2 = move(u);      // ownership moves, u is now empty

    shared_ptr<Logger> s1 = make_shared<Logger>("s.txt");
    {
        shared_ptr<Logger> s2 = s1;       // two owners now
        cout << "owners: " << s1.use_count() << "\n";   // 2
    }
    cout << "owners: " << s1.use_count() << "\n";       // 1
    return 0;
}                                         // u2 and s1 clean up here
```

### What's different

- Default to `unique_ptr`. Only use `shared_ptr` when ownership is really shared.
- `make_unique` and `make_shared` replace `new`.
- Two `shared_ptr`s pointing at each other never reach zero and leak. Break the cycle with `weak_ptr`.
- `lock_guard` (mutexes), `ifstream` (files) and `vector` (memory) are all RAII. You'll see this pattern everywhere in systems code.

### Common mistakes

- Using a `unique_ptr` after moving out of it. It's now null.
- Making a `shared_ptr` from a raw pointer twice. Two separate counts, double free.
- Mixing smart pointers with manual `delete`.

### Exercises

**Exercise 1.** Write a `Timer` class that prints how many milliseconds passed between its creation and destruction.

<details><summary>Hint</summary>

Store `chrono::steady_clock::now()` in the constructor. In the destructor, subtract and cast to milliseconds.

</details>

<details><summary>Solution</summary>

```cpp
#include <chrono>
#include <iostream>
#include <string>
using namespace std;

class Timer {
    string label;
    chrono::steady_clock::time_point start;
public:
    Timer(string l) : label(l), start(chrono::steady_clock::now()) {}
    ~Timer() {
        auto ms = chrono::duration_cast<chrono::milliseconds>(
            chrono::steady_clock::now() - start).count();
        cout << label << " took " << ms << " ms\n";
    }
};

int main() {
    {
        Timer t("loop");
        long long sum = 0;
        for (int i = 0; i < 50000000; i++) sum += i;
        cout << sum << "\n";
    }   // the destructor prints the time here
    return 0;
}
```

</details>

**Exercise 2.** Convert `Report* r = new Report{"Q4"}; ... delete r;` to a smart pointer.

<details><summary>Hint</summary>

`make_unique<Report>(...)`, then use `->` as before.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Report { string title; };

int main() {
    auto r = make_unique<Report>(Report{"Q4"});
    cout << r->title << "\n";
    return 0;   // freed automatically, even if something above throws
}
```

</details>

**Exercise 3.** Build a linked list where each node owns the next one with `unique_ptr<Node>`.

<details><summary>Hint</summary>

To walk it, use raw non-owning pointers from `.get()`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <memory>
using namespace std;

struct Node {
    int val;
    unique_ptr<Node> next;   // each node owns the next one
    Node(int v) : val(v) {}
};

int main() {
    auto head = make_unique<Node>(1);
    head->next = make_unique<Node>(2);
    head->next->next = make_unique<Node>(3);
    for (Node* p = head.get(); p; p = p->next.get()) cout << p->val << " ";
    cout << "\n";   // 1 2 3
    return 0;       // the whole list frees itself: 1 frees 2, which frees 3
}
```

</details>

### Quiz

1. When does a local object's destructor run?
   - a) When the GC decides
   - b) When it goes out of scope
   - c) Only when you call it
   - d) When the program exits

   <details><summary>Answer</summary>

   **b)** When it goes out of scope. It's deterministic: the closing brace of its scope.

   </details>

2. unique_ptr\<T> b = a; (a is a unique_ptr). Result?
   - a) Both own it
   - b) Compile error
   - c) a is copied deeply
   - d) Runtime error

   <details><summary>Answer</summary>

   **b)** Compile error. unique_ptr can't be copied. Use std::move(a) to transfer ownership.

   </details>

3. When does shared_ptr free the object?
   - a) When any owner is destroyed
   - b) When the use count reaches 0
   - c) Never
   - d) At program exit

   <details><summary>Answer</summary>

   **b)** When the use count reaches 0. It counts owners and frees when the last one goes away.

   </details>

4. Two objects hold shared_ptrs to each other. Result?
   - a) Freed normally
   - b) Memory leak
   - c) Compile error
   - d) Crash

   <details><summary>Answer</summary>

   **b)** Memory leak. Each keeps the other's count above zero. Make one side a weak_ptr.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "RAII and smart pointers", focusing on destructors, RAII, unique_ptr, shared_ptr, weak_ptr, and std::move for ownership. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 14. Classes and polymorphism

_About 4 hours_

### In simple terms

C++ classes look like JS classes with types. Members are `private` or `public` (a `class` is private by default, a `struct` is public by default). Constructors use an **initializer list** (`: owner(o)`) to set members before the body runs.

Objects are **values**. `BankAccount b = a;` makes a full copy, unlike JS where both names would point at one object. Objects also don't need `new`; they usually live on the stack.

For polymorphism, JS methods always look up the real object's version at runtime. In C++, a method only does that if it's marked `virtual`. An abstract class with `= 0` methods is C++'s version of a TypeScript interface. You'll use this pattern for plugins, storage backends, model providers and anything else with swappable implementations.

### JavaScript vs C++

**A class**

```js
class BankAccount {
  #balance = 0;
  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }
  get balance() {
    return this.#balance;
  }
}
const acc = new BankAccount("Asha");
acc.deposit(500);
const same = acc; // same object, not a copy
```

```cpp
#include <iostream>
#include <string>
using namespace std;

class BankAccount {
private:
    string owner;
    long long balance = 0;
    static int count;                          // shared by all accounts

public:
    BankAccount(string o) : owner(o) { count++; }   // initializer list
    void deposit(long long amount) {
        if (amount > 0) balance += amount;
    }
    long long getBalance() const { return balance; } // const: doesn't modify
    static int total() { return count; }
};

int BankAccount::count = 0;                    // define the static member once

int main() {
    BankAccount acc("Asha");                   // no new: lives on the stack
    acc.deposit(500);
    BankAccount copy = acc;                    // a full copy, not a shared reference
    copy.deposit(100);
    cout << acc.getBalance() << " " << copy.getBalance() << "\n";   // 500 600
    cout << BankAccount::total() << "\n";      // 1: the copy used the copy constructor
    return 0;
}
```

**Interfaces and virtual**

```js
// TypeScript
interface Storage {
  get(key: string): string | undefined;
}
class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get(key: string) { return this.data.get(key); }
}
```

```cpp
#include <iostream>
#include <memory>
#include <optional>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Storage {                                       // abstract class = interface
public:
    virtual optional<string> get(const string& key) const = 0;   // pure virtual
    virtual void put(const string& key, string value) = 0;
    virtual ~Storage() = default;                     // always virtual in a base class
};

class MemoryStorage : public Storage {
    unordered_map<string, string> data;
public:
    optional<string> get(const string& key) const override {
        auto it = data.find(key);
        if (it == data.end()) return nullopt;
        return it->second;
    }
    void put(const string& key, string value) override { data[key] = value; }
};

class LoggingStorage : public Storage {               // wraps another storage
    unique_ptr<Storage> inner;
public:
    LoggingStorage(unique_ptr<Storage> s) : inner(move(s)) {}
    optional<string> get(const string& key) const override {
        cout << "GET " << key << "\n";
        return inner->get(key);
    }
    void put(const string& key, string value) override {
        cout << "PUT " << key << "\n";
        inner->put(key, value);
    }
};

int main() {
    unique_ptr<Storage> store = make_unique<LoggingStorage>(make_unique<MemoryStorage>());
    store->put("user:1", "Asha");
    cout << store->get("user:1").value_or("missing") << "\n";   // Asha
    cout << store->get("user:2").value_or("missing") << "\n";   // missing
    return 0;
}
```

### What's different

- `virtual` is opt-in. Without it, a call through a base pointer runs the base version.
- `override` makes the compiler check that you really are overriding something. Always write it.
- Polymorphism needs a pointer or reference. Copying a derived object into a base variable "slices" off the derived part.
- Give every base class a `virtual` destructor so deleting through a base pointer cleans up the derived part too.
- `const` after a method means it won't change the object, so you can call it on const objects.

### Common mistakes

- Forgetting the `;` after the closing `}` of a class.
- Forgetting `virtual` and getting the base version called.
- Assuming `b = a` shares state like JS.

### Exercises

**Exercise 1.** Write an `IntStack` class with a private vector and `push`, `pop`, `top`, `empty`. Throw an error on pop or top when empty.

<details><summary>Hint</summary>

`throw runtime_error("...")` from `<stdexcept>`. Mark `top` and `empty` as `const`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class IntStack {
    vector<int> data;
public:
    void push(int x) { data.push_back(x); }
    void pop() {
        if (data.empty()) throw runtime_error("pop on empty stack");
        data.pop_back();
    }
    int top() const {
        if (data.empty()) throw runtime_error("top on empty stack");
        return data.back();
    }
    bool empty() const { return data.empty(); }
};

int main() {
    IntStack s;
    s.push(1);
    s.push(2);
    cout << s.top() << "\n";   // 2
    s.pop();
    s.pop();
    try { s.pop(); } catch (const runtime_error& e) { cout << e.what() << "\n"; }
    return 0;
}
```

</details>

**Exercise 2.** Show the difference between a virtual and a non-virtual method when called through a base reference.

<details><summary>Hint</summary>

Make two methods in Base, only one virtual. Override both in Derived. Call both through `const Base&`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
using namespace std;

class Base {
public:
    void hello() const { cout << "Base\n"; }               // not virtual
    virtual void hi() const { cout << "Base hi\n"; }
    virtual ~Base() = default;
};

class Derived : public Base {
public:
    void hello() const { cout << "Derived\n"; }             // hides, doesn't override
    void hi() const override { cout << "Derived hi\n"; }
};

int main() {
    Derived d;
    const Base& ref = d;
    ref.hello();   // Base: picked from the declared type at compile time
    ref.hi();      // Derived hi: picked from the real object at runtime
    return 0;
}
```

</details>

**Exercise 3.** Design an `LlmProvider` interface with `string complete(const string& prompt)`. Add a `FakeProvider` for tests that echoes the prompt, and a function that takes any provider.

<details><summary>Hint</summary>

Abstract base with a pure virtual method and a virtual destructor. The function takes `LlmProvider&`.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
using namespace std;

class LlmProvider {
public:
    virtual string complete(const string& prompt) = 0;
    virtual ~LlmProvider() = default;
};

class FakeProvider : public LlmProvider {
public:
    int calls = 0;
    string complete(const string& prompt) override {
        calls++;
        return "echo: " + prompt;
    }
};

string summarize(LlmProvider& llm, const string& text) {
    return llm.complete("Summarize: " + text);   // works with any provider
}

int main() {
    FakeProvider fake;
    cout << summarize(fake, "C++ notes") << "\n";   // echo: Summarize: C++ notes
    cout << fake.calls << "\n";                      // 1
    return 0;
}
```

</details>

### Quiz

1. Default member access in a class?
   - a) public
   - b) private
   - c) protected
   - d) Depends on the compiler

   <details><summary>Answer</summary>

   **b)** private. class defaults to private, struct defaults to public. That's the only difference between them.

   </details>

2. BankAccount b = a; then b.deposit(100). Does a change?
   - a) Yes
   - b) No, b is a separate copy
   - c) Only the static count
   - d) Compile error

   <details><summary>Answer</summary>

   **b)** No, b is a separate copy. Objects are values in C++. Use a reference or pointer to share.

   </details>

3. A non-virtual method is called through a Base& that refers to a Derived. Which version runs?
   - a) Derived
   - b) Base
   - c) Both
   - d) It's a compile error

   <details><summary>Answer</summary>

   **b)** Base. Without virtual, the choice is made at compile time from the declared type.

   </details>

4. Why give a base class a virtual destructor?
   - a) Speed
   - b) So deleting a derived object through a base pointer runs the derived destructor
   - c) It's required to compile
   - d) To make it abstract

   <details><summary>Answer</summary>

   **b)** So deleting a derived object through a base pointer runs the derived destructor. Otherwise only the base part is destroyed, which leaks or corrupts the derived part.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Classes and polymorphism", focusing on classes, access control, constructors with initializer lists, const methods, value semantics, virtual functions, abstract classes as interfaces, and virtual destructors. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 15. Templates and move semantics

_About 3 hours_

### In simple terms

**Templates** are C++'s generics, like `<T>` in TypeScript. You write `biggest<T>` once and the compiler generates a separate version for each type you use it with. The whole STL is built from templates: `vector<int>` and `vector<string>` are two generated classes.

**Move semantics** fix the cost of C++'s copy-by-default. A vector is really a small object holding a pointer to a heap buffer. Copying it copies the whole buffer. **Moving** it just hands the pointer over to the new owner and leaves the old one empty. `std::move(x)` says "I'm done with x, take its guts".

JS never needs this, because objects are always shared by reference. In C++ you get value semantics and speed together, as long as you move where it matters.

### JavaScript vs C++

```js
// TypeScript generics are the closest match
function biggest<T>(items: T[]): T {
  return items.reduce((best, x) => (x > best ? x : best));
}
// JS never copies objects on assignment
const a = new Array(1_000_000).fill(1);
const b = a;   // same array, nothing copied
```

```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

template <typename T>
T biggest(const vector<T>& items) {          // like biggest<T>(items: T[]): T
    T best = items[0];
    for (const T& x : items) if (best < x) best = x;
    return best;
}

template <typename T>
class Box {
    T value;
public:
    Box(T v) : value(move(v)) {}            // move the argument in: no extra copy
    const T& get() const { return value; }
};

int main() {
    cout << biggest(vector<int>{3, 9, 2}) << "\n";                       // 9
    cout << biggest(vector<string>{"kiwi", "apple", "mango"}) << "\n";   // mango
    Box<string> b("hello");
    cout << b.get() << "\n";

    vector<int> big(1000000, 1);
    vector<int> moved = move(big);   // steals the buffer: no million-int copy
    cout << moved.size() << " " << big.size() << "\n";   // 1000000 0 (big is empty now)
    return 0;
}
```

### What's different

- Template errors can be long. Read the first few lines, which usually name your line and the type that failed.
- Template code usually lives in headers, because the compiler needs the full definition to generate each version.
- A moved-from object is valid but empty (or unspecified). Don't read it; only assign to it or destroy it.
- Returning a local by value (`return result;`) is already moved or optimized away. Don't write `return move(result);`.

### Common mistakes

- Using a variable after `move`.
- `std::move` on a `const` object. It silently copies instead.
- Passing a big object by value into a constructor and then copying it again inside, instead of moving it.

### Exercises

**Exercise 1.** Write a template `printAll` that prints any vector.

<details><summary>Hint</summary>

`template <typename T> void printAll(const vector<T>& items)`

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <typename T>
void printAll(const vector<T>& items) {
    for (const T& x : items) cout << x << " ";
    cout << "\n";
}

int main() {
    printAll(vector<int>{1, 2, 3});
    printAll(vector<string>{"a", "b"});
    printAll(vector<double>{1.5, 2.5});
    return 0;
}
```

</details>

**Exercise 2.** Make a generic `Stack<T>` class whose `pop` returns the value. Use moves to avoid copies.

<details><summary>Hint</summary>

Move from `data.back()` into a local, `pop_back()`, return the local.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>
#include <vector>
using namespace std;

template <typename T>
class Stack {
    vector<T> data;
public:
    void push(T x) { data.push_back(move(x)); }
    T pop() {
        if (data.empty()) throw runtime_error("empty");
        T top = move(data.back());
        data.pop_back();
        return top;
    }
    bool empty() const { return data.empty(); }
};

int main() {
    Stack<string> s;
    s.push("first");
    s.push("second");
    cout << s.pop() << "\n";   // second
    Stack<int> n;
    n.push(42);
    cout << n.pop() << "\n";   // 42
    return 0;
}
```

</details>

**Exercise 3.** Time a copy and a move of a vector with 20 million ints. Compile with `-O2`.

<details><summary>Hint</summary>

`chrono::steady_clock::now()` before and after each line.

</details>

<details><summary>Solution</summary>

```cpp
#include <chrono>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    using clk = chrono::steady_clock;
    vector<int> a(20000000, 7);

    auto t1 = clk::now();
    vector<int> copied = a;             // copies 20 million ints
    auto t2 = clk::now();
    vector<int> moved = move(a);        // just takes the buffer pointer
    auto t3 = clk::now();

    auto us = [](auto d) { return chrono::duration_cast<chrono::microseconds>(d).count(); };
    cout << "copy: " << us(t2 - t1) << " us, move: " << us(t3 - t2) << " us\n";
    cout << copied.size() + moved.size() << "\n";
    return 0;
}
```

</details>

### Quiz

1. What is the closest JS/TS feature to C++ templates?
   - a) Classes
   - b) TypeScript generics
   - c) Prototypes
   - d) Decorators

   <details><summary>Answer</summary>

   **b)** TypeScript generics. Both let you write code once for many types. C++ generates real code per type at compile time.

   </details>

2. What does std::move(v) do by itself?
   - a) Moves memory right away
   - b) Marks v as OK to steal from; the move happens when it's used to build or assign another object
   - c) Deletes v
   - d) Copies v

   <details><summary>Answer</summary>

   **b)** Marks v as OK to steal from; the move happens when it's used to build or assign another object. It's just a cast. The actual stealing happens in the move constructor or move assignment.

   </details>

3. After vector\<int> b = move(a); what should you do with a?
   - a) Read it as normal
   - b) Only assign a new value to it or let it be destroyed
   - c) Delete it
   - d) Move it again to b

   <details><summary>Answer</summary>

   **b)** Only assign a new value to it or let it be destroyed. It's valid but has no useful contents.

   </details>

4. Why do templates usually live in header files?
   - a) Style
   - b) The compiler needs the full code to generate each type's version
   - c) They're faster there
   - d) They can't be in .cpp files at all

   <details><summary>Answer</summary>

   **b)** The compiler needs the full code to generate each type's version. Each file that uses vector\<Foo> needs the template's full body to stamp out that version.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Templates and move semantics", focusing on function and class templates as generics, std::move, why moves are cheap, and return value optimization. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 16. Projects, CMake and debugging

_About 3 hours_

### In simple terms

Real C++ projects split code into **headers** (`.h`, the declarations: what exists) and **source files** (`.cpp`, the definitions: how it works). Other files `#include` the header. `#pragma once` stops a header from being pasted twice.

Each `.cpp` is compiled on its own, then the **linker** joins them. If you declare a function but never define it (or forget to add its `.cpp` to the build), you get a linker error: `Undefined symbols` on Mac, `undefined reference` on Linux.

**CMake** is the standard build tool, similar to `package.json` scripts plus a bundler config. For debugging, build with `-g` and use `lldb` (Mac) or `gdb` (Linux), or the VS Code debugger. Turn on **sanitizers** while learning: they catch memory bugs at the exact line.

### JavaScript vs C++

```js
// package.json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts"
  }
}
// src/math.ts exports add(), src/index.ts imports it
```

```cpp
// math_utils.h: declarations (the "what")
#pragma once
int add(int a, int b);

// math_utils.cpp: definitions (the "how")
#include "math_utils.h"
int add(int a, int b) { return a + b; }

// main.cpp
#include <iostream>
#include "math_utils.h"
int main() { std::cout << add(2, 3) << "\n"; }

# CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(calc CXX)
set(CMAKE_CXX_STANDARD 17)
add_executable(calc main.cpp math_utils.cpp)
target_compile_options(calc PRIVATE -Wall -Wextra)

# Build (brew install cmake first):
#   cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
#   cmake --build build && ./build/calc
```

### What's different

- Debug builds (`-O0 -g`) are slow but easy to step through. Release builds (`-O2` or `-O3`) can be 10x faster. Always benchmark in Release.
- `-fsanitize=address` (ASan) catches out-of-bounds reads, use-after-free and leaks. `-fsanitize=thread` (TSan) catches data races. `-fsanitize=undefined` catches overflow and similar UB.
- Use double quotes for your own headers (`"math_utils.h"`) and angle brackets for system headers (`<vector>`).
- Package managers exist (vcpkg, Conan), but many projects still vendor dependencies or use CMake's `FetchContent`. There's no single npm.

### Common mistakes

- Defining a normal function in a header that's included by two `.cpp` files: "duplicate symbol" linker error. Declare in the header, define in one `.cpp` (or mark it `inline`).
- Forgetting to add a new `.cpp` to `add_executable`.
- Measuring speed in a Debug build.

### Exercises

**Exercise 1.** Split your `IntStack` class into `int_stack.h` and `int_stack.cpp`, use it from `main.cpp`, and build with CMake.

<details><summary>Hint</summary>

The class body with method declarations goes in the header. Definitions in the .cpp look like `void IntStack::push(int x) { ... }`.

</details>

<details><summary>Solution</summary>

```cpp
// int_stack.h
#pragma once
#include <vector>

class IntStack {
    std::vector<int> data;
public:
    void push(int x);
    void pop();
    int top() const;
    bool empty() const;
};

// int_stack.cpp
#include "int_stack.h"
#include <stdexcept>

void IntStack::push(int x) { data.push_back(x); }
void IntStack::pop() {
    if (data.empty()) throw std::runtime_error("empty");
    data.pop_back();
}
int IntStack::top() const {
    if (data.empty()) throw std::runtime_error("empty");
    return data.back();
}
bool IntStack::empty() const { return data.empty(); }

// main.cpp
#include <iostream>
#include "int_stack.h"
int main() {
    IntStack s;
    s.push(7);
    std::cout << s.top() << "\n";
}

# CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(stack CXX)
set(CMAKE_CXX_STANDARD 17)
add_executable(stack main.cpp int_stack.cpp)
```

</details>

**Exercise 2.** Debug a program with lldb: set a breakpoint in a function, run, print a variable, and step.

<details><summary>Hint</summary>

Compile with `-g`. Commands: `b`, `r`, `p`, `n`, `s`, `bt`.

</details>

<details><summary>Solution</summary>

Compile with debug info, then start lldb:

```bash
clang++ -std=c++17 -g -O0 main.cpp -o main
lldb ./main
(lldb) b isPrime          # breakpoint on a function (or: b main.cpp:12)
(lldb) r                  # run until the breakpoint
(lldb) p n                # print a variable
(lldb) n                  # next line (step over)
(lldb) s                  # step into a call
(lldb) bt                 # backtrace: the call stack
(lldb) c                  # continue
(lldb) q                  # quit
```

`bt` after a crash shows you exactly which function chain led there. In VS Code, the CodeLLDB extension gives you the same thing with clickable breakpoints.

</details>

**Exercise 3.** Add a CMake option so Debug builds use AddressSanitizer and UndefinedBehaviorSanitizer automatically.

<details><summary>Hint</summary>

Use a generator expression `$<$<CONFIG:Debug>:...>` for both compile and link options.

</details>

<details><summary>Solution</summary>

```cmake
# CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(app CXX)
set(CMAKE_CXX_STANDARD 17)
add_executable(app main.cpp)
target_compile_options(app PRIVATE -Wall -Wextra
    $<$<CONFIG:Debug>:-fsanitize=address,undefined -fno-omit-frame-pointer>)
target_link_options(app PRIVATE
    $<$<CONFIG:Debug>:-fsanitize=address,undefined>)

# Debug:   cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug   && cmake --build build
# Release: cmake -S . -B rel   -DCMAKE_BUILD_TYPE=Release && cmake --build rel
```

</details>

### Quiz

1. What does #pragma once do?
   - a) Runs code once
   - b) Stops the header from being included twice in the same .cpp
   - c) Makes the file faster
   - d) Links the library

   <details><summary>Answer</summary>

   **b)** Stops the header from being included twice in the same .cpp. Without it (or include guards), including a header twice causes redefinition errors.

   </details>

2. "Undefined symbols for architecture arm64: add(int, int)" means:
   - a) Syntax error
   - b) add was declared but its definition wasn't linked in
   - c) A runtime crash
   - d) Missing #include

   <details><summary>Answer</summary>

   **b)** add was declared but its definition wasn't linked in. It's a linker error. Check that the .cpp with the definition is part of the build.

   </details>

3. Which build should you benchmark?
   - a) Debug (-O0)
   - b) Release (-O2/-O3)
   - c) Either
   - d) Sanitizer build

   <details><summary>Answer</summary>

   **b)** Release (-O2/-O3). Debug turns off optimizations, so timings mean little.

   </details>

4. Which sanitizer finds data races between threads?
   - a) ASan
   - b) TSan
   - c) UBSan
   - d) None

   <details><summary>Answer</summary>

   **b)** TSan. ThreadSanitizer. ASan finds memory errors, UBSan finds undefined behavior like overflow.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Projects, CMake and debugging", focusing on header and source files, #pragma once, linker errors, CMake, Debug vs Release builds, sanitizers, and lldb. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

---

# Phase: Systems for backend and AI (Weeks 10 to 14)

Files, threads, sockets, performance, AI kernels.

## 17. Files and system calls

_About 3 hours_

### In simple terms

Node's `fs.readFile` is a convenience layer. Underneath, Node (through libuv) calls the operating system's **system calls**: `open`, `read`, `write`, `close`. C++ lets you use both layers.

The high level is `ifstream` and `ofstream`. They're buffered and close themselves when they go out of scope (RAII again). The low level is POSIX: `open` returns a **file descriptor**, which is just an int the kernel uses as a handle. 0, 1 and 2 are stdin, stdout and stderr. Sockets are file descriptors too, which is why the next topics use the same `read` and `write`.

Every system call is a trip into the kernel, and that has a cost. Buffering groups many small writes into one call. That's why writing `"\n"` is faster than `endl`, which forces a flush every time.

### JavaScript vs C++

```js
const fs = require("fs");
fs.writeFileSync("notes.txt", "line one\nline two\n");
const lines = fs.readFileSync("notes.txt", "utf8").split("\n");
console.log(lines[0]);
// libuv calls open/read/write/close for you
```

```cpp
#include <fcntl.h>
#include <unistd.h>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>
using namespace std;

int main() {
    // High level: buffered, closes itself (RAII)
    {
        ofstream out("notes.txt");
        out << "line one\nline two\n";
    }                                         // file is flushed and closed here
    ifstream in("notes.txt");
    if (!in) { cerr << "cannot open\n"; return 1; }
    string line;
    while (getline(in, line)) cout << "read: " << line << "\n";

    // Low level: the POSIX system calls underneath
    int fd = open("notes.txt", O_RDONLY);     // fd is just an int handle
    if (fd < 0) { perror("open"); return 1; }
    char buf[64];
    ssize_t n = read(fd, buf, sizeof(buf));   // bytes actually read
    close(fd);
    cout << "syscall read " << n << " bytes\n";   // 18
    return 0;
}
```

### What's different

- `read` returns the number of bytes read, 0 at end of file, and -1 on error. It may return fewer bytes than you asked for, so loop.
- On failure, system calls set `errno`. `perror("open")` prints a readable message like `open: No such file or directory`.
- `cerr` writes to stderr (fd 2), like `console.error`.
- `int main(int argc, char* argv[])` gives you command-line arguments, like `process.argv`.
- Run `strace ./app` on Linux (or `dtruss` on Mac) to see every system call your program makes. Try it on a Node script too.

### Common mistakes

- Not checking if the open succeeded.
- Assuming one `read` gets the whole file.
- Forgetting `close(fd)` in low-level code. File descriptors are limited per process, and leaks show up as "Too many open files".

### Exercises

**Exercise 1.** Write a mini `wc`: take a file name from `argv` and print the line, word and character counts.

<details><summary>Hint</summary>

`getline` for lines, an `istringstream` with `>>` for words.

</details>

<details><summary>Solution</summary>

```cpp
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 2) { cerr << "usage: ./wc file\n"; return 1; }
    ifstream in(argv[1]);
    if (!in) { cerr << "cannot open " << argv[1] << "\n"; return 1; }
    long long lines = 0, words = 0, chars = 0;
    string line, w;
    while (getline(in, line)) {
        lines++;
        chars += line.size() + 1;   // +1 for the newline
        istringstream ss(line);
        while (ss >> w) words++;
    }
    cout << lines << " " << words << " " << chars << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Write a file copy using only `open`, `read`, `write` and `close`, in 4 KB chunks.

<details><summary>Hint</summary>

Loop `while ((n = read(src, buf, sizeof buf)) > 0)`, then write exactly n bytes.

</details>

<details><summary>Solution</summary>

```cpp
#include <fcntl.h>
#include <unistd.h>
#include <cstdio>

int main(int argc, char* argv[]) {
    if (argc < 3) { fprintf(stderr, "usage: ./cp src dst\n"); return 1; }
    int src = open(argv[1], O_RDONLY);
    int dst = open(argv[2], O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (src < 0 || dst < 0) { perror("open"); return 1; }
    char buf[4096];
    ssize_t n;
    while ((n = read(src, buf, sizeof(buf))) > 0) {
        if (write(dst, buf, n) != n) { perror("write"); return 1; }
    }
    close(src);
    close(dst);
    return n < 0 ? 1 : 0;
}
```

</details>

**Exercise 3.** Write `logLine(msg)` that appends a timestamped line to `app.log`.

<details><summary>Hint</summary>

`ofstream out("app.log", ios::app)`. For the time: `time`, `localtime`, `strftime`.

</details>

<details><summary>Solution</summary>

```cpp
#include <ctime>
#include <fstream>
#include <iostream>
#include <string>
using namespace std;

void logLine(const string& msg) {
    ofstream out("app.log", ios::app);   // append, don't overwrite
    time_t now = time(nullptr);
    char stamp[32];
    strftime(stamp, sizeof(stamp), "%Y-%m-%d %H:%M:%S", localtime(&now));
    out << stamp << " " << msg << "\n";
}

int main() {
    logLine("server started");
    logLine("request /health");
    cout << "check app.log\n";
    return 0;
}
```

</details>

### Quiz

1. Which file descriptor is stdout?
   - a) 0
   - b) 1
   - c) 2
   - d) 3

   <details><summary>Answer</summary>

   **b)** 1. 0 is stdin, 1 is stdout, 2 is stderr. New files usually get 3 and up.

   </details>

2. When does an ifstream close its file?
   - a) Never automatically
   - b) When it goes out of scope
   - c) When the program exits only
   - d) After the first read

   <details><summary>Answer</summary>

   **b)** When it goes out of scope. Its destructor closes it. That's RAII.

   </details>

3. read(fd, buf, 4096) returns 0. What does it mean?
   - a) Error
   - b) End of file
   - c) Read 4096 bytes
   - d) Try again

   <details><summary>Answer</summary>

   **b)** End of file. 0 means EOF. -1 means error, and then you check errno.

   </details>

4. Why is buffered output faster than many tiny write() calls?
   - a) It compresses data
   - b) It makes fewer system calls into the kernel
   - c) It skips the disk
   - d) It uses threads

   <details><summary>Answer</summary>

   **b)** It makes fewer system calls into the kernel. Each system call has overhead. Buffering batches many writes into one.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Files and system calls", focusing on ifstream/ofstream, file descriptors, POSIX open/read/write/close, errno, and buffering. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 18. Threads and concurrency

_About 4 hours_

### In simple terms

Node runs your JavaScript on **one thread**. Parallel work goes to libuv's thread pool (for files, DNS and crypto) or to `worker_threads`, which talk by passing messages. You rarely deal with shared memory.

C++ gives you real threads that **share all memory**. That's fast, but if two threads change the same variable at the same time without protection, you get a **data race**. The result is wrong numbers, different on every run, and technically undefined behavior.

The toolkit: `mutex` plus `lock_guard` lets one thread at a time into a section (RAII unlocks it). `atomic` handles simple counters without locks. `condition_variable` lets a thread sleep until there's work. `async` and `future` are the closest thing to a Promise. Job queues, connection pools, and inference servers batching requests all use this.

### JavaScript vs C++

```js
const { Worker } = require("worker_threads");
// Workers don't share normal objects: they pass messages
const w = new Worker("./sum.js", { workerData: { from: 0, to: 1e6 } });
w.on("message", (total) => console.log(total));

// Promise-style async result
const p = new Promise((resolve) => resolve(42));
p.then((v) => console.log(v));
```

```cpp
#include <atomic>
#include <future>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>
using namespace std;

int main() {
    // 1. Shared counter protected by a mutex
    long long counter = 0;
    mutex m;
    vector<thread> workers;
    for (int t = 0; t < 4; t++) {
        workers.emplace_back([&] {
            for (int i = 0; i < 100000; i++) {
                lock_guard<mutex> lock(m);   // unlocks automatically (RAII)
                counter++;
            }
        });
    }
    for (auto& w : workers) w.join();       // wait for all, like await Promise.all
    cout << counter << "\n";                // 400000

    // 2. atomic: lock-free for simple counters
    atomic<long long> hits{0};
    thread a([&] { for (int i = 0; i < 100000; i++) hits++; });
    thread b([&] { for (int i = 0; i < 100000; i++) hits++; });
    a.join();
    b.join();
    cout << hits << "\n";                   // 200000

    // 3. async/future: the closest thing to a Promise
    future<long long> f = async(launch::async, [] {
        long long s = 0;
        for (int i = 1; i <= 1000000; i++) s += i;
        return s;
    });
    cout << f.get() << "\n";                // 500000500000 (get() waits, like await)
    return 0;
}
```

### What's different

- Every `thread` must be `join()`ed (wait for it) or `detach()`ed before it's destroyed, or the program aborts.
- `lock_guard` is RAII for locks. Never call `m.lock()`/`m.unlock()` by hand.
- Keep locks short. Do the slow work outside the lock and only touch shared data inside it.
- Deadlock: thread 1 holds lock A and waits for B, thread 2 holds B and waits for A. Always take locks in the same order, or use `scoped_lock` to take several at once.
- On Linux, link with `-pthread`. On Mac it works without the flag.

### Common mistakes

- Capturing a local by reference `[&]` in a thread that outlives the function. The thread reads freed stack memory.
- Forgetting to join.
- Calling `cv.wait` without a condition. Threads can wake up for no reason (spurious wakeups), so always pass the predicate.

### Exercises

**Exercise 1.** See a data race for yourself: two threads each add 1 to a shared counter a million times without a lock. Run it several times with `-O0`.

<details><summary>Hint</summary>

Expected 2000000. You'll see smaller numbers that change on each run. Then compile with `-fsanitize=thread` and read the report.

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <thread>
using namespace std;

int main() {
    long long counter = 0;
    auto work = [&] { for (int i = 0; i < 1000000; i++) counter++; };   // data race!
    thread a(work), b(work);
    a.join();
    b.join();
    cout << counter << "\n";   // usually less than 2000000, different each run
    return 0;
}
// counter++ is really read, add, write. Two threads interleave those steps
// and overwrite each other's updates. Fix: mutex, or atomic<long long>.
```

</details>

**Exercise 2.** Build a thread-safe job queue: a producer pushes jobs 1 to 5, a worker thread processes them, and the worker stops cleanly when the queue is closed.

<details><summary>Hint</summary>

`queue` + `mutex` + `condition_variable`. `pop` waits until there's a job or the queue is closed.

</details>

<details><summary>Solution</summary>

```cpp
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>
using namespace std;

class JobQueue {
    queue<int> jobs;
    mutex m;
    condition_variable cv;
    bool closed = false;
public:
    void push(int job) {
        { lock_guard<mutex> lock(m); jobs.push(job); }
        cv.notify_one();                       // wake one waiting worker
    }
    void close() {
        { lock_guard<mutex> lock(m); closed = true; }
        cv.notify_all();
    }
    bool pop(int& job) {
        unique_lock<mutex> lock(m);
        cv.wait(lock, [&] { return !jobs.empty() || closed; });   // sleeps, no busy loop
        if (jobs.empty()) return false;        // closed and drained
        job = jobs.front();
        jobs.pop();
        return true;
    }
};

int main() {
    JobQueue q;
    thread worker([&] {
        int job;
        while (q.pop(job)) cout << "processed job " << job << "\n";
    });
    for (int i = 1; i <= 5; i++) q.push(i);
    q.close();
    worker.join();
    return 0;
}
```

</details>

**Exercise 3.** Sum a vector of 10 million ones in parallel: split it into 4 parts and use `async` for each.

<details><summary>Hint</summary>

Each task gets a `begin` and `end` iterator. The last part takes whatever is left. Add up the `get()` results.

</details>

<details><summary>Solution</summary>

```cpp
#include <future>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    vector<int> data(10000000, 1);
    int parts = 4;
    size_t chunk = data.size() / parts;
    vector<future<long long>> results;
    for (int p = 0; p < parts; p++) {
        auto begin = data.begin() + p * chunk;
        auto end = (p == parts - 1) ? data.end() : begin + chunk;
        results.push_back(async(launch::async, [begin, end] {
            return accumulate(begin, end, 0LL);
        }));
    }
    long long total = 0;
    for (auto& f : results) total += f.get();
    cout << total << "\n";   // 10000000
    return 0;
}
```

</details>

### Quiz

1. What does t.join() do?
   - a) Starts the thread
   - b) Waits for the thread to finish
   - c) Kills the thread
   - d) Merges two threads

   <details><summary>Answer</summary>

   **b)** Waits for the thread to finish. Like awaiting a Promise: the calling thread blocks until t is done.

   </details>

2. Two threads do x++ on the same int with no lock. Result?
   - a) Always correct
   - b) Data race: wrong and unpredictable results
   - c) Compile error
   - d) Deadlock

   <details><summary>Answer</summary>

   **b)** Data race: wrong and unpredictable results. x++ is read-modify-write. Unprotected interleaving loses updates.

   </details>

3. When does lock_guard release the mutex?
   - a) Never
   - b) When it goes out of scope
   - c) After 1 second
   - d) When you call unlock on it

   <details><summary>Answer</summary>

   **b)** When it goes out of scope. RAII again: the destructor unlocks.

   </details>

4. Why pass a predicate to cv.wait(lock, pred)?
   - a) Speed
   - b) It handles spurious wakeups and missed notifications by rechecking the condition
   - c) Required syntax only
   - d) It sets a timeout

   <details><summary>Answer</summary>

   **b)** It handles spurious wakeups and missed notifications by rechecking the condition. A thread can wake with nothing to do. The predicate makes it go back to sleep.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Threads and concurrency", focusing on std::thread, join, data races, mutex and lock_guard, atomic, condition_variable, async/future, and a producer-consumer queue. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 19. Sockets and servers

_About 4 hours_

### In simple terms

Every Express app sits on Node's `http` module, which sits on libuv, which calls the same few system calls you'll use here: `socket()` makes an endpoint, `bind()` attaches it to a port, `listen()` starts accepting, and `accept()` returns a new file descriptor for each client. You then `read` and `write` on it, just like a file.

HTTP is just text over TCP. A request is a line like `GET /health HTTP/1.1`, some headers, and a blank line (`\r\n\r\n`). Writing a tiny server by hand shows you what Express does for you.

A plain `accept` loop is **blocking**: one slow client holds up everyone. There are two ways out. One thread per client (simple, but heavy at 10,000 connections), or one thread watching many sockets with **epoll** (Linux) or **kqueue** (Mac). The second is exactly what Node's event loop does, and what nginx and Redis do too.

### JavaScript vs C++

```js
const http = require("http");
http
  .createServer((req, res) => {
    res.end("hello from node\n");
  })
  .listen(8080);
// try: curl localhost:8080
```

```cpp
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#include <cstdio>
#include <iostream>
#include <string>
using namespace std;

int main() {
    int server = socket(AF_INET, SOCK_STREAM, 0);       // a TCP socket (an fd)
    int yes = 1;
    setsockopt(server, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof(yes));

    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = INADDR_ANY;
    addr.sin_port = htons(8080);                         // network byte order
    if (bind(server, (sockaddr*)&addr, sizeof(addr)) < 0) { perror("bind"); return 1; }
    listen(server, 16);
    cout << "listening on http://localhost:8080\n";

    while (true) {
        int client = accept(server, nullptr, nullptr);    // blocks until someone connects
        if (client < 0) continue;
        char buf[2048];
        ssize_t n = read(client, buf, sizeof(buf) - 1);   // the raw HTTP request text
        if (n > 0) {
            buf[n] = '\0';
            string body = "hello from c++\n";
            string res = "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: " +
                         to_string(body.size()) + "\r\nConnection: close\r\n\r\n" + body;
            write(client, res.data(), res.size());
        }
        close(client);
    }
}
// run it, then in another terminal: curl -v localhost:8080
```

### What's different

- `htons` converts a port to network byte order (big-endian). Your Mac's CPU is little-endian.
- A socket is a file descriptor, so `read`, `write` and `close` work the same as with files.
- TCP is a byte stream, not messages. One `read` can return half a request or two requests. Real servers buffer until they see `\r\n\r\n` and the Content-Length.
- Production C++ servers use libraries (Boost.Asio, Drogon, uWebSockets) on top of epoll/kqueue. You're learning what they wrap.
- `curl -v` shows you the raw request and response text.

### Common mistakes

- Forgetting `SO_REUSEADDR` and getting "Address already in use" after a restart.
- Assuming one `read` returns exactly one full request.
- Not closing client sockets, so file descriptors leak until the server can't accept any more.

### Exercises

**Exercise 1.** Write `handle(request)` that parses the request line and returns `200` with `{"ok":true}` for `GET /health` and `404` for anything else. Test it without a network.

<details><summary>Hint</summary>

`istringstream in(request); in >> method >> path;`

</details>

<details><summary>Solution</summary>

```cpp
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

string handle(const string& request) {
    istringstream in(request);
    string method, path;
    in >> method >> path;                  // from "GET /health HTTP/1.1"
    string status = "200 OK", body;
    if (method == "GET" && path == "/health") body = "{\"ok\":true}";
    else { status = "404 Not Found"; body = "not found"; }
    return "HTTP/1.1 " + status + "\r\nContent-Length: " + to_string(body.size()) +
           "\r\nConnection: close\r\n\r\n" + body;
}

int main() {
    cout << handle("GET /health HTTP/1.1\r\nHost: x\r\n\r\n") << "\n\n";
    cout << handle("GET /nope HTTP/1.1\r\n\r\n") << "\n";
    return 0;
}
```

</details>

**Exercise 2.** Serve each client on its own thread so one slow client doesn't block the others.

<details><summary>Hint</summary>

Move the read/write/close part into a `serve(int client)` function and start `thread(serve, client).detach()`.

</details>

<details><summary>Solution</summary>

```cpp
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#include <cstdio>
#include <string>
#include <thread>
using namespace std;

void serve(int client) {
    char buf[2048];
    ssize_t n = read(client, buf, sizeof(buf));
    if (n > 0) {
        string res = "HTTP/1.1 200 OK\r\nContent-Length: 3\r\nConnection: close\r\n\r\nok\n";
        write(client, res.data(), res.size());
    }
    close(client);
}

int main() {
    int server = socket(AF_INET, SOCK_STREAM, 0);
    int yes = 1;
    setsockopt(server, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof(yes));
    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = INADDR_ANY;
    addr.sin_port = htons(8080);
    if (bind(server, (sockaddr*)&addr, sizeof(addr)) < 0) { perror("bind"); return 1; }
    listen(server, 64);
    while (true) {
        int client = accept(server, nullptr, nullptr);
        if (client < 0) continue;
        thread(serve, client).detach();   // one thread per connection
    }
}
```

</details>

**Exercise 3.** Write a TCP client that connects to your server on 127.0.0.1:8080, sends a GET request and prints the response.

<details><summary>Hint</summary>

`socket`, fill a `sockaddr_in` with `inet_pton`, `connect`, `write`, then `read` until it returns 0.

</details>

<details><summary>Solution</summary>

```cpp
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#include <cstdio>
#include <iostream>
#include <string>
using namespace std;

int main() {
    int sock = socket(AF_INET, SOCK_STREAM, 0);
    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(8080);
    inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);
    if (connect(sock, (sockaddr*)&addr, sizeof(addr)) < 0) { perror("connect"); return 1; }
    string req = "GET /health HTTP/1.1\r\nHost: localhost\r\n\r\n";
    write(sock, req.data(), req.size());
    char buf[4096];
    ssize_t n;
    while ((n = read(sock, buf, sizeof(buf))) > 0) cout.write(buf, n);
    close(sock);
    return 0;
}
```

</details>

### Quiz

1. Correct order of calls for a TCP server?
   - a) listen, socket, bind, accept
   - b) socket, bind, listen, accept
   - c) socket, accept, bind, listen
   - d) bind, socket, accept, listen

   <details><summary>Answer</summary>

   **b)** socket, bind, listen, accept. Make the socket, give it a port, start listening, then accept clients one by one.

   </details>

2. Why call htons(8080)?
   - a) To encrypt the port
   - b) To convert to network byte order (big-endian)
   - c) To check the port is free
   - d) For IPv6

   <details><summary>Answer</summary>

   **b)** To convert to network byte order (big-endian). Network protocols use big-endian. Most CPUs, including Apple Silicon, are little-endian.

   </details>

3. How does Node handle many connections on one thread?
   - a) It creates a thread per connection
   - b) Non-blocking sockets watched by epoll/kqueue in the event loop
   - c) It queues clients and serves them in order
   - d) It uses child processes

   <details><summary>Answer</summary>

   **b)** Non-blocking sockets watched by epoll/kqueue in the event loop. libuv asks the kernel which sockets are ready, then runs only those callbacks.

   </details>

4. What marks the end of HTTP/1.1 headers?
   - a) \n
   - b) \r\n\r\n
   - c) EOF
   - d) A closing brace

   <details><summary>Answer</summary>

   **b)** \r\n\r\n. A blank line, written as CRLF CRLF. The body (if any) comes after it.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Sockets and servers", focusing on TCP sockets, socket/bind/listen/accept, raw HTTP over TCP, byte order, blocking vs non-blocking I/O, and how Node's event loop relates. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 20. Performance and memory layout

_About 3 hours_

### In simple terms

A CPU reads memory in chunks called **cache lines** (64 bytes). Reading memory in order is fast because the next values are already in the cache. Jumping around is slow because every jump can be a trip to main RAM, roughly 100 times slower than the cache.

This is why `vector` (one block, in order) usually beats `list` or a tree, even when Big-O says they're equal. It's why looping over a 2D grid row by row is faster than column by column. And it's why AI libraries store tensors as one flat array.

The rules: measure before optimizing, always measure a Release build (`-O2`), keep data contiguous, avoid copies, and `reserve` when you know the size. JS engines follow the same physics; typed arrays exist for the same reason.

### JavaScript vs C++

```js
const N = 4000;
const grid = new Int32Array(N * N).fill(1); // typed array = one flat block
let s = 0;
for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) s += grid[r * N + c];
// Swap the two loops and it gets slower in JS too: same CPU cache
```

```cpp
#include <chrono>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int N = 4000;
    vector<int> grid(N * N, 1);                 // one flat block, stored row by row
    auto time = [](const char* name, auto fn) {
        auto t = chrono::steady_clock::now();
        long long s = fn();
        auto ms = chrono::duration_cast<chrono::milliseconds>(
            chrono::steady_clock::now() - t).count();
        cout << name << ": sum " << s << " in " << ms << " ms\n";
    };
    time("row by row", [&] {                    // walks memory in order
        long long s = 0;
        for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) s += grid[r * N + c];
        return s;
    });
    time("column by column", [&] {              // jumps N ints on every step
        long long s = 0;
        for (int c = 0; c < N; c++) for (int r = 0; r < N; r++) s += grid[r * N + c];
        return s;
    });
    return 0;
}
// clang++ -std=c++17 -O2 cache.cpp -o cache && ./cache
```

### What's different

- `-O2` turns on inlining, loop vectorization and much more. `-O3 -march=native` goes further and uses your exact CPU's instructions.
- A `vector<vector<int>>` is many separate blocks. For hot 2D data, one flat `vector<int>` with `r * cols + c` indexing is faster.
- Profilers: Instruments (Time Profiler) on Mac, `perf` on Linux. They show which functions take the time.
- Benchmark tips: run several times, use enough work (at least 100 ms), and make sure the result is used so the compiler can't delete the loop.

### Common mistakes

- Optimizing without measuring first.
- Benchmarking a Debug build.
- Using `list` or `map` where a sorted `vector` would do.

### Exercises

**Exercise 1.** Time summing 5 million ints in a `vector` vs a `list`.

<details><summary>Hint</summary>

Write one template function that takes any container and times `accumulate`.

</details>

<details><summary>Solution</summary>

```cpp
#include <chrono>
#include <iostream>
#include <list>
#include <numeric>
#include <vector>
using namespace std;

template <typename C>
void timeSum(const C& c, const char* name) {
    auto t = chrono::steady_clock::now();
    long long s = accumulate(c.begin(), c.end(), 0LL);
    auto us = chrono::duration_cast<chrono::microseconds>(chrono::steady_clock::now() - t).count();
    cout << name << ": " << s << " in " << us << " us\n";
}

int main() {
    vector<int> v(5000000, 1);
    list<int> l(v.begin(), v.end());
    timeSum(v, "vector");
    timeSum(l, "list");   // much slower: nodes are scattered in memory
    return 0;
}
```

</details>

**Exercise 2.** Push 10 million ints into a vector with and without `reserve` first. Compare the times.

<details><summary>Hint</summary>

Wrap the work in a lambda that takes a bool and returns milliseconds.

</details>

<details><summary>Solution</summary>

```cpp
#include <chrono>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    auto run = [](bool reserveFirst) {
        auto t = chrono::steady_clock::now();
        vector<int> v;
        if (reserveFirst) v.reserve(10000000);   // one allocation up front
        for (int i = 0; i < 10000000; i++) v.push_back(i);
        return chrono::duration_cast<chrono::milliseconds>(
            chrono::steady_clock::now() - t).count();
    };
    cout << "no reserve: " << run(false) << " ms\n";
    cout << "reserve:    " << run(true) << " ms\n";
    return 0;
}
```

</details>

**Exercise 3.** This program has a bug that may not crash. Compile it with AddressSanitizer and use the report to fix it.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v(5, 0);
    for (int i = 0; i <= 5; i++) v[i] = i;
    cout << v[4] << "\n";
    return 0;
}
```

<details><summary>Hint</summary>

`clang++ -std=c++17 -g -fsanitize=address,undefined bug.cpp -o bug && ./bug`

</details>

<details><summary>Solution</summary>

ASan stops with `heap-buffer-overflow` and a `WRITE of size 4`, pointing at the line with `v[i] = i`. When `i` is 5, it writes one element past the end. The fix is `i < 5`, or better, `i < (int)v.size()`. Without ASan this bug often runs silently and corrupts nearby memory, which is why sanitizers should be on in every Debug build.

</details>

### Quiz

1. Why is traversing a vector usually faster than a linked list of the same size?
   - a) Better Big-O
   - b) Contiguous memory makes good use of the CPU cache
   - c) Vectors use threads
   - d) Lists are interpreted

   <details><summary>Answer</summary>

   **b)** Contiguous memory makes good use of the CPU cache. Both are O(n), but the list jumps around memory and keeps missing the cache.

   </details>

2. A grid stored row by row. Which loop order is faster?
   - a) Rows outer, columns inner
   - b) Columns outer, rows inner
   - c) Same
   - d) Depends on the compiler only

   <details><summary>Answer</summary>

   **a)** Rows outer, columns inner. The inner loop then walks neighboring addresses.

   </details>

3. What does -O2 do?
   - a) Adds debug info
   - b) Turns on compiler optimizations
   - c) Enables two threads
   - d) Checks for bugs

   <details><summary>Answer</summary>

   **b)** Turns on compiler optimizations. It's the usual Release optimization level.

   </details>

4. What does AddressSanitizer catch?
   - a) Data races
   - b) Out-of-bounds access, use-after-free and leaks
   - c) Logic errors
   - d) Slow code

   <details><summary>Answer</summary>

   **b)** Out-of-bounds access, use-after-free and leaks. TSan is for races. ASan is for memory errors.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "Performance and memory layout", focusing on CPU caches, contiguous memory, loop order, vector vs list, reserve, optimization flags, benchmarking, and sanitizers. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```

## 21. C++ inside AI systems

_About 4 hours_

### In simple terms

When you call an AI library from Python or Node, the language you write is the steering wheel. The engine is C++ (and CUDA on GPUs). PyTorch, NumPy, TensorFlow, ONNX Runtime and llama.cpp all run their heavy loops in C or C++. That's why Python AI code can be fast even though Python itself is slow.

A **tensor** is just a flat array of numbers plus a **shape**. A 2×3 matrix is 6 floats in a row, and element (r, c) lives at index `r * cols + c`. Almost every neural network layer comes down to **matrix multiply**, so making that one loop cache-friendly and parallel is what inference engines spend most of their effort on.

You don't need to train models in C++. But knowing this layer helps you understand inference speed and memory, quantization (storing weights as small ints), vector search for RAG, and how to write a small fast extension when Python or Node is too slow.

### JavaScript vs C++

```js
// In JS (or Python) you call the library...
const ort = require("onnxruntime-node");
const session = await ort.InferenceSession.create("model.onnx");
const out = await session.run({ input: tensor });
// ...and the real matmul loops run in C++ inside onnxruntime.
```

```cpp
#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

// A tiny "tensor": flat data plus a shape, like what PyTorch keeps underneath
struct Matrix {
    int rows, cols;
    vector<float> data;
    Matrix(int r, int c, float fill = 0) : rows(r), cols(c), data(r * c, fill) {}
    float& at(int r, int c) { return data[r * cols + c]; }
    float at(int r, int c) const { return data[r * cols + c]; }
};

// i-k-j loop order: the inner loop walks B and C row by row (cache friendly)
Matrix matmul(const Matrix& A, const Matrix& B) {
    Matrix C(A.rows, B.cols);
    for (int i = 0; i < A.rows; i++)
        for (int k = 0; k < A.cols; k++) {
            float a = A.at(i, k);
            for (int j = 0; j < B.cols; j++) C.at(i, j) += a * B.at(k, j);
        }
    return C;
}

// softmax turns scores into probabilities (used to pick the next token in an LLM)
vector<float> softmax(const vector<float>& x) {
    float mx = *max_element(x.begin(), x.end());   // subtract the max to avoid overflow
    vector<float> out(x.size());
    float sum = 0;
    for (size_t i = 0; i < x.size(); i++) sum += out[i] = exp(x[i] - mx);
    for (float& v : out) v /= sum;
    return out;
}

int main() {
    Matrix A(2, 3, 1.0f), B(3, 2, 2.0f);
    Matrix C = matmul(A, B);
    cout << C.at(0, 0) << " " << C.at(1, 1) << "\n";               // 6 6
    for (float p : softmax({2.0f, 1.0f, 0.1f})) cout << p << " ";  // 0.659 0.242 0.0986
    cout << "\n";
    return 0;
}
```

### What's different

- The naive i-j-k matmul reads B down a column (jumping memory). Swapping to i-k-j makes the inner loop walk in order, often several times faster with no other change.
- Real libraries go further: blocking (tiling) for cache, SIMD vector instructions, many threads, and GPUs.
- `float` (32-bit) is the default in ML, not `double`. Quantized models use 8-bit or even 4-bit integers to cut memory and speed up inference.
- Node has the same escape hatch as Python: native addons with N-API (node-addon-api) let you call C++ from JS.
- llama.cpp is a good codebase to read later. It's a full LLM inference engine in plain C/C++.

### Common mistakes

- Computing `exp(x)` directly in softmax. Large scores overflow to infinity. Subtract the max first.
- Using `vector<vector<float>>` for big matrices. Use one flat array.
- Rewriting something in C++ before profiling. Often the slow part is I/O or the Python glue, not the math.

### Exercises

**Exercise 1.** Write `dot` and `cosine` similarity for embedding vectors and check which document is closer to the query.

<details><summary>Hint</summary>

cosine = dot(a, b) / (|a| × |b|), where |a| = sqrt(dot(a, a)).

</details>

<details><summary>Solution</summary>

```cpp
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

float dot(const vector<float>& a, const vector<float>& b) {
    float s = 0;
    for (size_t i = 0; i < a.size(); i++) s += a[i] * b[i];
    return s;
}

float cosine(const vector<float>& a, const vector<float>& b) {
    return dot(a, b) / (sqrt(dot(a, a)) * sqrt(dot(b, b)));
}

int main() {
    vector<float> query = {0.1f, 0.9f, 0.2f};
    vector<float> docA = {0.2f, 0.8f, 0.1f};
    vector<float> docB = {0.9f, 0.1f, 0.4f};
    cout << cosine(query, docA) << " " << cosine(query, docB) << "\n";   // A is much closer
    return 0;
}
```

</details>

**Exercise 2.** Brute-force vector search: given file embeddings and a query embedding, return the top 2 files by cosine similarity. (This is the core of a semantic code search.)

<details><summary>Hint</summary>

Score every file into `vector<pair<float, string>>`, then `partial_sort` only the first k.

</details>

<details><summary>Solution</summary>

```cpp
#include <algorithm>
#include <cmath>
#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

float cosine(const vector<float>& a, const vector<float>& b) {
    float d = 0, na = 0, nb = 0;
    for (size_t i = 0; i < a.size(); i++) {
        d += a[i] * b[i];
        na += a[i] * a[i];
        nb += b[i] * b[i];
    }
    return d / (sqrt(na) * sqrt(nb));
}

int main() {
    vector<pair<string, vector<float>>> docs = {
        {"auth.js", {0.9f, 0.1f, 0.0f}},
        {"cart.js", {0.1f, 0.9f, 0.2f}},
        {"login.js", {0.8f, 0.2f, 0.1f}},
        {"styles.css", {0.0f, 0.1f, 0.9f}}};
    vector<float> query = {1.0f, 0.1f, 0.0f};
    int k = 2;
    vector<pair<float, string>> scored;
    for (auto& [name, emb] : docs) scored.push_back({cosine(query, emb), name});
    partial_sort(scored.begin(), scored.begin() + k, scored.end(),
                 [](const auto& a, const auto& b) { return a.first > b.first; });   // only sort the top k
    for (int i = 0; i < k; i++) cout << scored[i].second << " " << scored[i].first << "\n";
    return 0;   // auth.js, then login.js
}
```

</details>

**Exercise 3.** Expose a C++ `dot` function to Python with pybind11, build it, and call it from Python.

<details><summary>Hint</summary>

`pip install pybind11`. Use `PYBIND11_MODULE` and `m.def`. Include `pybind11/stl.h` so Python lists convert to vectors.

</details>

<details><summary>Solution</summary>

```cpp
// fastmath.cpp
#include <pybind11/pybind11.h>
#include <pybind11/stl.h>
#include <vector>

double dot(const std::vector<double>& a, const std::vector<double>& b) {
    double s = 0;
    for (size_t i = 0; i < a.size(); i++) s += a[i] * b[i];
    return s;
}

PYBIND11_MODULE(fastmath, m) {
    m.def("dot", &dot, "Dot product written in C++");
}

// Build on macOS:
//   pip install pybind11
//   c++ -O3 -shared -std=c++17 -undefined dynamic_lookup \
//       $(python3 -m pybind11 --includes) fastmath.cpp \
//       -o fastmath$(python3-config --extension-suffix)
// Use:
//   python3 -c "import fastmath; print(fastmath.dot([1, 2], [3, 4]))"   # 11.0
```

</details>

### Quiz

1. Why can PyTorch be fast when Python is slow?
   - a) Python is compiled
   - b) The heavy math runs in C++/CUDA; Python only coordinates
   - c) It caches every result
   - d) It uses more RAM

   <details><summary>Answer</summary>

   **b)** The heavy math runs in C++/CUDA; Python only coordinates. Python calls into compiled kernels. Each call does a lot of work at native speed.

   </details>

2. How is a 2×3 tensor usually stored?
   - a) As 2 separate arrays
   - b) As 6 numbers in one flat block, plus the shape
   - c) As a hash map
   - d) As a linked list

   <details><summary>Answer</summary>

   **b)** As 6 numbers in one flat block, plus the shape. Element (r, c) is at r \* cols + c. Shape and strides describe how to read it.

   </details>

3. Why subtract the max before exp() in softmax?
   - a) Speed
   - b) To avoid overflow to infinity with large scores
   - c) To sort the output
   - d) It's required by C++

   <details><summary>Answer</summary>

   **b)** To avoid overflow to infinity with large scores. exp(1000) overflows a float. Shifting by the max doesn't change the result mathematically.

   </details>

4. You need the top 10 of 1,000,000 scores. Best choice?
   - a) sort everything
   - b) partial_sort or a min-heap of size 10
   - c) A linked list
   - d) Random sampling

   <details><summary>Answer</summary>

   **b)** partial_sort or a min-heap of size 10. O(n log k) instead of O(n log n). This is how brute-force vector search keeps top-k cheap.

   </details>

### Learn it with Claude

```text
I'm a JavaScript/React Native developer learning C++17 for DSA and systems programming (backend and AI). Teach me "C++ inside AI systems", focusing on how PyTorch/NumPy/llama.cpp/ONNX use C++, tensors as flat arrays with shapes, cache-friendly matrix multiply, softmax, cosine similarity for embeddings, and Python bindings with pybind11. Compare each idea to JavaScript or Node.js. Use small complete programs I can compile with clang++ -std=c++17 on my Mac. After each idea, ask me one question and wait for my answer before continuing. At the end, give me one extra exercise that's slightly harder than the ones I've done.
```
