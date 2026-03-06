export type Veiculo = {
    id: number;
    marca: string;
    modelo: string;
    versao: string;
    ano: number;
    km: number;
    cambio: "Automático" | "Manual";
    preco: number;
    entrada: number;
    parcelas: number;
    valorParcela: number;
    cidade: string;
    estado: string;
    categoria: "Hatch" | "SUV" | "Picape" | "Sedan" | "Luxo" | "Elétrico" | "Moto";
    imagens: string[];
    badges: string[];
};

export type Depoimento = {
    id: number;
    nome: string;
    cidade: string;
    texto: string;
    estrelas: number;
    foto: string;
    fotosComCarro: string[];
};

export type Vantagem = {
    id: number;
    icone: string;
    titulo: string;
    descricao: string;
};

export type Servico = {
    id: number;
    titulo: string;
    subtitulo: string;
    icone: string;
    imagem: string;
};

export type Categoria = {
    id: number;
    nome: string;
    icone: string;
    slug: string;
    imagem?: string;
};

export type HeroSlide = {
    id: number;
    titulo: string;
    subtitulo: string;
    badge: string;
    imagem: string;
};
