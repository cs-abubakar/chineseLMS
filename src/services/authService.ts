import { supabase } from '../config/supabase';
import { User } from '../types';

export class AuthService {
  /**
   * Sign up a new user
   */
  async signUp(email: string, password: string, fullName: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) throw error;

    // Create user profile
    if (data.user) {
      await this.createUserProfile(data.user.id, email, fullName);
    }

    return data;
  }

  /**
   * Sign in existing user
   */
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  }

  /**
   * Sign out current user
   */
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  /**
   * Get current user session
   */
  async getCurrentUser() {
    const { data: { session } } = await supabase.auth.getSession();
    return session?.user || null;
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Create user profile in database
   */
  private async createUserProfile(userId: string, email: string, fullName: string) {
    const { error } = await supabase.from('users').insert([
      {
        id: userId,
        email,
        full_name: fullName,
        is_premium: false,
        device_count: 1,
      },
    ]);

    if (error) throw error;
  }

  /**
   * Check if user is premium
   */
  async isPremium(userId: string): Promise<boolean> {
    const profile = await this.getUserProfile(userId);
    return profile?.is_premium || false;
  }

  /**
   * Upgrade to premium
   */
  async upgradeToPremium(userId: string) {
    const { error } = await supabase
      .from('users')
      .update({ is_premium: true })
      .eq('id', userId);

    if (error) throw error;
  }

  /**
   * Check device limit (max 3 devices for premium users)
   */
  async checkDeviceLimit(userId: string): Promise<boolean> {
    const profile = await this.getUserProfile(userId);
    if (!profile) return false;

    const maxDevices = profile.is_premium ? 3 : 1;
    return profile.device_count < maxDevices;
  }

  /**
   * Increment device count
   */
  async incrementDeviceCount(userId: string) {
    const { data, error } = await supabase.rpc('increment_device_count', {
      user_id: userId,
    });

    if (error) throw error;
    return data;
  }
}

export const authService = new AuthService();
