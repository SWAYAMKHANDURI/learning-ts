Here’s a list of **must-know TypeScript topics** (with code-focused explanations) you should understand **before or while starting** your projects.

---

## ✅ TypeScript Prerequisites for React Projects

### 1. **Basic Type Annotations**

```ts
let name: string = "Alice";
let age: number = 25;
let isActive: boolean = true;
```

### 2. **Arrays & Tuples**

```ts
let numbers: number[] = [1, 2, 3];
let user: [string, number] = ["Alice", 25]; // Tuple
```

---

### 3. **Interfaces and Types**

Use them to type props and objects.

```ts
interface User {
  id: number;
  name: string;
}

type Product = {
  id: number;
  price: number;
};
```

**Usage in React Props:**

```ts
const UserCard = ({ user }: { user: User }) => (
  <div>{user.name}</div>
);
```

---

### 4. **Union and Literal Types**

```ts
type Status = "loading" | "success" | "error";
let state: Status = "loading";

type ID = string | number;
```

---

### 5. **Functions and Callbacks**

```ts
function add(x: number, y: number): number {
  return x + y;
}

const log = (msg: string): void => console.log(msg);
```

---

### 6. **Optional & Default Parameters**

```ts
function greet(name: string = "Guest"): string {
  return `Hello, ${name}`;
}

interface Props {
  title?: string; // Optional prop
}
```

---

### 7. **Generics**

For reusable components and functions.

```ts
function identity<T>(value: T): T {
  return value;
}

const output = identity<string>("Hello");
```

---

### 8. **Type Assertions / Narrowing**

```ts
const input = document.getElementById("my-input") as HTMLInputElement;
input.value = "Hello";

function handle(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}
```

---

### 9. **Enums (optional)**

```ts
enum Status {
  Loading,
  Success,
  Error,
}
let currentStatus: Status = Status.Loading;
```

---

### 10. **Modules & Imports**

```ts
// user.ts
export interface User {
  id: number;
  name: string;
}

// App.tsx
import { User } from "./user";
```

---

## 🧠 TypeScript + React Specific Topics

### 11. **Typing Functional Components**

```ts
type Props = { name: string };

const Greeting: React.FC<Props> = ({ name }) => <p>Hello {name}</p>;
```

> Prefer `React.FC<Props>` **only if** you need children; otherwise, define the function directly for better type inference.

---

### 12. **Typing `useState` and `useEffect`**

```ts
const [count, setCount] = useState<number>(0);

useEffect(() => {
  console.log("Mounted");
}, []);
```

---

### 13. **Typing Events**

```ts
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};
```

---

### 14. **Typing Refs**

```ts
const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  inputRef.current?.focus();
}, []);
```

---

### 15. **Typing Props & Children**

```ts
type CardProps = {
  children: React.ReactNode;
};

const Card = ({ children }: CardProps) => <div>{children}</div>;
```

---

### 16. **Discriminated Unions (for reducers or complex logic)**

```ts
type Action =
  | { type: "increment" }
  | { type: "decrement" };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
  }
}
```

---

## 🧭 Next Step

If you're solid on the above, you’re ready to start building projects like:

* Todo list
* Form with validation
* API consuming dashboard
