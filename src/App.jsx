
import React, { useEffect, useState } from "react";
import { fetchWorkouts, fetchWorkoutDetails } from "./api";

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [message, setMessage] = useState("Cargando entrenamientos...");
  const [busy, setBusy] = useState(false);

  // Cargar los entrenamientos desde la API REST
  useEffect(() => {
    fetchWorkouts()
      .then((data) => {
        setItems(data);
        setMessage("");
      })
      .catch((error) => {
        setMessage(error.message);
      });
  }, []);

  // Filtrar entrenamientos por categoría
  const shown =
    filter === "Todos"
      ? items
      : items.filter((item) => item.category === filter);

  // Consultar los detalles mediante GraphQL
  async function open(item) {
    setSelected(item);
    setDetail(null);
    setMessage("");
    setBusy(true);

    try {
      const data = await fetchWorkoutDetails(item.id);
      setDetail(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  // Cerrar el detalle
  function close() {
    setSelected(null);
    setDetail(null);
    setMessage("");
  }

  return (
    <main>
      <header>
        <p>ENTRENA · AVANZA · REPITE</p>
        <h1>FitTrack</h1>
        <span>Tu plan de entrenamiento, en un solo lugar.</span>
      </header>

      <section className="content">
        <div className="toolbar">
          <div>
            <small>PLANES DISPONIBLES</small>
            <h2>Entrenamientos</h2>
          </div>

          <label>
            Categoría
            <select
              aria-label="Filtrar por categoría"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option>Todos</option>
              <option>Cardio</option>
              <option>Fuerza</option>
              <option>Flexibilidad</option>
            </select>
          </label>
        </div>

        {message && (
          <p role={message.startsWith("Cargando") ? "status" : "alert"}>
            {message}
          </p>
        )}

        <div className="cards">
          {shown.map((item) => (
            <article className="card" key={item.id}>
              <div className="top">
                <span>{item.category}</span>
                <b>{item.duration} min</b>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="bottom">
                <span>Nivel: {item.level}</span>
                <button onClick={() => open(item)}>
                  Ver detalles
                </button>
              </div>
            </article>
          ))}
        </div>

        {selected && (
          <section className="detail" aria-label="Detalle del entrenamiento">
            <div className="detailhead">
              <div>
                <small>DETALLE DEL PLAN</small>
                <h2>{selected.title}</h2>
              </div>

              <button aria-label="Cerrar detalle" onClick={close}>
                ×
              </button>
            </div>

            {busy && <p role="status">Cargando ejercicios...</p>}

            {detail && (
              <>
                <h3>Ejercicios</h3>

                {detail.exercises.map((exercise) => (
                  <div className="exercise" key={exercise.name}>
                    <span>
                      <b>{exercise.name}</b>
                      <small>
                        {exercise.sets} series · {exercise.reps} repeticiones
                      </small>
                    </span>

                    <strong>{exercise.calories} kcal</strong>
                  </div>
                ))}

                <p className="total">
                  Calorías estimadas:{" "}
                  <b>
                    {detail.exercises.reduce(
                      (total, exercise) => total + exercise.calories,
                      0
                    )}{" "}
                    kcal
                  </b>
                </p>
              </>
            )}
          </section>
        )}
      </section>

      <footer>FITTRACK · CONSTANCIA ANTES QUE PERFECCIÓN</footer>
    </main>
  );
}
