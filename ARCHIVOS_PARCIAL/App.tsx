import { useState, useEffect } from "react";
import "./App.css";


class Node {
  value: string;
  next: Node | null;
  prev: Node | null;

  constructor(value: string) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class pacientesEnEspera {
  head: Node | null;
  tail: Node | null;

  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value: string): void {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }

    if (this.tail) {
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  removeFirst(): string | null {
    if (!this.head) return null;

    const value = this.head.value;
    this.head = this.head.next;

    if (!this.head) {
      this.tail = null;
    }

    return value;
  }

  print(): string[] {
    let current = this.head;
    const arr: string[] = [];

    while (current) {
      arr.push(current.value);
      current = current.next;
    }

    return arr;
  }
}


class historialPacientes {
  head: Node | null;
  tail: Node | null;

  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value: string): void {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }

    if (this.tail) {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  print(): string[] {
    let current = this.head;
    const arr: string[] = [];

    while (current) {
      arr.push(current.value);
      current = current.next;
    }

    return arr;
  }
}

class comiteMedico {
  head: Node | null;
  tail: Node | null;
  current: Node | null;

  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
  }

  append(value: string): void {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.current = newNode;
      newNode.next = newNode;
      return;
    }

    if (this.tail && this.head) {
      this.tail.next = newNode;
      newNode.next = this.head;
      this.tail = newNode;
    }
  }

  next(): void {
    if (!this.current) return;
    this.current = this.current.next;
  }

  getCurrent(): string {
    return this.current ? this.current.value : "Sin médico";
  }
}

function App() {
  const [pacientes] = useState(new pacientesEnEspera());
  const [historial] = useState(new historialPacientes());
  const [medicos] = useState(new comiteMedico());

  const [nombre, setNombre] = useState("");
  const [, setRender] = useState(0);

  const actualizar = () => {
    setRender(prev => prev + 1);
  };

  useEffect(() => {
    medicos.append("Dr. Sarai");
    medicos.append("Dra. jhon");
    medicos.append("Dr. Carlos");
    actualizar();
  }, []);

  const agregarPaciente = () => {
    if (!nombre.trim()) return;

    pacientes.append(nombre);
    setNombre("");
    actualizar();
  };

  const atenderPaciente = () => {
    const atendido = pacientes.removeFirst();

    if (atendido) {
      historial.append(atendido);
      actualizar();
    }
  };

  useEffect(() => {
    const intervalo = setInterval(() => {
      medicos.next();
      actualizar();
    }, 10000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="container">
      <h1>Clínica</h1>

      <div className="card">
        <h3>Agregar paciente</h3>
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button onClick={agregarPaciente}>Agregar</button>
      </div>

      <div className="card">
        <h3>Médico de turno</h3>
        <p>{medicos.getCurrent()}</p>
      </div>

      <div className="card">
        <h3>Pacientes en espera</h3>
        {pacientes.print().map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <button onClick={atenderPaciente}>Atender</button>
      </div>

      <div className="card">
        <h3>Historial</h3>
        {historial.print().map((h, i) => (
          <p key={i}>{h}</p>
        ))}
      </div>
    </div>
  );
}

export default App;



    /* AYUDAS USADAS: 
    ° CÓDIGO CSS PROCEDENTE DE IA 
    ° CÓDIGOS DE LAS CLASES DE LOS NODOS Y LAS LISTAS PROCEDENTE DE MATERIAL DE CLASE Y TUTORIALES
    ° ESTRUCTURA HTML PROCEDENTE IA
    ° SE REALIO TODO EN UN MISMO ARCHIVO PARA SIMPLIFICAR EL PROCESO DE DESARROLLO, PERO SE PODRÍA HABER SEPARADO EN MÚLTIPLES
     COMPONENTES Y ARCHIVOS PARA MEJOR ORGANIZACIÓN. 
    */