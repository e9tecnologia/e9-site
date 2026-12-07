"use client";

import { useState } from "react";

const fmt = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function Controle({
  label, valor, unidade, min, max, step, onChange,
}: {
  label: string; valor: number; unidade: string; min: number; max: number; step: number; onChange: (v: number) => void;
}) {
  return (
    <label className="block mt-4 text-sm font-semibold text-slate-700">
      <span className="flex justify-between gap-4">
        <span>{label}</span>
        <span className="text-[#005792] font-black whitespace-nowrap">{fmt(valor).replace(",0", "")} {unidade}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={valor}
        onChange={(e) => onChange(+e.target.value)} className="w-full mt-2 accent-[#005792]" />
    </label>
  );
}

export default function Calculadora() {
  const [pagamentos, setPagamentos] = useState(80);
  const [digitar, setDigitar] = useState(2);
  const [baixa, setBaixa] = useState(0.5);
  const [comprovante, setComprovante] = useState(1);
  const [lotes, setLotes] = useState(8);
  const porLote = 5;

  const hoje = pagamentos * (digitar + baixa + comprovante);
  const api = lotes * porLote;
  const horas = Math.max(0, (hoje - api) / 60);

  return (
    <div className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-6">
      <p className="text-xs font-black uppercase tracking-widest text-amber-700">Estimativa, não medição · ajuste para a sua realidade</p>
      <p className="mt-2 text-sm text-slate-600">
        A conta parte de uma suposição: <strong>hoje, cada pagamento é digitado no internet banking</strong> e depois tratado à mão no sistema.
        Os valores iniciais são exemplos, não dados de clientes.
      </p>

      <Controle label="Pagamentos por mês" valor={pagamentos} unidade="" min={10} max={400} step={10} onChange={setPagamentos} />
      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-400">Assumindo que, hoje, para cada pagamento, sua equipe gasta:</p>
      <Controle label="para digitar o pagamento no site do banco" valor={digitar} unidade="min" min={0.5} max={6} step={0.5} onChange={setDigitar} />
      <Controle label="para dar a baixa no sistema" valor={baixa} unidade="min" min={0} max={3} step={0.5} onChange={setBaixa} />
      <Controle label="para baixar o comprovante e anexar ao título" valor={comprovante} unidade="min" min={0} max={3} step={0.5} onChange={setComprovante} />
      <Controle label="Lotes enviados por mês pela API" valor={lotes} unidade="" min={1} max={30} step={1} onChange={setLotes} />

      <div className="mt-5 rounded-xl bg-blue-50 px-4 py-3 text-slate-800 text-sm leading-relaxed">
        Hoje: <b>{fmt(hoje / 60)} h</b> por mês · Pela API: <b>{fmt(api / 60)} h</b> ({porLote} min para conferir e enviar cada lote)
        <div className="mt-1">Diferença estimada: <b className="text-2xl text-[#005792]">{fmt(horas)} h</b> por mês</div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        O tempo de autorização no banco é o mesmo nos dois casos e fica fora da conta, assim como reenvios e exceções. Os minutos por etapa são suposições
        para ilustrar; não foram cronometrados em clientes. Na conversa, fazemos a conta com os números da sua operação.
      </p>
    </div>
  );
}
