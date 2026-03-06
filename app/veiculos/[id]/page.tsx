import { notFound } from "next/navigation";
import { veiculos } from "@/data/mock";
import VeiculoDetailClient from "./VeiculoDetailClient";
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const veiculo = veiculos.find(v => v.id.toString() === id);
    if (!veiculo) return { title: 'Veículo não encontrado' };

    return {
        title: `${veiculo.marca} ${veiculo.modelo} | Semi-Novos Multimarca`,
        description: `Confira os detalhes sobre o ${veiculo.marca} ${veiculo.modelo} ${veiculo.versao} ${veiculo.ano} em nosso estoque.`
    };
}

export default async function VeiculoPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const veiculo = veiculos.find((v) => v.id.toString() === id);

    if (!veiculo) {
        notFound();
    }

    return <VeiculoDetailClient veiculo={veiculo} />;
}
