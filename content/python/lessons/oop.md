# Classes, Objects & Inheritance

:::hook Modelling the real world
A bank has thousands of accounts. Each one has its **own** data (owner, number, balance) but they all **behave** the same way: deposit, withdraw, check balance. A hospital has patients, a vet has animals, a game has players.

**Object-Oriented Programming (OOP)** lets you describe a *kind* of thing once, as a **class**, and then create as many individual **objects** of that kind as you need, each carrying its own data and able to do things.
:::

## 1. Class vs object

:::plain In simple words
A **class** is a **blueprint**: the plan of a house. An **object** (or **instance**) is a **real house built from the plan**. One plan, many houses. Each house has its own colour and owner, but they all have the same rooms.
:::

:::formal Key terms
| Term | Meaning | Bank example |
|---|---|---|
| **Class** | Blueprint defining data and behaviour | `BankAccount` |
| **Object / instance** | One thing created from the class | Ama's account, Kofi's account |
| **Attribute** | A variable belonging to an object (its data) | `owner`, `balance` |
| **Method** | A **function defined inside a class** (its behaviour) | `deposit()`, `withdraw()` |
| **Constructor** `__init__` | Method that runs automatically when an object is created, to set up its attributes | sets owner and opening balance |
| `self` | The object the method is working on | "this account" |
:::

<figure class="figure figure-diagram"><img src="images/python/class-objects.svg" alt="A BankAccount class creating two objects, ama and kofi, each with its own balance; and an Animal class with Dog and Cat subclasses inheriting from it" loading="lazy"><figcaption><strong>Left:</strong> one class, many objects. <strong>Right:</strong> inheritance. Dog and Cat get everything Animal has.</figcaption></figure>

## 2. Your first class

:::playground python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner          # attributes: stored on this object
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        print(f"{self.owner} deposited {amount}. Balance: {self.balance}")

    def withdraw(self, amount):
        if amount > self.balance:
            print(f"{self.owner}: insufficient funds")
        else:
            self.balance -= amount
            print(f"{self.owner} withdrew {amount}. Balance: {self.balance}")

ama = BankAccount("Ama", 500)       # create objects: this calls __init__
kofi = BankAccount("Kofi")
ama.deposit(200)
kofi.withdraw(50)
print(ama.balance, kofi.balance)    # each object has its OWN balance
:::

Walk through it:
1. `BankAccount("Ama", 500)` creates a new empty object, then automatically calls `__init__(that_object, "Ama", 500)`.
2. Inside, `self` **is** that new object, so `self.balance = 500` stores 500 **on Ama's account**.
3. `ama.deposit(200)` is really `BankAccount.deposit(ama, 200)`: Python passes `ama` in as `self` for you. That's why every method's first parameter is `self`, but you never pass it yourself.

:::warning Forgetting self
Writing `balance = balance + amount` (no `self.`) makes a local variable that disappears at the end of the method. To read or change an attribute, always write `self.balance`.
:::

**Class attributes** are shared by every object: `interest_rate = 0.05` written directly inside the class (not in `__init__`).

**`__str__`** controls what `print(obj)` shows:
```python
def __str__(self):
    return f"Account of {self.owner}: GHS {self.balance}"
```

## 3. Inheritance

:::plain In simple words
A **child class** (subclass) **inherits** everything from a **parent class** (base/superclass) and can **add** new things or **change** inherited ones. A dog *is an* animal: it can do everything an animal does (eat), plus bark.
:::

Benefit: **no duplicated code.** Common methods live once in the base class, and each subclass only writes what's special about it.

:::example Worked example: veterinary management system
*"All animals can eat, but only dogs bark and only cats meow."*

```python
class Animal:                       # base class
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(f"{self.name} is eating")

class Dog(Animal):                  # Dog inherits from Animal
    def bark(self):
        print(f"{self.name} says Woof!")

class Cat(Animal):
    def meow(self):
        print(f"{self.name} says Meow!")
```
`Dog` has no `__init__` or `eat` of its own: it **inherits** both from `Animal`. Run it below:
:::

:::playground python
class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(f"{self.name} is eating")

class Dog(Animal):
    def bark(self):
        print(f"{self.name} says Woof!")

class Cat(Animal):
    def meow(self):
        print(f"{self.name} says Meow!")

rex = Dog("Rex")
tom = Cat("Tom")
rex.eat()          # inherited from Animal
rex.bark()         # Dog's own method
tom.eat()
tom.meow()
print(isinstance(rex, Animal), isinstance(rex, Cat))
tom.bark()         # error: cats can't bark
:::

## 4. super() and overriding

- **Overriding:** a subclass defines a method with the **same name** as the parent's. The child's version replaces the parent's for that class.
- **`super()`** calls the parent's version, most often in `__init__` so the parent can set up its attributes before the child adds its own.

:::playground python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def pay(self):
        return self.salary

    def __str__(self):
        return f"{self.name} earns GHS {self.pay():,}"

class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)     # let Employee set name and salary
        self.bonus = bonus                 # then add what's new

    def pay(self):                         # override
        return self.salary + self.bonus

staff = [Employee("Esi", 4000), Manager("Kwame", 6000, 1500)]
for person in staff:
    print(person)                          # same call, different behaviour
:::

The loop calls `pay()` on each object without checking its type, and each one does the right thing. That's **polymorphism**.

## 5. The four pillars of OOP

| Pillar | Meaning | In Python |
|---|---|---|
| **Encapsulation** | Bundle data and the methods that use it, and protect the internals | a leading underscore `_balance` means "internal, don't touch" by convention. `__balance` gets name-mangled |
| **Inheritance** | Child classes reuse and extend a parent | `class Dog(Animal):` |
| **Polymorphism** | Same method name, different behaviour per class | `pay()` for Employee vs Manager |
| **Abstraction** | Show *what* an object does, hide *how* | you call `account.withdraw(50)` without knowing the checks inside |

:::exam Exam corner
- *"A function defined inside a class is called…"* a **method**.
- *"What is the purpose of `__init__`?"* It's the **constructor**: it runs automatically when an object is created and initialises the object's attributes.
- *"What is self?"* A reference to the current object, so a method can reach that object's attributes.
- *"Primary benefit of inheritance?"* Reuse: **remove code duplication** by putting common methods in a base class.
- *"Write an Animal base class with eat() and a Dog subclass with bark()."* See the worked example: worth full marks if `class Dog(Animal):` is used and the methods take `self`.
- *"Distinguish class and object"*: blueprint vs instance.
- *"Explain the four pillars of OOP"* with an example each.
:::

:::tip One-minute summary
- **Class** = blueprint. **Object** = an instance of it, created with `ClassName(args)`.
- `__init__(self, ...)` sets attributes with `self.x = ...`. Every method's first parameter is `self`.
- **Inheritance:** `class Child(Parent):` inherits all methods. **Override** by redefining them. `super().__init__(...)` calls the parent.
- Pillars: encapsulation, inheritance, polymorphism, abstraction.
:::
