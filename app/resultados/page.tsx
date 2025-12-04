'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuiz } from '@/components/QuizContext';
import ResultadosFinales from '@/components/ResultadosFinales';

export default function ResultadosPage() {
  const { estado } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!estado.quizFinalizado) {
      router.replace('/quiz');
    }
  }, [estado.quizFinalizado, router]);

  if (!estado.quizFinalizado) {
    return <p>Cargando resultados...</p>;
  }

  return <ResultadosFinales />;
}
