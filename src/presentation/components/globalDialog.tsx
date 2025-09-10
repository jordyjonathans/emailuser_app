import { useRedux } from "@core/hooks/redux";
// import dialog, { DialogRef } from "@presentation/components/dialog";
// import Dialog, { DialogProps } from "@presentation/components/dialog";
import {
  dismissGlobalDialog,
  GlobalDialogTypes,
} from "@redux/slices/globalDialog";
import { useCallback, useEffect, useMemo, useRef } from "react";
import Dialog, {
  DialogProps,
  DialogRef,
} from "@presentation/components/dialog";

function GlobalDialog() {
  const dialogRef = useRef<DialogRef>(null);
  const [
    {
      buttonNeutralText,
      buttonPositiveText,
      type,
      message,
      onButtonNeutralPress,
      onButtonPositivePress,
      show,
    },
    dispatch,
  ] = useRedux((state) => state.GlobalDialog);

  useEffect(() => {
    if (show && !!type) {
      switch (type) {
        case GlobalDialogTypes.Confirmation:
        case GlobalDialogTypes.Error:
        case GlobalDialogTypes.Info:
        case GlobalDialogTypes.Success:
          if (message) dialogRef.current?.show();
          else {
            dialogRef.current?.dismiss();
            dispatch(dismissGlobalDialog());
          }
          break;
        default:
          dialogRef.current?.show();
          break;
      }
    } else dialogRef.current?.dismiss();
  }, [dispatch, message, show, type]);

  const handleOnButtonNeutralPress = useCallback(() => {
    onButtonNeutralPress?.();

    dispatch(dismissGlobalDialog());
  }, [dispatch, onButtonNeutralPress]);

  const handleOnButtonPositivePress = useCallback(() => {
    onButtonPositivePress?.();

    dispatch(dismissGlobalDialog());
  }, [dispatch, onButtonPositivePress]);

  const buttonNeutral = useMemo(() => {
    switch (type) {
      case GlobalDialogTypes.Confirmation:
        return buttonPositiveText && buttonNeutralText
          ? buttonNeutralText
          : "Cancel";
      default:
        return undefined;
    }
  }, [buttonNeutralText, type]);

  const buttonPositive = useMemo(
    () => buttonPositiveText || "OK",
    [buttonPositiveText]
  );

  const dialogProps = useMemo<DialogProps>(() => {
    if (!type) return { isLoading: true };

    switch (type) {
      case GlobalDialogTypes.Confirmation:
      case GlobalDialogTypes.Error:
      case GlobalDialogTypes.Info:
      case GlobalDialogTypes.Success:
        return {
          message,
          buttonNeutralText: buttonNeutral,
          buttonPositiveText: buttonPositive,
          onButtonNeutralPress: handleOnButtonNeutralPress,
          onButtonPositivePress: handleOnButtonPositivePress,
        };
      case GlobalDialogTypes.Loading:
        return {
          isLoading: true,
        };
      default:
        return {};
    }
  }, [
    buttonNeutral,
    buttonPositive,
    type,
    handleOnButtonNeutralPress,
    handleOnButtonPositivePress,
    type,
  ]);

  return <Dialog {...dialogProps} ref={dialogRef} />;
}

export default GlobalDialog;
