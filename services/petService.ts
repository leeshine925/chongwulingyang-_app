
import { supabase } from './supabase';
import { Pet } from '../types';

export const petService = {
    async getPets(): Promise<Pet[]> {
        const { data, error } = await supabase
            .from('pets')
            .select(`
        *,
        *,
        shelter:shelters (
          id,
          name,
          location,
          description,
          website,
          verified
        )
      `)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching pets:', error);
            return [];
        }

        if (!data) return [];

        return data.map((pet) => ({
            ...pet,
            imageUrl: pet.image_url, // Map snake_case to camelCase
            gallery: pet.gallery || [],
            tags: pet.tags || [],
            gender: pet.gender as Pet['gender'],
            category: pet.category as Pet['category'],
            // Ensure owner exists
            // @ts-ignore: Supabase join typing is complex
            shelter: pet.shelter || { id: 'unknown', name: 'Unknown', verified: false }
        }));
    },

    async getPetById(id: string): Promise<Pet | null> {
        const { data, error } = await supabase
            .from('pets')
            .select(`
        *,
        *,
        shelter:shelters (
          id,
          name,
          location,
          description,
          website,
          verified
        )
      `)
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching pet:', error);
            return null;
        }

        if (!data) return null;

        return {
            ...data,
            imageUrl: data.image_url,
            gallery: data.gallery || [],
            tags: data.tags || [],
            gender: data.gender as Pet['gender'],
            category: data.category as Pet['category'],
            // @ts-ignore: Supabase join typing is complex
            shelter: data.shelter || { id: 'unknown', name: 'Unknown', verified: false }
        };
    },

    async getPetsByIds(ids: string[]): Promise<Pet[]> {
        if (ids.length === 0) return [];

        const { data, error } = await supabase
            .from('pets')
            .select(`
        *,
        *,
        shelter:shelters (
          id,
          name,
          location,
          description,
          website,
          verified
        )
      `)
            .in('id', ids);

        if (error) {
            console.error('Error fetching pets by ids:', error);
            return [];
        }

        if (!data) return [];

        return data.map((pet) => ({
            ...pet,
            imageUrl: pet.image_url,
            gallery: pet.gallery || [],
            tags: pet.tags || [],
            gender: pet.gender as Pet['gender'],
            category: pet.category as Pet['category'],
            // @ts-ignore: Supabase join typing is complex
            shelter: pet.shelter || { id: 'unknown', name: 'Unknown', verified: false }
        }));
    }
};
