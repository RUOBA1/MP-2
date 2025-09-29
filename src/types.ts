export type CharacterProps = {
    id:number;
    name: string;
    image: string;
    species: string;
    status: string;
    gender: number;
    location: {
        name: string;
        url: string;
    };
    origin: {
        name: string;
        url: string;
    };
}