import { useQuery, useQueryClient } from '@tanstack/react-query'; //Used tanstack query for fetching data from the API

export interface PokemonAbility {
    name: string;
    isHidden: boolean;
}

export interface PokemonType {
    name: string;
    slot: number;
}

export interface PokemonData {
    id: number;
    name: string;
    imageUrl: string;
    abilities: PokemonAbility[];
    types: PokemonType[];
    height: number;
    weight: number;
}

interface PokemonApiResponse {
    id: number;
    name: string;
    abilities: Array<{
        ability: { name: string };
        is_hidden: boolean;
    }>;
    types: Array<{
        slot: number;
        type: { name: string };
    }>;
    height: number;
    weight: number;
}

const getRandomPokemonId = (): number => {
    // Pokemon IDs range from 1 to 898 (Gen 1-8)
    return Math.floor(Math.random() * 898) + 1;
};

const fetchPokemon = async (id: number): Promise<PokemonData> => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon: ${response.status}`);
    }

    const data: PokemonApiResponse = await response.json();

    return {
        id: data.id,
        name: data.name,
        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${data.id}.svg`,
        abilities: data.abilities.map((a) => ({
            name: a.ability.name,
            isHidden: a.is_hidden,
        })),
        types: data.types.map((t) => ({
            name: t.type.name,
            slot: t.slot,
        })),
        height: data.height,
        weight: data.weight,
    };
};

export function usePokemon() {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['pokemon', 'random'],
        queryFn: () => fetchPokemon(getRandomPokemonId()),
        staleTime: Infinity, // Keep data fresh until manually refetched
        refetchOnWindowFocus: false,
    });

    const fetchNewPokemon = () => {
        queryClient.invalidateQueries({ queryKey: ['pokemon', 'random'] });
    };

    return {
        ...query,
        fetchNewPokemon,
    };
}
