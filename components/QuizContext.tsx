'use client';

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';
import preguntasData from '@/data/preguntas.json';

export type Pregunta = {
  id: number;
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: number;
  explicacion?: string;
};

export type RespuestaUsuario = {
  idPregunta: number;
  indiceSeleccionado: number | null;
  esCorrecta: boolean;
};

type EstadoQuiz = {
  indicePreguntaActual: number;
  puntaje: number;
  respuestas: RespuestaUsuario[];
  quizFinalizado: boolean;
};

type QuizContextType = {
  preguntas: Pregunta[];
  estado: EstadoQuiz;
  registrarRespuesta: (indiceOpcion: number) => void;
  irASiguientePregunta: () => void;
  reiniciarQuiz: () => void;
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const preguntas: Pregunta[] = (preguntasData as any).preguntas;

const estadoInicial: EstadoQuiz = {
  indicePreguntaActual: 0,
  puntaje: 0,
  respuestas: [],
  quizFinalizado: false,
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [estado, setEstado] = useState<EstadoQuiz>(estadoInicial);

  const preguntaActual = preguntas[estado.indicePreguntaActual];

  const registrarRespuesta = (indiceOpcion: number) => {
    if (!preguntaActual || estado.quizFinalizado) return;

    const indiceCorrecto = preguntaActual.respuestaCorrecta - 1;
    const esCorrecta = indiceOpcion === indiceCorrecto;

    setEstado((prev) => {
      const respuesta: RespuestaUsuario = {
        idPregunta: preguntaActual.id,
        indiceSeleccionado: indiceOpcion,
        esCorrecta,
      };

      const respuestasSinDuplicados = prev.respuestas.filter(
        (r) => r.idPregunta !== preguntaActual.id
      );

      return {
        ...prev,
        puntaje: esCorrecta ? prev.puntaje + 1 : prev.puntaje,
        respuestas: [...respuestasSinDuplicados, respuesta],
      };
    });
  };

  const irASiguientePregunta = () => {
    setEstado((prev) => {
      const siguiente = prev.indicePreguntaActual + 1;
      if (siguiente >= preguntas.length) {
        return { ...prev, quizFinalizado: true };
      }
      return { ...prev, indicePreguntaActual: siguiente };
    });
  };

  const reiniciarQuiz = () => {
    setEstado(estadoInicial);
  };

  const value: QuizContextType = {
    preguntas,
    estado,
    registrarRespuesta,
    irASiguientePregunta,
    reiniciarQuiz,
  };

  return (
    <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
  );
};

export const useQuiz = (): QuizContextType => {
  const ctx = useContext(QuizContext);
  if (!ctx) {
    throw new Error('useQuiz debe usarse dentro de un QuizProvider');
  }
  return ctx;
};
