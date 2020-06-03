import { useState, useCallback } from 'react';

const useSnackbar = () => {
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const showSnackbar = useCallback(() => setSnackbarVisible(true), []);

  const handleSnackbarDismiss = useCallback(
    () => setSnackbarVisible(false),
    [],
  );

  return { snackbarVisible, showSnackbar, handleSnackbarDismiss };
};

export default useSnackbar;
