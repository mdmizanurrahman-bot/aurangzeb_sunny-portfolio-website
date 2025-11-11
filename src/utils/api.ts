// API utility functions for handling contacts and form submissions
import { toast } from 'sonner';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
  source?: string;
}

interface ApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Submit contact form data
 */
export async function submitContact(data: ContactFormData): Promise<ApiResponse> {
  try {
    // Validate input
    if (!data.name || !data.email || !data.message) {
      throw new Error('Please fill in all required fields');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error('Please enter a valid email address');
    }

    // Log the contact data (in production, send to backend/API)
    console.log('Contact form submitted:', data);

    // Simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In production, replace this with actual API endpoint:
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data)
    // });
    // const result = await response.json();
    // return result;

    return {
      success: true,
      message: 'Your message has been sent successfully!'
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    console.error('Error submitting contact form:', errorMessage);
    return {
      success: false,
      error: errorMessage
    };
  }
}

/**
 * Fetch user profile data
 */
export async function fetchProfile(): Promise<any> {
  try {
    // Replace with actual API endpoint
    const response = await fetch('/api/profile');
    if (!response.ok) {
      throw new Error('Failed to fetch profile');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
}

/**
 * Fetch portfolio projects
 */
export async function fetchProjects(): Promise<any[]> {
  try {
    // Replace with actual API endpoint
    const response = await fetch('/api/projects');
    if (!response.ok) {
      throw new Error('Failed to fetch projects');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

/**
 * Fetch reviews/testimonials
 */
export async function fetchReviews(): Promise<any[]> {
  try {
    // Replace with actual API endpoint
    const response = await fetch('/api/reviews');
    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
}

// Export as default object for convenience
export const api = {
  submitContact,
  fetchProfile,
  fetchProjects,
  fetchReviews
};

export default api;
