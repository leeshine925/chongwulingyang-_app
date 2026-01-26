
import { supabase } from './supabase';
import { Pet } from '../types';

export const petService = {
    async getPets(): Promise<Pet[]> {
    async getPets(): Promise < Pet[] > {
            const { data, error } = await supabase
                .from('pets')
                .select('*')
                .order('created_at', { ascending: false });

            if(error) {
                console.error('Error fetching pets:', error);
                return [];
            }

        if(!data) return [];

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

            async getPetById(id: string): Promise < Pet | null > {
                const { data, error } = await supabase
                    .from('pets')
                    .select(`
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

                if(error) {
                    console.error('Error fetching pet:', error);
                    return null;
                }

        if(!data) return null;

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

                async getPetsByIds(ids: string[]): Promise < Pet[] > {
                    if(ids.length === 0) return [];

                    const { data, error } = await supabase
                        .from('pets')
                        .select(`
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

                    if(error) {
                        console.error('Error fetching pets by ids:', error);
                        return [];
                    }

        if(!data) return [];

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
                },

                    // Admin / Shelter Actions
                    async getShelterPets(shelterId: string): Promise < Pet[] > {
                        const { data, error } = await supabase
                            .from('pets')
                            .select(`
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
                            .eq('shelter_id', shelterId)
                            .order('created_at', { ascending: false });

                        if(error) {
                            console.error('Error fetching shelter pets:', error);
                            return [];
                        }

        if(!data) return [];

                        return data.map((pet) => ({
                            ...pet,
                            imageUrl: pet.image_url,
                            gallery: pet.gallery || [],
                            tags: pet.tags || [],
                            gender: pet.gender as Pet['gender'],
                            category: pet.category as Pet['category'],
                            // @ts-ignore: Supabase join
                            shelter: pet.shelter || { id: 'unknown', name: 'Unknown', verified: false }
                        }));
                    },

                        async createPet(pet: Omit<Pet, 'id' | 'shelter'> & { shelterId: string }): Promise < boolean > {
                            const { error } = await supabase
                                .from('pets')
                                .insert({
                                    name: pet.name,
                                    breed: pet.breed,
                                    age: pet.age,
                                    gender: pet.gender,
                                    weight: pet.weight,
                                    location: pet.location,
                                    distance: pet.distance || '0km',
                                    description: pet.description,
                                    image_url: pet.imageUrl,
                                    gallery: pet.gallery,
                                    tags: pet.tags,
                                    shelter_id: pet.shelterId,
                                    category: pet.category
                                });

                            if(error) {
                                console.error('Error creating pet:', error);
                                return false;
                            }
        return true;
                        },

                            async updatePet(id: string, updates: Partial<Pet>): Promise < boolean > {
                                const dbUpdates: any = { ...updates };
                                if(updates.imageUrl) dbUpdates.image_url = updates.imageUrl;
                                // remove fields that are not in DB or handled separately
                                delete dbUpdates.id;
                                delete dbUpdates.shelter;
                                delete dbUpdates.imageUrl;

                                const { error } = await supabase
                                    .from('pets')
                                    .update(dbUpdates)
                                    .eq('id', id);

                                if(error) {
                                    console.error('Error updating pet:', error);
                                    return false;
                                }
        return true;
                            },

                                async deletePet(id: string): Promise < boolean > {
                                    const { error } = await supabase
                                        .from('pets')
                                        .delete()
                                        .eq('id', id);

                                    if(error) {
                                        console.error('Error deleting pet:', error);
                                        return false;
                                    }
        return true;
                                }
    };
