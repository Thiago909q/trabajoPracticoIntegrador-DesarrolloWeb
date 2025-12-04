'use client';

import { useRouter } from 'next/navigation';
import { useQuiz } from './QuizContext';

const ResultadosFinales = () => {
  const { preguntas, estado, reiniciarQuiz } = useQuiz();
  const router = useRouter();

  const totalPreguntas = preguntas.length;
  const aciertos = estado.respuestas.filter((r) => r.esCorrecta).length;
  const porcentaje =
    totalPreguntas > 0 ? Math.round((aciertos / totalPreguntas) * 100) : 0;

  let mensajeExtra = 'Hay puntos fuertes y puntos a repasar.';
  if (porcentaje === 100) mensajeExtra = 'Resultado perfecto.';
  else if (porcentaje >= 70) mensajeExtra = 'Muy buen resultado.';
  else if (porcentaje >= 50) mensajeExtra = 'Resultado aceptable.';

  const manejarReiniciar = () => {
    reiniciarQuiz();
    router.push('/');
  };

  return (
    <section className="flex-1 flex flex-col justify-between space-y-6">
      <div className="space-y-4">
        <header className="text-center space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold">Resultados finales</h1>
          <p className="text-base md:text-lg text-zinc-300">
            Puntaje: <span className="font-semibold">{estado.puntaje}</span> de{' '}
            {totalPreguntas} preguntas ({porcentaje}% de aciertos)
          </p>
          <p className="text-sm md:text-base text-zinc-400">
            {mensajeExtra}
          </p>
        </header>

        <div className="max-h-[380px] md:max-h-[420px] overflow-y-auto pr-1 space-y-3">
          {preguntas.map((pregunta) => {
            const respuesta = estado.respuestas.find(
              (r) => r.idPregunta === pregunta.id
            );
            const indiceSel = respuesta?.indiceSeleccionado ?? null;
            const esCorrecta = respuesta?.esCorrecta ?? false;

            const indiceCorrecto = Math.min(
              Math.max(pregunta.respuestaCorrecta - 1, 0),
              pregunta.opciones.length - 1
            );

            return (
              <article
                key={pregunta.id}
                className="border border-zinc-800 rounded-2xl p-4 bg-zinc-900/80"
              >
                <p className="text-xs text-zinc-500 mb-1">
                  Pregunta {pregunta.id}
                </p>
                <p className="font-semibold text-sm md:text-base mb-2 text-zinc-100">
                  {pregunta.pregunta}
                </p>

                <p className="text-xs md:text-sm text-zinc-300 mb-1">
                  Tu respuesta:{' '}
                  {indiceSel !== null
                    ? pregunta.opciones[indiceSel]
                    : 'No respondiste esta pregunta'}
                </p>
                <p className="text-xs md:text-sm text-emerald-300">
                  Respuesta correcta:{' '}
                  {pregunta.opciones[indiceCorrecto]}
                </p>

                <p
                  className={`mt-1 text-xs md:text-sm font-semibold ${
                    esCorrecta ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {esCorrecta ? 'Correcta' : 'Incorrecta'}
                </p>

                {pregunta.explicacion && (
                  <p className="mt-1 text-xs md:text-sm text-zinc-400">
                    Explicación: {pregunta.explicacion}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={manejarReiniciar}
          className="px-8 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-base md:text-lg transition-colors"
        >
          Volver a empezar
        </button>
      </div>
    </section>
  );
};

export default ResultadosFinales;
