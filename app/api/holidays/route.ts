import { NextRequest, NextResponse } from "next/server";

// Consumes the free, keyless Nager.Date public API:
// https://date.nager.at/Api
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const country = searchParams.get("country") ?? "MX";
  const year = searchParams.get("year") ?? String(new Date().getFullYear());

  try {
    const res = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/${country}`,
      { next: { revalidate: 3600 } } // cache 1h on the server
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "No se pudo obtener la información de días festivos." },
        { status: res.status }
      );
    }

    const data = await res.json();

    const december = (data as any[])
      .filter((h) => h.date?.startsWith(`${year}-12`))
      .map((h) => ({
        date: h.date,
        localName: h.localName,
        name: h.name,
      }));

    return NextResponse.json({ country, year, holidays: december });
  } catch (err) {
    return NextResponse.json(
      { error: "Error de red al consultar la API de días festivos." },
      { status: 500 }
    );
  }
}
