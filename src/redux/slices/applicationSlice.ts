import { RootStackParamList } from "@presentation/navigation/rootRoute";
import { createSlice } from "@reduxjs/toolkit";

interface PhonePermission extends Dictionary<boolean> {
  accessFineLocation: boolean;
  camera: boolean;
  isAccessFineLocationBlocked: boolean;
  isCameraBlocked: boolean;
  isReadPhoneStateBlocked: boolean;
  isWriteExternalStorageBlocked: boolean;
  readPhoneState: boolean;
  writeExternalStorage: boolean;
}

export interface ApplicationState {
  initialMainRoute: keyof RootStackParamList;
  phonePermission: PhonePermission;
}

const INITIAL_STATE: ApplicationState = {
  initialMainRoute: "Home",
  phonePermission: {
    accessFineLocation: false,
    camera: false,
    isAccessFineLocationBlocked: false,
    isCameraBlocked: false,
    isReadPhoneStateBlocked: false,
    isWriteExternalStorageBlocked: false,
    readPhoneState: false,
    writeExternalStorage: false,
  },
} as const;

export const ApplicationSlice = createSlice({
  name: "Application",
  initialState: INITIAL_STATE,
  reducers: {
    resetApplication: () => ({
      ...INITIAL_STATE,
    }),
  },
});

export const { resetApplication } = ApplicationSlice.actions;

export default ApplicationSlice.reducer;
