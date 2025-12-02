import express, { Express, Request, Response } from "express";

const app: Express = express();
const PORT = 3000;

app.use(express.json());

type NivelCurso = "básico" | "intermedio" | "avanzado";

interface Curso {
  id: number;
  title: string;
  description: string;
  durationHours: number;
  level: NivelCurso;
}

let cursos: Curso[] = [
  {
    id: 1,
    title: "Fundamentos basicos de programación",
    description: "Aprende los conceptos iniciales de los lenguaje.",
    durationHours: 8,
    level: "básico"
  },
  {
    id: 2,
    title: "Temas intermedios de Programación",
    description: "Temas intermedios para mejorar tus habilidades.",
    durationHours: 20,
    level: "intermedio"
  },
  {
    id: 3,
    title: "codigo avanzado",
    description: "Temas avanzados para mejorar tus habilidades.",
    durationHours: 20,
    level: "avanzado"
  }
];

const revisarCampos = (data: any) => {
  const errores: string[] = [];

  if (typeof data.title !== "string") errores.push("Título inválido");
  if (typeof data.description !== "string") errores.push("Descripción inválida");
  if (typeof data.durationHours !== "number") errores.push("Duración inválida");
  if (!["básico", "intermedio", "avanzado"].includes(data.level))
    errores.push("Nivel no permitido");

  return errores.length ? errores[0] : null;
};

app.get("/cursos", (req: Request, res: Response) => {
  let filtro = [...cursos];

  Object.entries(req.query).forEach(([clave, valor]) => {
    filtro = filtro.filter((c: any) =>
      String(c[clave]).toLowerCase().includes(String(valor).toLowerCase())
    );
  });

  res.status(200).json(filtro);
});

app.get("/cursos/:id", (req: Request, res: Response) => {
  const idBuscado = Number(req.params.id);
  const encontrado = cursos.find(c => c.id === idBuscado);

  if (!encontrado) return res.status(404).json({ error: "Curso no encontrado" });

  res.json(encontrado);
});

app.post("/cursos", (req: Request, res: Response) => {
  const problema = revisarCampos(req.body);
  if (problema) return res.status(400).json({ error: problema });

  const nuevo: Curso = {
    id: cursos.length ? cursos[cursos.length - 1].id + 1 : 1,
    ...req.body
  };

  cursos.push(nuevo);
  res.status(201).json(nuevo);
});

app.put("/cursos/:id", (req: Request, res: Response) => {
  const idModificar = Number(req.params.id);
  const pos = cursos.findIndex(c => c.id === idModificar);

  if (pos === -1) return res.status(404).json({ error: "Curso no encontrado" });

  const problema = revisarCampos(req.body);
  if (problema) return res.status(400).json({ error: problema });

  const actualizado: Curso = { id: idModificar, ...req.body };

  cursos[pos] = actualizado;
  res.json(actualizado);
});

app.delete("/cursos/:id", (req: Request, res: Response) => {
  const idEliminar = Number(req.params.id);
  const pos = cursos.findIndex(c => c.id === idEliminar);

  if (pos === -1) return res.status(404).json({ error: "Curso no encontrado" });

  cursos.splice(pos, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutado en http://localhost:${PORT}`);
});
