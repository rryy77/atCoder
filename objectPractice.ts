class Animal {
  name: string;
  species: string;

  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  speak(): void {
    if (this.species == "犬") {
      console.log("ワン");
    }
    if (this.species == "猫") {
      console.log("にゃー");
    }
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name, "犬");
  }

  speak(): void {
    console.log("ワン");
  }
}

class Cat extends Animal {
  constructor(name: string) {
    super(name, "猫");
  }

  speak(): void {
    console.log("にゃー");
  }
}

const dog = new Animal("ポチ", "犬");
const cat = new Animal("くろまる", "猫");
const dog1 = new Dog("ポチ");
const cat1 = new Cat("くろまる");

dog.speak();
cat.speak();
dog1.speak();
cat1.speak();
