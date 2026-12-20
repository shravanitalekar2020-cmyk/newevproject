import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import { mockVehicles } from "../data/mockVehicles";
import type { Vehicle } from "../types";

const mockVehiclesMap: Record<string, Vehicle> = mockVehicles.reduce((acc, vehicle) => {
    acc[vehicle.vehicleId] = vehicle;
    return acc;
}, {} as Record<string, Vehicle>);

export function useAllVehicles(): Record<string, Vehicle> {
    const [vehicles, setVehicles] = useState<Record<string, Vehicle>>(mockVehiclesMap);

    useEffect(() => {
        console.log("useAllVehicles: effect running, db =", db);
        if (!db) {
            console.log("useAllVehicles: db is falsy, bailing out");
            return;
        }
        const vehiclesRef = ref(db, "vehicles");
        console.log("useAllVehicles: attached listener to", vehiclesRef.toString());
        const unsubscribe = onValue(
            vehiclesRef,
            (snapshot) => {
                const val = snapshot.val();
                console.log("useAllVehicles: got snapshot, keys =", val ? Object.keys(val) : val);
                if (val && Object.keys(val).length > 0) {
                    setVehicles(val);
                } else {
                    console.log("useAllVehicles: empty snapshot, using mock");
                    setVehicles(mockVehiclesMap);
                }
            },
            (error) => {
                console.error("useAllVehicles: onValue ERROR:", error);
                setVehicles(mockVehiclesMap);
            }
        );
        return () => unsubscribe();
    }, []);

    return vehicles;
}