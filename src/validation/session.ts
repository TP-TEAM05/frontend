import {z} from "zod";
import {SessionState} from "state/session/sessionSlice";
import {carSchema} from "./car";
import {convertObjAttributes} from "./utils";


export const sessionSchema = z.object({
    id: z.number()
        .default(0),
    name: z.string()
        .min(3, "Name must be at least 3 characters long.")
        .max(255, "Name must be less than 255 characters long."),
    cars: z.array(carSchema)
        .min(1, "Session must include at least 1 car."),
    created_at: z.string().datetime()
        .default(() => new Date().toISOString()),
});

export default function sessionValidation(session: object): SessionState {
    return sessionSchema.parse(convertObjAttributes(session));
}

export function sessionsValidation(sessions: object[]): SessionState[] {
    return sessions.map((i: object) => sessionValidation(i));
}
