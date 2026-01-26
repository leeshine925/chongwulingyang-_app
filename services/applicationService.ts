
import { supabase } from './supabase';
import { Application } from '../types';

export const applicationService = {
    async submitApplication(app: Omit<Application, 'id' | 'status' | 'date'>): Promise<Application | null> {
        const { data, error } = await supabase
            .from('adoption')
            .insert({
                pet_id: app.petId,
                user_id: app.userId, // Assuming userId is passed
                status: 'pending',
                message: app.message
            })
            .select()
            .single();

        if (error) {
            console.error('Error submitting application:', error);
            return null;
        }

        if (!data) return null;

        // Return partial data, caller might need to refetch or manually construct display data
        return {
            id: data.id,
            petId: data.pet_id,
            userId: data.user_id,
            status: data.status as Application['status'],
            date: new Date(data.created_at).toLocaleDateString(),
            message: data.message
        };
    },

    async getMyApplications(userId: string): Promise<Application[]> {
        const { data, error } = await supabase
            .from('adoption')
            .select(`
        *,
        pet:pets (
          name,
          breed,
          image_url
        )
      `)
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching applications:', error);
            return [];
        }

        if (!data) return [];

        return data.map((app) => ({
            id: app.id,
            petId: app.pet_id,
            userId: app.user_id,
            status: app.status as Application['status'],
            date: new Date(app.created_at).toLocaleDateString(),
            message: app.message,
            // @ts-ignore: Supabase join
            petName: app.pet?.name,
            // @ts-ignore: Supabase join
            petBreed: app.pet?.breed,
            // @ts-ignore: Supabase join
            petImageUrl: app.pet?.image_url
        }));
    },

    async getShelterApplications(shelterId: string): Promise<Application[]> {
        // Query applications where the related pet belongs to the shelter
        const { data, error } = await supabase
            .from('adoption')
            .select(`
                *,
                user:users (
                    name,
                    email,
                    avatar_url
                ),
                pet:pets!inner (
                    id,
                    name,
                    breed,
                    image_url,
                    shelter_id
                )
            `)
            .eq('pets.shelter_id', shelterId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching shelter applications:', error);
            return [];
        }

        if (!data) return [];

        return data.map((app: any) => ({
            id: app.id,
            petId: app.pet_id,
            userId: app.user_id,
            status: app.status as Application['status'],
            date: new Date(app.created_at).toLocaleDateString(),
            message: app.message,

            // Applicant Info from User join
            applicantName: app.user?.name || 'Unknown User',
            applicantAvatar: app.user?.avatar_url,
            contactInfo: app.user?.email, // Using email as contact for now

            // Pet Info
            petName: app.pet?.name,
            petBreed: app.pet?.breed,
            petImageUrl: app.pet?.image_url
        }));
    },

    async updateStatus(id: string, status: 'approved' | 'rejected'): Promise<boolean> {
        const { error } = await supabase
            .from('adoption')
            .update({ status })
            .eq('id', id);

        if (error) {
            console.error('Error updating application status:', error);
            return false;
        }
        return true;
    }
};
