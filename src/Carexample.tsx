import React, { useEffect } from "react";

// 1️⃣ Définition de l'interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void; // méthode qui retourne void
}

// 2️⃣ Implémentation de la classe Car
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// 3️⃣ Composant React pour tester
const Carexample: React.FC = () => {
  useEffect(() => {
    // Création d'une instance de Car
    const myCar = new Car("Toyota", "Corolla", 2022);

    console.log(
      `Created car: ${myCar.make} ${myCar.model}, year ${myCar.year}`
    );

    // Appel de la méthode start
    myCar.start();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>TypeScript Car Example</h1>
      <p>Check the console to see the Car start message 🚗</p>
    </div>
  );
};

export default Carexample;
