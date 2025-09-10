import { StyleSheet } from "react-native";
import { useDebounce } from "@core/hooks/debounce";
import {
  ForwardedRef,
  forwardRef,
  memo,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

export type DialogRef = {
  dismiss: () => void;
  show: (message?: string) => void;
};

export interface DialogProps {
  isLoading?: boolean;
  message?: string;
  buttonNeutralText?: string;
  buttonPositiveText?: string;
  onButtonNeutralPress?: () => void;
  onButtonPositivePress?: () => void;
}

const Dialog = forwardRef(
  (
    {
      message,
      isLoading = false,
      buttonNeutralText = "Cancel",
      buttonPositiveText = "OK",
      onButtonNeutralPress,
      onButtonPositivePress,
      ...props
    }: DialogProps,
    ref: ForwardedRef<DialogRef>
  ) => {
    const [show, setShow] = useState<boolean>(false);

    const handleShowDialog = useDebounce(
      useCallback(() => setShow(true), []),
      150
    );

    const handleDismissDialog = useDebounce(
      useCallback(() => setShow(false), []),
      100
    );

    useImperativeHandle(ref, () => ({
      dismiss: handleDismissDialog,
      show: handleShowDialog,
    }));

    return (
      <Modal
        visible={show}
        transparent
        animationType="fade"
        onRequestClose={onButtonNeutralPress}
      >
        <View style={styles.overlay}>
          {isLoading ? (
            <>
              <ActivityIndicator size="large" style={styles.loading} />
            </>
          ) : (
            <View style={styles.dialog}>
              <Text style={styles.message}>{message}</Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.button, styles.neutral]}
                  onPress={onButtonNeutralPress}
                >
                  <Text style={styles.neutralText}>{buttonNeutralText}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.button, styles.positive]}
                  onPress={onButtonPositivePress}
                >
                  <Text style={styles.positiveText}>{buttonPositiveText}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </Modal>
    );
  }
);

export default memo(Dialog);

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    width: "60%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  dialog: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: "80%",
    elevation: 5,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "left",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginLeft: 10,
    borderRadius: 8,
  },
  neutral: {
    backgroundColor: "#f0f0f0",
  },
  positive: {
    backgroundColor: "#007BFF",
  },
  neutralText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  positiveText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    color: "#007BFF",
  },
});
