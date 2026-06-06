export type StareComanda =
  | "Plasata"
  | "În livrare"
  | "Livrată"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Comanda {
  IdComanda: number;
  IdUtilizator: number;
  DataComenzii: Date;
  Stare: StareComanda;
  Pret: number;
}

export interface ComandaDetaliata extends Comanda {
  Produse: Array<{
    IdProdus: number;
    Denumire: string;
    Pret: number;
    Cantitate: number;
  }>;
}
