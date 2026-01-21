export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string
                    created_at: string
                    email: string | null
                    name: string
                    avatar_url: string | null
                    role: string
                }
                Insert: {
                    id?: string
                    created_at?: string
                    email?: string | null
                    name: string
                    avatar_url?: string | null
                    role?: string
                }
                Update: {
                    id?: string
                    created_at?: string
                    email?: string | null
                    name?: string
                    avatar_url?: string | null
                    role?: string
                }
                Relationships: []
            }
            shelters: {
                Row: {
                    id: string
                    created_at: string
                    name: string
                    location: string | null
                    description: string | null
                    website: string | null
                    verified: boolean
                    owner_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    name: string
                    location?: string | null
                    description?: string | null
                    website?: string | null
                    verified?: boolean
                    owner_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    name?: string
                    location?: string | null
                    description?: string | null
                    website?: string | null
                    verified?: boolean
                    owner_id?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "shelters_owner_id_fkey"
                        columns: ["owner_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            pets: {
                Row: {
                    id: string
                    created_at: string
                    name: string
                    breed: string | null
                    age: string | null
                    gender: string | null
                    weight: string | null
                    location: string | null
                    distance: string | null
                    description: string | null
                    image_url: string | null
                    gallery: string[] | null
                    tags: string[] | null
                    shelter_id: string | null
                    category: string | null
                    adopted: boolean
                }
                Insert: {
                    id?: string
                    created_at?: string
                    name: string
                    breed?: string | null
                    age?: string | null
                    gender?: string | null
                    weight?: string | null
                    location?: string | null
                    distance?: string | null
                    description?: string | null
                    image_url?: string | null
                    gallery?: string[] | null
                    tags?: string[] | null
                    shelter_id?: string | null
                    category?: string | null
                    adopted?: boolean
                }
                Update: {
                    id?: string
                    created_at?: string
                    name?: string
                    breed?: string | null
                    age?: string | null
                    gender?: string | null
                    weight?: string | null
                    location?: string | null
                    distance?: string | null
                    description?: string | null
                    image_url?: string | null
                    gallery?: string[] | null
                    tags?: string[] | null
                    shelter_id?: string | null
                    category?: string | null
                    adopted?: boolean
                }
                Relationships: [
                    {
                        foreignKeyName: "pets_shelter_id_fkey"
                        columns: ["shelter_id"]
                        referencedRelation: "shelters"
                        referencedColumns: ["id"]
                    }
                ]
            }
            adoption: {
                Row: {
                    id: string
                    created_at: string
                    pet_id: string | null
                    user_id: string | null
                    status: string
                    message: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    pet_id?: string | null
                    user_id?: string | null
                    status?: string
                    message?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    pet_id?: string | null
                    user_id?: string | null
                    status?: string
                    message?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "adoption_pet_id_fkey"
                        columns: ["pet_id"]
                        referencedRelation: "pets"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "adoption_user_id_fkey"
                        columns: ["user_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            favorites: {
                Row: {
                    user_id: string
                    pet_id: string
                    created_at: string
                }
                Insert: {
                    user_id: string
                    pet_id: string
                    created_at?: string
                }
                Update: {
                    user_id?: string
                    pet_id?: string
                    created_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "favorites_user_id_fkey"
                        columns: ["user_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "favorites_pet_id_fkey"
                        columns: ["pet_id"]
                        referencedRelation: "pets"
                        referencedColumns: ["id"]
                    }
                ]
            }
            messages: {
                Row: {
                    id: string
                    created_at: string
                    sender_id: string | null
                    receiver_id: string | null
                    pet_id: string | null
                    content: string
                    is_read: boolean
                }
                Insert: {
                    id?: string
                    created_at?: string
                    sender_id?: string | null
                    receiver_id?: string | null
                    pet_id?: string | null
                    content: string
                    is_read?: boolean
                }
                Update: {
                    id?: string
                    created_at?: string
                    sender_id?: string | null
                    receiver_id?: string | null
                    pet_id?: string | null
                    content?: string
                    is_read?: boolean
                }
                Relationships: [
                    {
                        foreignKeyName: "messages_sender_id_fkey"
                        columns: ["sender_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "messages_receiver_id_fkey"
                        columns: ["receiver_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "messages_pet_id_fkey"
                        columns: ["pet_id"]
                        referencedRelation: "pets"
                        referencedColumns: ["id"]
                    }
                ]
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}
