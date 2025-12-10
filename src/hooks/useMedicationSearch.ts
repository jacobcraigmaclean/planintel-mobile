import { useState } from 'react';
import { supabase } from '../lib/supabase';

export interface MedicationSuggestion {
  drug_name: string;
  generic_name?: string;
  brand_names?: string[];
  type: 'brand' | 'generic';
}

export function useMedicationSearch() {
  const [medications, setMedications] = useState<MedicationSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchMedications = async (query: string) => {
    if (!query || query.length < 2) {
      setMedications([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: invokeError } = await supabase.functions.invoke('search-medications', {
        body: { q: query },
      });

      if (invokeError) {
        throw invokeError;
      }

      if (data?.medications) {
        setMedications(data.medications);
      } else {
        setMedications([]);
      }
    } catch (err) {
      console.error('Error searching medications:', err);
      setError(err instanceof Error ? err.message : 'Failed to search medications');
      setMedications([]);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setMedications([]);
    setError(null);
  };

  return {
    medications,
    loading,
    error,
    searchMedications,
    clearSearch,
  };
}
