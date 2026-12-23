import { useEffect, useState } from 'react';
import { getWorkshopOpenStatus, type OpenStatus } from '../data/catalog';

/** Mantiene sincronizado el estado Abierto/Cerrado en hora de Bolivia cada minuto. */
export function useWorkshopStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(() => getWorkshopOpenStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(getWorkshopOpenStatus());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
