
import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Pruebas de FitTrack", () => {
  test("muestra el título principal", () => {
    render(<App />);
    expect(screen.getByText("FitTrack")).toBeInTheDocument();
  });

  test("muestra la descripción de la aplicación", () => {
    render(<App />);
    expect(
      screen.getByText("Tu plan de entrenamiento, en un solo lugar.")
    ).toBeInTheDocument();
  });

  test("muestra el apartado de entrenamientos", () => {
    render(<App />);
    expect(screen.getByText("Entrenamientos")).toBeInTheDocument();
  });

  test("muestra el filtro de categorías", () => {
    render(<App />);
    expect(
      screen.getByLabelText("Filtrar por categoría")
    ).toBeInTheDocument();
  });

  test("permite seleccionar una categoría", async () => {
    const user = userEvent.setup();
    render(<App />);

    const filtro = screen.getByLabelText("Filtrar por categoría");
    await user.selectOptions(filtro, "Fuerza");

    expect(filtro.value).toBe("Fuerza");
  });

  test("muestra el pie de página", () => {
    render(<App />);
    expect(
      screen.getByText("FITTRACK · CONSTANCIA ANTES QUE PERFECCIÓN")
    ).toBeInTheDocument();
  });
});
