import {z} from "zod";
import {CarState} from "state/car/carSlice";
import {convertObjAttributes} from "./utils";


export const carSchema = z.object({
    vin: z.string()
        .length(17, "VIN must be 17 characters long"),
    name: z.string()
        .max(255, "Name must be less than 255 characters long")
        .default("Car name"),
    color: z.string()
        .regex(/^#[0-9a-f]{6}$/i, "Color must be a valid hex color code")
        .default("#FF41D5"),
    connected: z.boolean()
        .default(false),
});

export default function carValidation(car: object): CarState {
    return carSchema.parse(convertObjAttributes(car));
}

export function carsValidation(cars: object[]): CarState[] {
    return cars.map((i: object) => carValidation(i));
}