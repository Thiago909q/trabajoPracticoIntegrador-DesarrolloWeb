'use client';

import { useMemo } from 'react';
import { useQuiz } from './QuizContext';
import OpcionRespuesta from './OpcionRespuesta';

const TarjetaPregunta = () => {
  const { preguntas, estado, registrarRespuesta, irASiguientePregunta } =
    useQuiz();

  const preguntaActual = preguntas[estado.indicePreguntaActual];

  const respuestaDelUsuario = useMemo(
    () =>
      estado.respuestas.find(
        (r) => r.idPregunta === preguntaActual.id
      ) ?? null,
    [estado.respuestas, preguntaActual.id]
  );

  const yaRespondio = Boolean(respuestaDelUsuario);
  const indiceSeleccionado = respuestaDelUsuario?.indiceSeleccionado ?? null;
  const esCorrecta = respuestaDelUsuario?.esCorrecta ?? false;

  const indiceCorrecto = preguntaActual.respuestaCorrecta - 1;
  const letraCorrecta = String.fromCharCode(65 + indiceCorrecto);

  const manejarSeleccion = (indice: number) => {
    if (yaRespondio) return;
    registrarRespuesta(indice);
  };

  const manejarSiguiente = () => {
    irASiguientePregunta();
  };

  const numeroPregunta = estado.indicePreguntaActual + 1;
  const totalPreguntas = preguntas.length;

  return (
    <article className="space-y-6 min-h-[360px]">
      <header className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs md:text-sm uppercase tracking-[0.15em] text-zinc-400">
            Pregunta {numeroPregunta} de {totalPreguntas}
          </p>
          <h2 className="mt-2 text-xl md:text-2xl font-semibold text-zinc-50">
            {preguntaActual.pregunta}
          </h2>
        </div>
        <div className="text-right text-sm md:text-base">
          <p className="text-zinc-400">Puntaje</p>
          <p className="text-2xl md:text-3xl font-bold text-emerald-400">
            {estado.puntaje}
          </p>
        </div>
      </header>

      <section className="space-y-3">
        {preguntaActual.opciones.map((opcion, indice) => (
          <OpcionRespuesta
            key={indice}
            texto={opcion}
            indice={indice}
            estaSeleccionada={indice === indiceSeleccionado}
            esCorrecta={indice === indiceCorrecto}
            mostrarCorreccion={yaRespondio}
            onSeleccionar={() => manejarSeleccion(indice)}
          />
        ))}
      </section>

      <div className="min-h-[3.5rem] text-base md:text-lg">
        {yaRespondio && (
          <>
            {esCorrecta ? (
              <p className="text-emerald-400 font-semibold">
                Correcto
              </p>
            ) : (
              <p className="text-red-400 font-semibold">
                Incorrecto. La respuesta correcta era la letra: {letraCorrecta}
              </p>
            )}
            {preguntaActual.explicacion && (
              <p className="mt-2 text-zinc-300 text-sm md:text-base">
                Explicación: {preguntaActual.explicacion}
              </p>
            )}
          </>
        )}
      </div>

      <footer className="flex justify-end pt-2">
        <button
          type="button"
          onClick={manejarSiguiente}
          disabled={!yaRespondio}
          className="px-6 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-400 disabled:bg-zinc-700 disabled:text-zinc-400 text-sm md:text-base font-semibold text-white transition-colors"
        >
          {numeroPregunta === totalPreguntas ? 'Ver resultados' : 'Siguiente'}
        </button>
      </footer>
    </article>
  );
};

export default TarjetaPregunta;
