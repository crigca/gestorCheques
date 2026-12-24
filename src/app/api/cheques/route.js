import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

/**
 * @description Obtiene todos los cheques almacenados en la base de datos.
 * @returns {NextResponse} JSON con la lista de cheques, con fechas en formato `YYYY-MM-DD`.
 */
export async function GET() {
  try {
    const cheques = await prisma.cheque.findMany();
    return NextResponse.json(
      cheques.map((c) => ({
        ...c,
        date: c.date.toISOString().split("T")[0], // ✅ Convierte a `YYYY-MM-DD`
        dueDate: c.dueDate.toISOString().split("T")[0], // ✅ Convierte a `YYYY-MM-DD`
      }))
    );
  } catch (error) {
    console.error("❌ Error en la API al obtener los cheques:", error);
    return NextResponse.json({ error: "Error al obtener los cheques" }, { status: 500 });
  }
}

/**
 * @description Crea un nuevo cheque si no se ha alcanzado el límite de 30 cheques.
 * @param {Request} request - Objeto de solicitud HTTP con los datos del cheque.
 * @returns {NextResponse} JSON con el cheque creado o un mensaje de error.
 */

export async function POST(request) {
  try {
    const body = await request.json();
    
    if (!body || Object.keys(body).length === 0) {
      return NextResponse.json({ error: "El cuerpo de la solicitud está vacío" }, { status: 400 });
    }

    // ✅ Obtener la cantidad de cheques antes de crear uno nuevo
    const chequeCount = await prisma.cheque.count();
    
    if (chequeCount >= 30) {
      return NextResponse.json({ error: "Límite máximo de 30 cheques alcanzado" }, { status: 403 });
    }

    const { holder, date, dueDate, amount, checkNumber, bankName, bandeja } = body;

    // Validar bandeja
    if (!["entrada", "salida"].includes(bandeja)) {
      return NextResponse.json({ error: "Bandeja inválida" }, { status: 400 });
    }

    // Validar monto
    const montoNumerico = parseFloat(amount);
    if (isNaN(montoNumerico) || montoNumerico <= 0) {
      return NextResponse.json({ error: "El monto debe ser mayor a 0" }, { status: 400 });
    }

    const newCheque = await prisma.cheque.create({
      data: {
        holder: holder || "Desconocido",
        date: date ? new Date(date) : new Date(),
        dueDate: dueDate ? new Date(dueDate) : new Date(),
        amount: montoNumerico,
        checkNumber: checkNumber || "Sin número",
        bankName: bankName || "No especificado",
        bandeja,
      },
    });

    return NextResponse.json(newCheque, { status: 201 });

  } catch (error) {
    console.error("❌ Error en la API al crear un cheque:", error);
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 });
  }
}



