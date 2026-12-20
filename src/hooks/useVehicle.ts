import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import { mockVehicles } from "../data/mockVehicles";
import type { Vehicle } from "../types";

export function useVehicle(vehicleId: string): Vehicle {
    const mockVehicle = mockVehicles.find((v) => v.vehicleId === vehicleId) || mockVehicles[0];
    const [vehicle, setVehicle] = useState<Vehicle>(mockVehicle);

    useEffect(() => {
        if (!db || !vehicleId) return;
        try {
            const vehicleRef = ref(db, `vehicles/${vehicleId}`);
            const unsubscribe = onValue(
                vehicleRef,
                (snapshot) => {
                    const val = snapshot.val();
                    if (val) {
                        setVehicle(val);
                    } else {
                        setVehicle(mockVehicle);
                    }
                },
                (error) => {
                    console.warn(`Firebase error for vehicle ${vehicleId}:`, error);
                }
            );
            return () => unsubscribe();
        } catch (err) {
            console.warn(`Error setting up listener for vehicle ${vehicleId}:`, err);
        }
    }, [vehicleId]);

    return vehicle;
}
