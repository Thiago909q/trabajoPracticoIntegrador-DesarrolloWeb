'use client';

import { useRouter } from 'next/navigation';
import { useQuiz } from './QuizContext';

const PantallaInicio = () => {
  const router = useRouter();
  const { preguntas, reiniciarQuiz } = useQuiz();

  const manejarComenzar = () => {
    reiniciarQuiz();
    router.push('/quiz');
  };

  return (
    <section className="flex-1 flex flex-col justify-center space-y-8">
      <header className="text-center space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold">
          Quiz Interactivo de Desarrollo Web
        </h1>
        <p className="text-base md:text-lg text-zinc-300 max-w-2xl mx-auto">
          Responde preguntas sobre HTML, CSS, JavaScript y React. Vas a recibir
          la respuesta correcta inmediatamente luego de contestar la pregunta.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-zinc-700 rounded-2xl p-5 bg-zinc-900">
          <h2 className="font-semibold mb-3 text-lg text-zinc-100">
            Detalles del quiz
          </h2>
          <ul className="text-base text-zinc-300 space-y-2">
            <li>Cantidad de preguntas: {preguntas.length}</li>
            <li>Opciones por pregunta: entre 3 y 5</li>
            <li>Puntaje: 1 punto por cada respuesta correcta</li>
            <li>Los resultados se muestran al finalizar el cuestionario</li>
          </ul>
        </div>

        <div className="border border-zinc-700 rounded-2xl p-5 bg-zinc-900">
          <h2 className="font-semibold mb-3 text-lg text-zinc-100">
            Reglas
          </h2>
          <ul className="text-base text-zinc-300 space-y-2">
            <li>Al elegir una opción se corrige al instante.</li>
            <li>La respuesta correcta se marca en verde.</li>
            <li>Si fallás, tu opción queda marcada en rojo.</li>
            <li>Al final podés ver un resumen de todas tus respuestas.</li>
          </ul>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          onClick={manejarComenzar}
          className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-base md:text-lg transition-colors"
        >
          Comenzar Quiz
        </button>
      </div>
    </section>
  );
};

export default PantallaInicio;
