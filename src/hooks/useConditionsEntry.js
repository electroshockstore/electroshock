import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { CONDITIONS_PATH } from '../seo/site';

/**
 * Condiciones de venta es una ruta dedicada en mobile y desktop.
 */
export const useConditionsEntry = () => {
  const navigate = useNavigate();

  return useCallback(() => {
    navigate(CONDITIONS_PATH);
  }, [navigate]);
};

export default useConditionsEntry;
