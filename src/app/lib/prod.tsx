import { readFileSync } from "fs";


export const getDescriereProdus = async (idProdus: number) => {
    const descriptionFilePath = './public/Produse/' + idProdus + '/desc.txt';
    const description = readFileSync(descriptionFilePath, 'utf-8');

    return description;
}