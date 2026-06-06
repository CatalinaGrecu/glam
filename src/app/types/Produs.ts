import {RowDataPacket} from 'mysql2';

export interface Produs extends RowDataPacket {
    IdProdus: number;
    Denumire: string;
    Cantitate: number;
    IdCategorie: number;
    IdSubcategorie: number;
    Pret: number;
}