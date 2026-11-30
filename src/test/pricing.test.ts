import { describe, expect, it } from "vitest";
import { costeEncargo, FEE_CONTRATACION, notaRubrica, subirAprendizaje } from "../lib/pricing";
import { formatEuros, formatShortDate } from "../lib/format";
import { caducidadValida, cifValido, emailUniversitario } from "../lib/validation";

describe("modelo de negocio", () => {
  it("cobra un 20 % sobre encargos pagados", () => expect(costeEncargo(150)).toEqual({ importe: 150, comision: 30, total: 180 }));
  it("la contratación cuesta 600 €", () => expect(FEE_CONTRATACION).toBe(600));
});
describe("formatos", () => {
  it("euros", () => expect(formatEuros(1234.56)).toBe("1.234,56 €"));
  it("fecha corta", () => expect(formatShortDate("2026-12-12T12:00:00")).toBe("12 dic."));
});
describe("rúbrica y perfil", () => {
  it("media de 1 a 5", () => expect(notaRubrica([4, 4, 5, 4])).toBe(4.3));
  it("la versión 2 sube Aprendizaje sin pasar de 5", () => {
    expect(subirAprendizaje(4.7)).toBe(4.9);
    expect(subirAprendizaje(4.9)).toBe(5);
  });
});
describe("validación", () => {
  it("CIF válido e inválido", () => {
    expect(cifValido("B12345674")).toBe(true);
    expect(cifValido("B12345675")).toBe(false);
    expect(cifValido("12345678Z")).toBe(false);
  });
  it("email universitario", () => {
    expect(emailUniversitario("ana@alumnos.uturia.es")).toBe(true);
    expect(emailUniversitario("ana@correo.com")).toBe(false);
  });
  it("caducidad", () => {
    const hoy = new Date("2026-11-30");
    expect(caducidadValida("12/26", hoy)).toBe(true);
    expect(caducidadValida("10/26", hoy)).toBe(false);
  });
});
