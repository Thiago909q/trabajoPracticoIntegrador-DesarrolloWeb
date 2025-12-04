'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuiz } from '@/components/QuizContext';
import TarjetaPregunta from '@/components/TarjetaPregunta';

export default function QuizPage() {
  const { preguntas, estado } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (estado.quizFinalizado) {
      router.replace('/resultados');
    }
  }, [estado.quizFinalizado, router]);

  if (!preguntas.length) {
    return <p>No hay preguntas disponibles.</p>;
  }

  return (
    <main className="space-y-6">
      <TarjetaPregunta />
    </main>
  );
}
