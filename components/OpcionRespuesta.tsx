'use client';

type Props = {
  texto: string;
  indice: number;
  estaSeleccionada: boolean;
  esCorrecta: boolean;
  mostrarCorreccion: boolean;
  onSeleccionar: () => void;
};

const OpcionRespuesta = ({
  texto,
  indice,
  estaSeleccionada,
  esCorrecta,
  mostrarCorreccion,
  onSeleccionar,
}: Props) => {
  let clasesBase =
    'w-full text-left px-4 py-3 rounded-xl border text-sm md:text-base transition-colors';

  if (!mostrarCorreccion) {
    clasesBase +=
      ' border-zinc-700 bg-zinc-900 hover:bg-zinc-800 cursor-pointer';
  } else {
    if (esCorrecta) {
      clasesBase +=
        ' border-emerald-500 bg-emerald-700/20 text-emerald-300 font-semibold';
    } else if (estaSeleccionada && !esCorrecta) {
      clasesBase +=
        ' border-red-500 bg-red-700/20 text-red-300 font-semibold';
    } else {
      clasesBase += ' border-zinc-800 bg-zinc-900 text-zinc-500';
    }
  }

  return (
    <button
      type="button"
      onClick={onSeleccionar}
      disabled={mostrarCorreccion}
      className={clasesBase}
    >
      <span className="font-mono mr-2 text-xs align-middle">
        {String.fromCharCode(65 + indice)}.
      </span>
      {texto}
    </button>
  );
};

export default OpcionRespuesta;
