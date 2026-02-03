import { getDatabase } from "firebase/database";
import { app} from "./firebase.config";

export const rtdb = getDatabase(app);
