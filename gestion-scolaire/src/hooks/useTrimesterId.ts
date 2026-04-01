import { useState, useEffect } from 'react';
import axios from 'axios';

export const useTrimesterId = (trimesterName: string | null) => {
  const [trimesterId, setTrimesterId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrimesterId = async () => {
      if (!trimesterName) {
        console.log('[HOOK] Aucun nom de trimestre fourni');
        setTrimesterId(null);
        return;
      }

      console.log(`[HOOK] Récupération de l'ID du trimestre pour: "${trimesterName}"`);
      setLoading(true);
      setError(null);

      try {
        // Mapper les libellés du front vers les noms stockés en base
        const mapName = (name: string) => {
          const n = name.toLowerCase().replace(/\s+/g, ' ').trim();
          if (n === '1er trimestre') return 'TRIMESTRE 1';
          if (n === '2e trimestre' || n === '2 ème trimestre') return 'TRIMESTRE 2';
          if (n === '3e trimestre' || n === '3 ème trimestre') return 'TRIMESTRE 3';
          // Si le front passe déjà \"trimestre 1/2/3\" (avec ou sans majuscules)
          if (n === 'trimestre 1') return 'TRIMESTRE 1';
          if (n === 'trimestre 2') return 'TRIMESTRE 2';
          if (n === 'trimestre 3') return 'TRIMESTRE 3';
          return name;
        };

        const backendName = mapName(trimesterName);

        const token = localStorage.getItem('token');
        console.log(`[HOOK] Appel API: /api/trimesters/by-name/${encodeURIComponent(backendName)} (depuis "${trimesterName}")`);
        
        const response = await axios.get(`https://baptisteshalom.ci/api/trimesters/by-name/${encodeURIComponent(backendName)}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        console.log(`[HOOK] Réponse API trimestre:`, response.data);
        setTrimesterId(response.data.id);
        
        console.log(`[HOOK] ID du trimestre récupéré: ${response.data.id} pour "${trimesterName}"`);
      } catch (err: any) {
        console.error('[HOOK] Erreur lors de la récupération de l\'ID du trimestre:', err);
        console.error('[HOOK] Détails de l\'erreur:', {
          message: err.message,
          response: err.response?.data,
          status: err.response?.status
        });
        setError(err.response?.data?.message || 'Erreur lors de la récupération de l\'ID du trimestre');
        setTrimesterId(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTrimesterId();
  }, [trimesterName]);

  return { trimesterId, loading, error };
}; 